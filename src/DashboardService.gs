/**
 * DashboardService.gs — Analytics + CSV export
 */
function resolveDateRange(dateRange) {
  var today = getWorkDate();
  var r = safeJson(dateRange, dateRange);
  if (r && typeof r === 'object') return { from: r.from || today, to: r.to || today };
  switch (r) {
    case 'week': return { from: getWeekStart(today), to: today };
    case 'month': return { from: getMonthStart(today), to: today };
    case 'all': return { from: '', to: '' };
    default: return { from: today, to: today };
  }
}

/** ชั่วโมงนี้อยู่ในช่วง OT ของกะหรือไม่ (LINE_CONFIG.OT_HOURS) */
function isOtPeriod(shiftDN, period) {
  return (LINE_CONFIG.OT_HOURS[shiftDN] || []).indexOf(periodHour(period)) >= 0;
}

/** ชม.ที่ใช้คิดแผน/OEE ต่อกะ: ชม.ปกติ (+ OT ถ้ากะนั้นมี OT) */
function planHoursPerShift(hasOt) {
  return LINE_CONFIG.NORMAL_HOURS_PER_SHIFT + (hasOt ? LINE_CONFIG.OT_HOURS_PER_SHIFT : 0);
}

function round1(n) { return Math.round(n * 10) / 10; }

function pct(a, b) { return b > 0 ? round1(a / b * 100) : 0; }

/** จัดชิ้นส่วนเข้ากลุ่ม NG ตาม keyword ใน LINE_CONFIG.DEFECT_PART_GROUPS */
function classifyDefectComponent(code, name) {
  var s = (String(code) + ' ' + String(name || '')).toLowerCase();
  var groups = LINE_CONFIG.DEFECT_PART_GROUPS || [];
  for (var i = 0; i < groups.length; i++) {
    var g = groups[i];
    if (String(code).toUpperCase() === String(g.code).toUpperCase()) return g.code;
    if ((g.keywords || []).some(function (k) { return s.indexOf(String(k).toLowerCase()) >= 0; })) return g.code;
  }
  return 'OTHER';
}

/**
 * อาการ NG จากหมายเหตุของแถวยอดผลิต
 * แถวปรับยอดจากการคัดแยก (Remark = "ปรับยอดจากการคัดแยก ST-... (FG)") → ใช้อาการจริงจากหมายเหตุของงานคัดแยกต้นทาง
 * (ไม่พบงานคัดแยก/ไม่มีหมายเหตุ → คงเป็น "ปรับยอดจากการคัดแยก")
 */
function ngReasonOf(remark) {
  var r = String(remark || '').trim();
  if (!r) return 'ไม่ระบุอาการ';
  var adj = LINE_CONFIG.SORTING_ADJUST_NG_REASON;
  if (r.indexOf(adj) === 0) {
    var m = r.substring(adj.length).match(/ST-[0-9A-Za-z-]+/);
    var src = m ? sortingReasonMap_()[m[0]] : '';
    return src || adj;
  }
  return r;
}

var _sortingReasonCache = null;
/** JobID งานคัดแยก → หมายเหตุ (อาการ NG) — โหลดครั้งเดียวต่อ execution */
function sortingReasonMap_() {
  if (_sortingReasonCache) return _sortingReasonCache;
  var map = {};
  getAllRows('SortingLog').forEach(function (s) {
    var rm = String(s.Remark || '').trim();
    if (s.JobID && rm) map[String(s.JobID)] = rm;
  });
  _sortingReasonCache = map;
  return map;
}

/** key 'เครื่อง|วันที่' ที่วัตถุดิบหมด */
function getStockoutKeys(from, to) {
  var re = new RegExp(LINE_CONFIG.STOCKOUT_REGEX, 'i');
  var keys = {};
  var rows = from ? getRowsSince('MaintenanceLog', 'Timestamp', addDays(from, -2)) : getAllRows('MaintenanceLog');
  rows.forEach(function (t) {
    if ((from && t.Date < from) || (to && t.Date > to)) return;
    if (t.IssueType === 'material' || t.IssueType === 'stockout' || re.test(String(t.Description || ''))) {
      keys[String(t.MachineID) + '|' + t.Date] = true;
    }
  });
  return keys;
}

function getDashboardData(token, dateRange, shiftAB, shiftDN, productCode, jobOrderId) {
  requireLogin(token);
  var range = resolveDateRange(dateRange);
  var rows = queryProduction({
    dateFrom: range.from, dateTo: range.to, shiftDN: shiftDN || '', // ไลน์นี้ไม่มีกะ A/B — มีแค่กะเช้า/ดึก (shiftAB ไม่ใช้แล้ว)
    productCode: productCode || '', jobOrderId: jobOrderId || ''
  });
  var machines = getMachines();
  var mMap = {};
  machines.forEach(function (m) { mMap[m.machineId] = m; });
  var caps = productCapacityMap();
  var netHours = shiftDN ? LINE_CONFIG.NET_HOURS_PER_SHIFT : LINE_CONFIG.NET_HOURS_PER_SHIFT * 2;
  var stockout = getStockoutKeys(range.from, range.to);

  var totals = { actual: 0, defect: 0, plan: 0, entries: rows.length };
  var byMachine = {}, byProduct = {}, byShift = {}, daily = {}, ngByReason = {}, ngByPart = {};
  var ngByReasonProduct = {}; // อาการ → { รุ่น: qty } (Pareto แยกรุ่น)
  var ngDaily = {}; // date → { อาการ: qty } (กราฟ NG ตามอาการรายวันในรายงาน PDF)
  var hourlyPlan = {}; // 'machine|date|กะ' → { machineId, hours: { ช่วงเวลา: {cap, productCode} } }
  var oeeAgg = {}; // machine → { shifts: { 'date|Day': {actual, hours, shiftPlan, hourlyRows} } }

  rows.forEach(function (r) {
    var m = mMap[r.machineId] || { capacity: 0, assignedProducts: [] };
    var rowCap = machineCapacity(m, r.productCode, caps); // ชิ้น/ชม. ของสินค้าที่ผลิตในแถวนี้
    // ลงยอดทั้งกะ: แผนเก็บไว้ในแถวแล้ว (capacity × ชม.)
    // ลงรายชั่วโมง: ไม่คิดแผนรายแถว — รวมเป็นแผนรายกะหลังวนลูป (ดู hourlyPlan ด้านล่าง)
    var plan = r.status !== 'sort-adjust' && isShiftPeriod(r.timePeriod) ? r.plannedQty : 0;
    if (r.status !== 'sort-adjust' && !isShiftPeriod(r.timePeriod)) {
      var hk = r.machineId + '|' + r.date + '|' + (r.shiftDN || '-');
      var hp = hourlyPlan[hk] = hourlyPlan[hk] || { machineId: r.machineId, hours: {}, ot: false };
      hp.hours[r.timePeriod] = { cap: rowCap, productCode: r.productCode };
      if (isOtPeriod(r.shiftDN, r.timePeriod)) hp.ot = true;
    }
    totals.actual += r.actualQty; totals.defect += r.defectQty; totals.plan += plan;

    var bm = byMachine[r.machineId] = byMachine[r.machineId] || { machineId: r.machineId, machineName: m.machineName || r.machineId, actual: 0, defect: 0, plan: 0 };
    bm.actual += r.actualQty; bm.defect += r.defectQty; bm.plan += plan;
    if (rowCap > 0) bm.capacity = rowCap; // ชิ้น/ชม. (ใช้ในรายงาน)
    var bp = byProduct[r.productCode] = byProduct[r.productCode] || { productCode: r.productCode, actual: 0, defect: 0, plan: 0 };
    bp.actual += r.actualQty; bp.defect += r.defectQty; bp.plan += plan;
    var bs = byShift[r.shiftDN || '-'] = byShift[r.shiftDN || '-'] || { actual: 0, defect: 0, products: {} };
    bs.actual += r.actualQty; bs.defect += r.defectQty;
    var bsp = bs.products[r.productCode] = bs.products[r.productCode] || { actual: 0, defect: 0 };
    bsp.actual += r.actualQty; bsp.defect += r.defectQty;
    var dd = daily[r.date] = daily[r.date] || { date: r.date, actual: 0, defect: 0, products: {} };
    dd.actual += r.actualQty; dd.defect += r.defectQty;
    // แยกรุ่นรายวัน (ตัวกรองรุ่นในกราฟแนวโน้ม)
    var ddp = dd.products[r.productCode] = dd.products[r.productCode] || { actual: 0, defect: 0 };
    ddp.actual += r.actualQty; ddp.defect += r.defectQty;

    if (r.defectQty > 0) {
      var reason = ngReasonOf(r.remark);
      ngByReason[reason] = (ngByReason[reason] || 0) + r.defectQty;
      var rp = ngByReasonProduct[reason] = ngByReasonProduct[reason] || {};
      rp[r.productCode] = (rp[r.productCode] || 0) + r.defectQty;
      var nd = ngDaily[r.date] = ngDaily[r.date] || {};
      nd[reason] = (nd[reason] || 0) + r.defectQty;
      var det = r.defectDetails || {};
      var keys = Object.keys(det);
      var counted = 0;
      keys.forEach(function (code) {
        var g = classifyDefectComponent(code, det[code].componentName);
        ngByPart[g] = (ngByPart[g] || 0) + toNumber(det[code].qty);
        counted += toNumber(det[code].qty);
      });
      if (!keys.length) ngByPart.OTHER = (ngByPart.OTHER || 0) + r.defectQty;
    }

    // OEE: เก็บรายกะ (เครื่อง, วัน, กะ) — ไม่นับวันวัตถุดิบหมด
    if (!stockout[r.machineId + '|' + r.date]) {
      var o = oeeAgg[r.machineId] = oeeAgg[r.machineId] || { shifts: {} };
      var sk = r.date + '|' + (r.shiftDN || '-');
      var sh = o.shifts[sk] = o.shifts[sk] || { date: r.date, actual: 0, hours: {}, shiftPlan: 0, hourlyRows: 0, ot: false, otActual: 0 };
      sh.actual += r.actualQty;
      if (r.status !== 'sort-adjust') {
        if (isShiftPeriod(r.timePeriod)) { sh.shiftPlan += r.plannedQty; if (r.ot) sh.ot = true; } // ลงทั้งกะ: capacity × ชม.ที่ใส่
        else {
          sh.hourlyRows++;
          if (rowCap > 0) sh.hours[r.timePeriod] = rowCap;
          if (isOtPeriod(r.shiftDN, r.timePeriod)) { sh.ot = true; sh.otActual += r.actualQty; }
        }
      }
    }
  });

  // แผนของการลงรายชั่วโมง = รายวัน/รายกะ: capacity × (ชม.ปกติ 8 + OT 2.5 ถ้ามีการลงยอดในช่วง OT)
  // นับครั้งเดียวต่อ (เครื่อง, วัน, กะ) ไม่ว่าจะลงกี่ครั้ง/กี่แถว (FG+NG แยกแถว, ลงซ้ำชั่วโมงเดิม)
  // ถ้ากะนั้นผลิตหลายรุ่น แบ่งแผนให้แต่ละรุ่นตามจำนวนชั่วโมงที่ผลิต
  Object.keys(hourlyPlan).forEach(function (k) {
    var hp = hourlyPlan[k];
    var periods = Object.keys(hp.hours);
    if (!periods.length) return;
    var fallback = machineCapacity(mMap[hp.machineId] || { capacity: 0, assignedProducts: [] }, '', caps);
    var hrsTotal = planHoursPerShift(hp.ot);
    periods.forEach(function (p) {
      var h = hp.hours[p];
      var share = (h.cap || fallback) * hrsTotal / periods.length;
      totals.plan += share;
      if (byMachine[hp.machineId]) byMachine[hp.machineId].plan += share;
      if (byProduct[h.productCode]) byProduct[h.productCode].plan += share;
    });
  });

  totals.plan = Math.round(totals.plan);
  Object.keys(byMachine).forEach(function (id) { byMachine[id].plan = Math.round(byMachine[id].plan); });
  Object.keys(byProduct).forEach(function (pc) { byProduct[pc].plan = Math.round(byProduct[pc].plan); });

  var oeeActualSum = 0, oeeCapSum = 0;
  Object.keys(byMachine).forEach(function (id) {
    var bm = byMachine[id];
    bm.defectRate = pct(bm.defect, bm.actual + bm.defect);
    var o = oeeAgg[id];
    var fallbackCap = machineCapacity(mMap[id] || { capacity: 0, assignedProducts: [] }, '', caps);
    bm.oee = null;
    // เวลาทำงานคิดเฉพาะกะที่มีการผลิตจริง (ไม่เหมารวม 2 กะต่อวัน)
    //  - ลงทั้งกะ: แผน = capacity × ชม.ที่ลง
    //  - ลงรายชั่วโมง: capacity เฉลี่ยของชั่วโมงที่ลง × (ชม.ปกติ + OT ถ้ามี)
    var perDay = {}, actualSum = 0, capSum = 0;
    bm.otShifts = 0; bm.otActual = 0;
    if (o) Object.keys(o.shifts).forEach(function (k) {
      var sh = o.shifts[k];
      if (sh.ot) { bm.otShifts++; bm.otActual += sh.otActual; }
      if (sh.actual <= 0) return;
      var hrCaps = Object.keys(sh.hours).map(function (h) { return sh.hours[h]; });
      var hrCap = hrCaps.length ? hrCaps.reduce(function (a, b) { return a + b; }, 0) / hrCaps.length : fallbackCap;
      var capT = sh.shiftPlan + (sh.hourlyRows ? hrCap * planHoursPerShift(sh.ot) : 0);
      var d = perDay[sh.date] = perDay[sh.date] || { actual: 0, cap: 0 };
      d.actual += sh.actual; d.cap += capT;
      if (capT > 0) { actualSum += sh.actual; capSum += capT; }
    });
    // รายวัน (กราฟยอด/OEE รายวันตามเครื่องในรายงาน PDF)
    bm.daily = Object.keys(perDay).sort().map(function (d) {
      return { date: d, actual: perDay[d].actual, oee: perDay[d].cap > 0 ? pct(perDay[d].actual, perDay[d].cap) : null };
    });
    if (capSum > 0) {
      bm.oee = pct(actualSum, capSum);
      oeeActualSum += actualSum; oeeCapSum += capSum;
    }
  });

  var installedPlanPerDay = machines.filter(function (m) { return m.installed; })
    .reduce(function (s, m) { return s + m.effectiveCapacity * netHours; }, 0);
  var trend = Object.keys(daily).sort().map(function (d) {
    var x = daily[d];
    x.plan = installedPlanPerDay; x.defectRate = pct(x.defect, x.actual + x.defect);
    x.oee = installedPlanPerDay > 0 ? pct(x.actual, installedPlanPerDay) : null;
    return x;
  });

  // Maintenance summary (ดึงสถานะ + รายละเอียดการซ่อมจาก MMS ก่อน — เว้นช่วงตาม MMS.SYNC_SECONDS, ไม่ throw)
  syncMmsStatuses(false);
  var tickets = getAllRows('MaintenanceLog').map(ticketToObj);
  var maint = { total: 0, open: 0, resolved: 0, carriedOver: 0, downtime: 0, byMachine: {}, byType: {}, unclosedList: [], completedList: [] };
  tickets.forEach(function (t) {
    var refDate = t.resolvedAt ? getWorkDate(parseDate(t.resolvedAt)) : t.date;
    var inRange = (!range.from || refDate >= range.from) && (!range.to || refDate <= range.to);
    var isOpen = t.status === 'open' || t.status === 'in-progress';
    var carried = isOpen && range.from && t.date < range.from;
    if (!inRange && !carried) return;
    maint.total++;
    if (isOpen) maint.open++; else maint.resolved++;
    if (carried) maint.carriedOver++;
    maint.downtime += t.downtimeMinutes;
    var brief = { ticketId: t.ticketId, machineId: t.machineId, status: t.status, issueType: t.issueType, description: String(t.description || '').substring(0, 200),
      resolution: String(t.resolution || '').substring(0, 500), reporterName: t.reporterName || '', assignedTo: t.assignedTo, mmsJobNo: t.mmsJobNo,
      date: t.date, timestamp: t.timestamp, resolvedAt: t.resolvedAt, downtimeMinutes: t.downtimeMinutes, carried: !!carried };
    if (isOpen) maint.unclosedList.push(brief); else maint.completedList.push(brief);
    var bm = maint.byMachine[t.machineId] = maint.byMachine[t.machineId] || { tickets: 0, downtime: 0 };
    bm.tickets++; bm.downtime += t.downtimeMinutes;
    var bt = maint.byType[t.issueType] = maint.byType[t.issueType] || { tickets: 0, downtime: 0 };
    bt.tickets++; bt.downtime += t.downtimeMinutes;
  });

  maint.completedList.sort(function (a, b) { return String(b.resolvedAt).localeCompare(String(a.resolvedAt)); });
  maint.completedList = maint.completedList.slice(0, 30);
  maint.unclosedList = maint.unclosedList.slice(0, 30);

  // Job Order progress (JO ที่อยู่ในช่วง)
  // rangeActual/rangeDefect = ยอดเฉพาะช่วงรายงาน (actualQty = สะสมทั้ง JO)
  var joIds = {};
  rows.forEach(function (r) {
    var k = r.jobOrderId || '__unassigned__', o = joIds[k] = joIds[k] || { actual: 0, defect: 0 };
    o.actual += r.actualQty; o.defect += r.defectQty;
  });
  var joList = computeJobOrderProgress(getAllRows('JobOrders').map(jobOrderToObj).filter(function (j) { return joIds[j.jobOrderId] !== undefined; }));
  joList.forEach(function (j) { j.rangeActual = joIds[j.jobOrderId].actual; j.rangeDefect = joIds[j.jobOrderId].defect; });
  if (joIds.__unassigned__ !== undefined) joList.push({ jobOrderId: '__unassigned__', productCode: '-', plannedQty: 0, actualQty: joIds.__unassigned__.actual, rangeActual: joIds.__unassigned__.actual, rangeDefect: joIds.__unassigned__.defect });

  var dailyCheck = range.from ? buildDailyCheckSummary(range.from, range.to, rows) : null;

  return {
    success: true,
    data: {
      range: range,
      kpi: {
        actual: totals.actual, defect: totals.defect, plan: totals.plan, entries: totals.entries,
        defectRate: pct(totals.defect, totals.actual + totals.defect),
        oee: oeeCapSum > 0 ? pct(oeeActualSum, oeeCapSum) : null,
        openTickets: maint.open,
        otShifts: Object.keys(byMachine).reduce(function (s, id) { return s + (byMachine[id].otShifts || 0); }, 0),
        machineUtilization: machines.length ? pct(machines.filter(function (m) { return m.status === 'running'; }).length, machines.length) : 0
      },
      byMachine: Object.keys(byMachine).sort().map(function (k) { return byMachine[k]; }),
      byProduct: Object.keys(byProduct).map(function (k) { var p = byProduct[k]; p.defectRate = pct(p.defect, p.actual + p.defect); p.yield = pct(p.actual, p.actual + p.defect); return p; }),
      byShift: byShift, trend: trend, ngByReason: ngByReason, ngByReasonProduct: ngByReasonProduct, ngByPart: ngByPart, ngDaily: ngDaily,
      defectPartGroups: LINE_CONFIG.DEFECT_PART_GROUPS, maintenance: maint, jobOrders: joList, dailyCheck: dailyCheck
    }
  };
}

function getSortedProductionData(token, sortField, sortOrder, filters) {
  requireLogin(token);
  var f = safeJson(filters, {}) || {};
  if (f.dateRange) { var r = resolveDateRange(f.dateRange); f.dateFrom = r.from; f.dateTo = r.to; }
  var rows = queryProduction(f);
  if (sortField) {
    var dir = sortOrder === 'asc' ? 1 : -1;
    rows.sort(function (a, b) { return (a[sortField] > b[sortField] ? 1 : a[sortField] < b[sortField] ? -1 : 0) * dir; });
  }
  return { success: true, data: rows.slice(0, toNumber(f.limit, 500)) };
}

function csvCell(v) {
  var s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportProductionCSV(token, dateFrom, dateTo) {
  requireRole(token, 'supervisor');
  var rows = queryProduction({ dateFrom: dateFrom || getWorkDate(), dateTo: dateTo || getWorkDate() });
  rows.sort(function (a, b) { return a.timestamp > b.timestamp ? 1 : -1; });
  var head = ['Date', 'TimePeriod', 'Shift', 'MachineID', 'ProductCode', 'JobOrderID', 'PlannedQty', 'ActualQty', 'DefectQty', 'Remark', 'EmployeeID', 'EmployeeName', 'Status', 'Timestamp'];
  var lines = [head.join(',')].concat(rows.map(function (r) {
    return [r.date, r.timePeriod, r.shift, r.machineId, r.productCode, r.jobOrderId, r.plannedQty, r.actualQty, r.defectQty, r.remark, r.employeeId, r.employeeName, r.status, r.timestamp].map(csvCell).join(',');
  }));
  return { success: true, csv: '﻿' + lines.join('\n'), filename: LINE_CONFIG.LINE_CODE + '_production_' + dateFrom + '_' + dateTo + '.csv' };
}

/**
 * พนักงานที่เช็คเข้างาน (work) / เข้า OT (ot) ของ SubDepartment ที่ตั้งไว้ (LINE_CONFIG.ATTENDANCE)
 * อ่านจากแท็บ IMPORTRANGE ใน Spreadsheet ของไลน์ — ใช้ใน Production Report PDF
 */
function getManpowerReport(token, dateRange) {
  requireLogin(token);
  var cfg = LINE_CONFIG.ATTENDANCE || {};
  var range = resolveDateRange(dateRange);
  var out = { sheet: cfg.SHEET, subDepartment: cfg.SUB_DEPARTMENT, range: range, missing: false, people: [], byDate: [], workCount: 0, otCount: 0 };
  var sh = cfg.SHEET ? getSheet(cfg.SHEET) : null;
  if (!sh || sh.getLastRow() < 2) { out.missing = true; return { success: true, data: out }; }
  var values = sh.getDataRange().getValues();
  var norm = function (v) { return String(v === null || v === undefined ? '' : v).replace(/\s+/g, '').toLowerCase(); };
  var head = values[0].map(norm);
  var col = function (name) { return head.indexOf(norm(name)); };
  var c = { date: col('WorkDate'), id: col('Username'), name: col('Name'), type: col('Type'), sub: col('SubDepartment'), pos: col('Position') };
  if (c.date < 0 || c.type < 0 || c.sub < 0) { out.missing = true; out.message = 'ไม่พบคอลัมน์ WorkDate/Type/SubDepartment ในแท็บ ' + cfg.SHEET; return { success: true, data: out }; }
  var want = norm(cfg.SUB_DEPARTMENT);
  var toDate = function (v) {
    if (v instanceof Date) return formatDateOnly(v);
    var s = String(v || '').trim(), m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    return m ? m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2) : s.substring(0, 10);
  };
  var cell = function (r, i) { return i < 0 ? '' : String(r[i] === null || r[i] === undefined ? '' : r[i]).trim(); };
  var people = {}, byDate = {}, seen = {};
  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (norm(r[c.sub]) !== want) continue;
    var type = norm(r[c.type]);
    if (type !== 'work' && type !== 'ot') continue;
    var d = toDate(r[c.date]);
    if (!d || (range.from && d < range.from) || (range.to && d > range.to)) continue;
    var id = cell(r, c.id) || cell(r, c.name);
    var key = d + '|' + id + '|' + type;
    if (seen[key]) continue;
    seen[key] = true;
    var p = people[id] = people[id] || { employeeId: cell(r, c.id), name: cell(r, c.name), position: cell(r, c.pos), workDays: 0, otDays: 0 };
    if (type === 'work') p.workDays++; else p.otDays++;
    var b = byDate[d] = byDate[d] || { date: d, work: 0, ot: 0 };
    b[type === 'work' ? 'work' : 'ot']++;
  }
  out.people = Object.keys(people).map(function (k) { return people[k]; }).sort(function (a, b) {
    var la = /leader/i.test(a.position) ? 0 : 1, lb = /leader/i.test(b.position) ? 0 : 1;
    return la - lb || (a.name > b.name ? 1 : a.name < b.name ? -1 : 0);
  });
  out.byDate = Object.keys(byDate).sort().map(function (k) { return byDate[k]; });
  out.workCount = out.people.filter(function (p) { return p.workDays > 0; }).length;
  out.otCount = out.people.filter(function (p) { return p.otDays > 0; }).length;
  return { success: true, data: out };
}

/** ส่งออก NG แยก component (สำหรับ QC) */
function exportQCDefectCSV(token, dateFrom, dateTo, dateMode, timeFrom, timeTo) {
  requireLogin(token);
  var rows;
  if (dateMode === 'timestamp') {
    var fromTs = dateFrom + ' ' + (timeFrom || '00:00') + ':00', toTs = dateTo + ' ' + (timeTo || '23:59') + ':59';
    rows = queryProduction({ dateFrom: addDays(dateFrom, -1), dateTo: addDays(dateTo, 1) })
      .filter(function (r) { return r.timestamp >= fromTs && r.timestamp <= toTs; });
  } else {
    rows = queryProduction({ dateFrom: dateFrom, dateTo: dateTo });
  }
  var head = ['Date', 'Timestamp', 'MachineID', 'ProductCode', 'JobOrderID', 'ComponentCode', 'ComponentName', 'PartGroup', 'Qty', 'Symptom', 'EmployeeName'];
  var lines = [head.join(',')];
  var totals = {};
  var n = 0;
  rows.filter(function (r) { return r.defectQty > 0; }).forEach(function (r) {
    var det = r.defectDetails || {};
    var keys = Object.keys(det);
    if (!keys.length) det = { '-': { componentName: '', qty: r.defectQty } }, keys = ['-'];
    keys.forEach(function (code) {
      var g = classifyDefectComponent(code, det[code].componentName);
      totals[g] = (totals[g] || 0) + toNumber(det[code].qty);
      lines.push([r.date, r.timestamp, r.machineId, r.productCode, r.jobOrderId, code, det[code].componentName, g, det[code].qty, ngReasonOf(r.remark), r.employeeName].map(csvCell).join(','));
      n++;
    });
  });
  return { success: true, csv: '﻿' + lines.join('\n'), filename: LINE_CONFIG.LINE_CODE + '_NG_' + dateFrom + '_' + dateTo + '.csv', rows: n, totals: totals };
}

// ---------- ตามรายการต้นทางของอาการ NG (คลิกแท่ง Pareto) + ย้ายอาการที่ลงผิด ----------
/** แหล่งของอาการ: แถว sort-adjust → งานคัดแยก ST-... ; อื่น ๆ → แถวกรอกยอดเอง */
function sortJobIdOfRemark_(remark) {
  var r = String(remark || '').trim(), adj = LINE_CONFIG.SORTING_ADJUST_NG_REASON;
  if (r.indexOf(adj) !== 0) return '';
  var m = r.substring(adj.length).match(/ST-[0-9A-Za-z-]+/);
  return m ? m[0] : '';
}

/** รายการ NG ที่นับเข้าอาการ reason (ตัวกรองเดียวกับ Dashboard; productCode ว่าง = ทุกรุ่น) */
function getNgReasonEntries(token, dateRange, reason, productCode, shiftDN, jobOrderId) {
  requireLogin(token);
  reason = String(reason || '');
  var range = resolveDateRange(dateRange);
  var rows = queryProduction({ dateFrom: range.from, dateTo: range.to, shiftDN: shiftDN || '', productCode: productCode || '', jobOrderId: jobOrderId || '' });
  var out = rows.filter(function (r) { return r.defectQty > 0 && ngReasonOf(r.remark) === reason; }).map(function (r) {
    var st = r.status === 'sort-adjust' ? sortJobIdOfRemark_(r.remark) : '';
    return {
      logId: r.logId, date: r.date, timestamp: r.timestamp, shiftDN: r.shiftDN, timePeriod: r.timePeriod, machineId: r.machineId,
      productCode: r.productCode, jobOrderId: r.jobOrderId, defectQty: r.defectQty, employeeName: r.employeeName,
      remark: st ? ngReasonOf(r.remark) : r.remark, source: st ? 'sorting' : 'production', sortJobId: st
    };
  });
  out.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : String(b.timestamp).localeCompare(String(a.timestamp)); });
  return { success: true, data: out };
}

/**
 * ย้ายอาการ NG ที่ลงผิด (หัวหน้าขึ้นไป)
 * items: [{ source:'production', logId } | { source:'sorting', sortJobId }] — แถวกรอกยอดแก้ Remark ตรง ;
 * ยอดจากการคัดแยกแก้หมายเหตุของงานคัดแยกต้นทาง (แถวปรับยอดยังอ้างเลขงานเดิม)
 */
function reassignNgReason(token, items, newReason) {
  var u = requireRole(token, 'supervisor');
  newReason = String(newReason || '').trim();
  if (!hasNgReason(newReason)) throw new Error('กรุณาเลือกอาการใหม่');
  if (newReason.length > 200) throw new Error('อาการยาวเกินไป');
  items = safeJson(items, items) || [];
  if (!items.length) throw new Error('กรุณาเลือกรายการ');
  if (items.length > 500) throw new Error('เลือกได้ไม่เกิน 500 รายการต่อครั้ง');
  var done = 0, seenJob = {}, changes = [];
  items.forEach(function (it) {
    if (it.source === 'sorting') {
      var jid = String(it.sortJobId || '');
      if (!jid || seenJob[jid]) return;
      seenJob[jid] = true;
      var s = findRow('SortingLog', 'JobID', jid);
      if (!s) throw new Error('ไม่พบงานคัดแยก ' + jid);
      updateRow('SortingLog', 'JobID', jid, { Remark: newReason });
      changes.push({ sortJobId: jid, before: String(s.Remark || '') });
    } else {
      var row = getProductionRow(String(it.logId || ''));
      if (row.status === 'cancelled') throw new Error('รายการ ' + row.logId + ' ถูกยกเลิกแล้ว');
      if (row.status === 'sort-adjust') throw new Error('รายการ ' + row.logId + ' มาจากงานคัดแยก — ต้องแก้ที่งานคัดแยก');
      updateRow('ProductionLog', 'LogID', row.logId, { Remark: newReason });
      changes.push({ logId: row.logId, before: row.remark });
    }
    done++;
  });
  logAction(u, 'reassignNgReason', { newReason: newReason, changes: changes });
  return { success: true, updated: done };
}

/**
 * จอ TV (dashboard.html → tv.html) — ยอดผลิตวันทำงานปัจจุบัน แยก กะเช้า / กะดึก ต่อเครื่อง
 * พนักงานลงยอดตอนเลิกกะทีเดียว → ไม่เทียบเป้ารายชั่วโมง ; แผน/OEE ต่อกะมาจาก getDashboardData(shiftDN)
 * (แผน = capacity × ชม.ของกะที่มีการลงยอด — สูตรเดียวกับหน้า Dashboard)
 */
function getTvDashboard(token) {
  requireLogin(token);
  touchSession(token); // จอ TV เปิดค้าง — ไม่ให้หลุด login ระหว่างวัน
  var all = getDashboardData(token, 'today').data;
  var byShiftDash = { Day: getDashboardData(token, 'today', '', 'Day').data, Night: getDashboardData(token, 'today', '', 'Night').data };
  var today = all.range.from;
  var machines = getMachines().filter(function (m) { return m.installed; });
  var productNames = {};
  getMasterData().products.forEach(function (p) { productNames[String(p.ProductCode)] = p.ProductName || String(p.ProductCode); });
  var oeeAll = {};
  all.byMachine.forEach(function (b) { oeeAll[b.machineId] = b; });

  var per = {};
  function blankShift() { return { actual: 0, defect: 0, plan: 0, oee: null, entries: 0, products: {} }; }
  function ensure(id, name, group, status, cp) {
    return per[id] = per[id] || { machineId: id, machineName: name || id, group: group || '', status: status || 'running',
      currentProduct: cp || '', productName: productNames[cp] || cp || '', capacity: 0, actual: 0, defect: 0, lastEntry: '',
      shifts: { Day: blankShift(), Night: blankShift() } };
  }
  machines.forEach(function (m) { ensure(m.machineId, m.machineName, m.group, m.status, m.currentProduct).capacity = m.effectiveCapacity; });
  ['Day', 'Night'].forEach(function (sd) {
    byShiftDash[sd].byMachine.forEach(function (b) {
      var sh = ensure(b.machineId, b.machineName).shifts[sd];
      sh.plan = b.plan; sh.oee = b.oee;
    });
  });

  var rows = queryProduction({ dateFrom: addDays(today, -6), dateTo: today }); // ล่าสุดก่อน, ไม่รวมที่ยกเลิก
  var days = {};
  for (var i = 6; i >= 0; i--) { var dd = addDays(today, -i); days[dd] = { date: dd, Day: 0, Night: 0, defect: 0 }; }
  var todayRows = [];
  rows.forEach(function (r) {
    var sd = r.shiftDN === 'Night' ? 'Night' : 'Day';
    if (days[r.date]) { days[r.date][sd] += r.actualQty; days[r.date].defect += r.defectQty; }
    if (r.date !== today) return;
    todayRows.push(r);
    var pm = ensure(r.machineId, r.machineId, '', 'running', r.productCode);
    pm.actual += r.actualQty; pm.defect += r.defectQty;
    var sh = pm.shifts[sd];
    sh.actual += r.actualQty; sh.defect += r.defectQty;
    if (r.status !== 'sort-adjust') { sh.entries++; sh.products[r.productCode] = productNames[r.productCode] || r.productCode; }
    if (!pm.lastEntry && r.status !== 'sort-adjust') {
      pm.lastEntry = String(r.timestamp || '');
      if (!pm.currentProduct) { pm.currentProduct = r.productCode; pm.productName = productNames[r.productCode] || r.productCode; }
    }
  });

  var order = machines.map(function (m) { return m.machineId; });
  var machineList = Object.keys(per).map(function (k) {
    var m = per[k];
    m.oee = oeeAll[k] ? oeeAll[k].oee : null;
    m.defectRate = pct(m.defect, m.actual + m.defect);
    ['Day', 'Night'].forEach(function (sd) { m.shifts[sd].products = Object.keys(m.shifts[sd].products).map(function (c) { return m.shifts[sd].products[c]; }); });
    return m;
  }).sort(function (a, b) {
    var ia = order.indexOf(a.machineId), ib = order.indexOf(b.machineId);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.machineId.localeCompare(b.machineId);
  });

  function shiftKpi(d) {
    return { actual: d.kpi.actual, defect: d.kpi.defect, plan: d.kpi.plan, oee: d.kpi.oee, defectRate: d.kpi.defectRate,
      reported: d.byMachine.filter(function (b) { return b.actual > 0 || b.defect > 0; }).length };
  }
  var ticker = todayRows.filter(function (r) { return r.status !== 'sort-adjust' && (r.actualQty > 0 || r.defectQty > 0); }).slice(0, 15).map(function (r) {
    return { timestamp: String(r.timestamp || ''), machineId: r.machineId, machineName: (per[r.machineId] || {}).machineName || r.machineId,
      productName: productNames[r.productCode] || r.productCode, shiftDN: r.shiftDN === 'Night' ? 'Night' : 'Day',
      actual: r.actualQty, defect: r.defectQty };
  });

  return {
    success: true,
    data: {
      lineName: LINE_CONFIG.LINE_NAME, workDate: today, serverTime: formatDate(new Date()), shiftDN: detectShift(),
      kpi: { actual: all.kpi.actual, defect: all.kpi.defect, defectRate: all.kpi.defectRate, oee: all.kpi.oee, plan: all.kpi.plan, openTickets: all.kpi.openTickets,
        yield: pct(all.kpi.actual, all.kpi.actual + all.kpi.defect) },
      shifts: { Day: shiftKpi(byShiftDash.Day), Night: shiftKpi(byShiftDash.Night) },
      machines: machineList,
      week: Object.keys(days).sort().map(function (k) { var x = days[k]; x.total = x.Day + x.Night; return x; }),
      ticker: ticker
    }
  };
}
