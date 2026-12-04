/**
 * ProductionService.gs — ยอดผลิต, Inbox, Action log
 */
var NG_OTHER = 'อื่นๆ';

// ---------- helpers ----------
function isValidDateStr(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }

function hasNgReason(remark) {
  var r = String(remark || '').trim();
  return !!r && r !== NG_OTHER && r !== NG_OTHER + ':' && r !== NG_OTHER + ' ()';
}

// ---------- อาการ NG (ชีต NgReasons — ผู้ใช้เพิ่มเองได้, แยกตามกลุ่มเครื่อง; MachineGroup ว่าง = ใช้ทุกเครื่อง) ----------
function getNgReasons(token) {
  requireLogin(token);
  var list = getAllRows('NgReasons').filter(function (r) { return isActiveValue(r.Active) && String(r.ReasonName || '').trim(); })
    .map(function (r) { return { reasonId: String(r.ReasonID), reasonName: String(r.ReasonName).trim(), machineGroup: String(r.MachineGroup || '') }; });
  return { success: true, data: list };
}

function addNgReason(token, reasonName, machineGroup) {
  var u = requireLogin(token);
  reasonName = String(reasonName || '').trim();
  machineGroup = String(machineGroup || '').trim();
  if (!reasonName) throw new Error('กรุณากรอกอาการ NG');
  if (reasonName === NG_OTHER) throw new Error('มี "' + NG_OTHER + '" อยู่แล้ว');
  if (reasonName.length > 100) throw new Error('อาการ NG ยาวเกินไป');
  var exists = getAllRows('NgReasons').some(function (r) {
    return isActiveValue(r.Active) && String(r.ReasonName).trim() === reasonName && (!r.MachineGroup || String(r.MachineGroup) === machineGroup);
  });
  if (exists || LINE_CONFIG.NG_REASONS.indexOf(reasonName) >= 0) return { success: true, duplicate: true, reasonName: reasonName };
  var id = makeTypeId('NG');
  appendRow('NgReasons', { ReasonID: id, ReasonName: reasonName, MachineGroup: machineGroup, Active: true, CreatedAt: formatDate(), CreatedBy: u.name });
  return { success: true, reasonId: id, reasonName: reasonName };
}

function deleteNgReason(token, reasonId) {
  requireRole(token, 'supervisor');
  if (!findRow('NgReasons', 'ReasonID', reasonId)) throw new Error('ไม่พบอาการ NG');
  updateRow('NgReasons', 'ReasonID', reasonId, { Active: false });
  return { success: true };
}

// ---------- คำแปลอาการ NG (ชีต NgReasonI18n) — ใช้เมื่อเลือกภาษา EN / 中文 ในหน้าเว็บ ----------
// แยกจาก NgReasons เพื่อให้แปลได้ทั้งอาการตั้งต้นใน config และอาการเก่าที่ยังอยู่ในข้อมูลย้อนหลัง
function getNgTranslations(token) {
  requireLogin(token);
  var list = getAllRows('NgReasonI18n').filter(function (r) { return String(r.ReasonName || '').trim(); })
    .map(function (r) { return { reasonName: String(r.ReasonName).trim(), nameEn: String(r.NameEN || '').trim(), nameZh: String(r.NameZH || '').trim() }; });
  return { success: true, data: list };
}

/** items: [{ reasonName, nameEn, nameZh }] — ว่างทั้งสองช่อง = ลบคำแปล */
function saveNgTranslations(token, items) {
  var u = requireRole(token, 'supervisor');
  items = (typeof items === 'string' ? safeJson(items, []) : items) || [];
  if (!Array.isArray(items) || !items.length) throw new Error('ไม่มีรายการ');
  if (items.length > 500) throw new Error('รายการต่อครั้ง ไม่เกิน 500');
  ensureSheetExists('NgReasonI18n');
  var existing = {};
  getAllRows('NgReasonI18n').forEach(function (r) { existing[String(r.ReasonName).trim()] = r; });
  var saved = 0;
  items.forEach(function (it) {
    var name = String(it.reasonName || '').trim();
    if (!name || name.length > 200) return;
    var en = String(it.nameEn || '').trim().substring(0, 200), zh = String(it.nameZh || '').trim().substring(0, 200);
    var cur = existing[name];
    if (cur) {
      if (String(cur.NameEN || '') === en && String(cur.NameZH || '') === zh) return;
      updateRow('NgReasonI18n', 'ReasonName', name, { NameEN: en, NameZH: zh, UpdatedAt: formatDate(), UpdatedBy: u.name });
    } else {
      if (!en && !zh) return;
      appendRow('NgReasonI18n', { ReasonName: name, NameEN: en, NameZH: zh, UpdatedAt: formatDate(), UpdatedBy: u.name });
    }
    saved++;
  });
  return { success: true, saved: saved };
}

/**
 * {code:{componentName, qty}} → {details, defectQty}
 * qty ราย component = จำนวน MAT ; NG รวม = จำนวนตัว (FG) → แปลง MAT เป็นตัวด้วย BOM (ceil(qty / จำนวนต่อ FG))
 * แล้วรวมแบบ max/sum ตาม DEFECT_AGGREGATE (BOM 1:1 = เหมือนเดิม)
 */
function normalizeDefects(defectByComponent, fallbackQty, productCode) {
  var details = {};
  var qtys = [];
  var per = {};
  if (productCode) getProductBOM(productCode).forEach(function (c) { per[c.componentCode] = toNumber(c.qtyPerUnit, 1) || 1; });
  Object.keys(defectByComponent || {}).forEach(function (code) {
    var v = defectByComponent[code] || {};
    var q = Math.max(0, toNumber(v.qty));
    if (q > 0) { details[code] = { componentName: v.componentName || '', qty: q }; qtys.push(Math.ceil(q / (per[code] || 1) - 1e-9)); }
  });
  var total;
  if (!qtys.length) total = Math.max(0, toNumber(fallbackQty));
  else if (LINE_CONFIG.DEFECT_AGGREGATE === 'sum') total = qtys.reduce(function (a, b) { return a + b; }, 0);
  else total = Math.max.apply(null, qtys);
  return { details: details, defectQty: total };
}

function productionRowToObj(r) {
  return {
    logId: String(r.LogID), timestamp: r.Timestamp, date: r.Date, shift: r.Shift, timePeriod: r.TimePeriod,
    shiftDN: shiftFromPeriod(r.TimePeriod), employeeId: String(r.EmployeeID), employeeName: r.EmployeeName,
    machineId: String(r.MachineID), productCode: String(r.ProductCode), plannedQty: toNumber(r.PlannedQty),
    actualQty: toNumber(r.ActualQty), defectQty: toNumber(r.DefectQty), defectDetails: safeJson(r.DefectDetails, {}),
    remark: r.Remark || '', status: r.Status || 'completed', jobOrderId: String(r.JobOrderID || ''),
    ot: String(r.OT || '') === 'Y'
  };
}

/** อ่าน ProductionLog ตามช่วง work date (tail read + grace 2 วัน) */
function readProductionRange(dateFrom, dateTo) {
  var rows = dateFrom ? getRowsSince('ProductionLog', 'Timestamp', addDays(dateFrom, -2)) : getAllRows('ProductionLog');
  return rows.filter(function (r) {
    return (!dateFrom || r.Date >= dateFrom) && (!dateTo || r.Date <= dateTo);
  }).map(productionRowToObj);
}

function queryProduction(f) {
  f = f || {};
  var from = f.date || f.dateFrom || '', to = f.date || f.dateTo || '';
  var rows = readProductionRange(from, to).filter(function (r) {
    if (f.machineId && r.machineId !== String(f.machineId)) return false;
    if (f.employeeId && r.employeeId !== String(f.employeeId)) return false;
    if (f.productCode && r.productCode !== String(f.productCode)) return false;
    if (f.jobOrderId) {
      if (f.jobOrderId === '__unassigned__') { if (r.jobOrderId) return false; }
      else if (r.jobOrderId !== String(f.jobOrderId)) return false;
    }
    if (f.shift && r.shift !== f.shift) return false;
    if (f.shiftDN && r.shiftDN !== f.shiftDN) return false;
    if (f.status) { if (r.status !== f.status) return false; }
    else if (!f.includeCancelled && r.status === 'cancelled') return false;
    return true;
  });
  rows.sort(function (a, b) { return a.timestamp < b.timestamp ? 1 : -1; });
  if (f.limit) rows = rows.slice(0, toNumber(f.limit));
  return rows;
}

/** admin + หัวหน้า (supervisor) แก้ไข/ลบยอดผลิตของทุกคนได้ */
function canEditAllProduction(u) { return roleLevel(u.role) >= roleLevel('supervisor'); }

function canEditEntry(u, row) {
  if (row.status === 'cancelled' || row.status === 'sort-adjust') return false;
  if (canEditAllProduction(u)) return true;
  return row.employeeId === u.employeeId && row.date >= addDays(getWorkDate(), -1);
}

// ---------- reads ----------
function getProductionHistory(token, filters) {
  requireLogin(token);
  return { success: true, data: queryProduction(filters) };
}

function getTodayProductionByEmployee(token) {
  var u = requireLogin(token);
  return { success: true, data: queryProduction({ date: getWorkDate(), employeeId: u.employeeId, limit: 10 }) };
}

function getRecentProductionByEmployee(token, days) {
  var u = requireLogin(token);
  days = Math.min(7, Math.max(1, toNumber(days, 2)));
  var today = getWorkDate();
  var rows = queryProduction({ dateFrom: addDays(today, -(days - 1)), dateTo: today, employeeId: u.employeeId });
  rows.forEach(function (r) { r.canEdit = canEditEntry(u, r); });
  return { success: true, data: rows };
}

function getEditableProductionEntries(token, filters) {
  var u = requireLogin(token);
  if (!canEditAllProduction(u)) return getRecentProductionByEmployee(token, 2);
  var f = filters || {};
  if (!f.dateFrom && !f.date) { f.dateFrom = addDays(getWorkDate(), -1); f.dateTo = getWorkDate(); }
  var rows = queryProduction(f);
  rows.forEach(function (r) { r.canEdit = canEditEntry(u, r); });
  return { success: true, data: rows };
}

/** bootstrap หน้า กรอกยอด ใน 1 request */
function getProductionFormData(token, filters, include) {
  var u = requireLogin(token);
  var out = { version: getMasterDataVersion(), workDate: getWorkDate(), timePeriods: getTimePeriods() };
  if (String(include || '').indexOf('masters') >= 0) {
    out.machines = getMachines();
    out.machineProducts = {};
    out.machines.forEach(function (m) { out.machineProducts[m.machineId] = getMachineProducts(m.machineId); });
    out.bom = {};
    getAllProductsWithBOM().forEach(function (p) { out.bom[p.productCode] = p.bom; });
  }
  out.entries = getEditableProductionEntries(token, filters).data;
  out.user = u;
  return { success: true, data: out };
}

// ---------- writes ----------
function submitProduction(token, data) {
  var u = requirePermission(token, 'production');
  data = data || {};
  var m = getMachine(data.machineId);
  if (!m) throw new Error('ไม่พบเครื่องจักร');
  if (!m.currentProduct) throw new Error('เครื่องนี้ยังไม่ได้ตั้งสินค้า — แจ้งหัวหน้าให้ตั้งที่เมนูเครื่องจักร');
  if (String(data.productCode || '') !== m.currentProduct || String(data.jobOrderId || '') !== m.currentJobOrder) {
    return { success: false, settingsChanged: true, message: 'การตั้งค่าสินค้า/Job Order ของเครื่องเปลี่ยนแล้ว — โหลดข้อมูลใหม่ให้แล้ว กรุณาตรวจสอบแล้วบันทึกอีกครั้ง' };
  }
  if (!m.currentJobOrder) throw new Error('เครื่องนี้ยังไม่ได้เลือก Job Order — แจ้งหัวหน้าให้ตั้งที่เมนูเครื่องจักรก่อนลงยอด');
  assertFiberReadyForProduction(m.machineId);
  var workDate = data.workDate || getWorkDate();
  if (!isValidDateStr(workDate) || workDate > getWorkDate()) throw new Error('วันที่งานไม่ถูกต้อง');
  var timePeriod = data.timePeriod || detectTimePeriod();
  if (getTimePeriods().indexOf(timePeriod) < 0) throw new Error('ช่วงเวลาไม่ถูกต้อง');
  if (isFuturePeriod(workDate, timePeriod)) throw new Error('ยังไม่ถึงช่วงเวลา ' + timePeriod + ' — ลงยอดล่วงหน้าไม่ได้');
  var shiftDN = shiftFromPeriod(timePeriod);
  var hasShiftEntry = readProductionRange(workDate, workDate).some(function (r) {
    return r.machineId === m.machineId && r.timePeriod === shiftDN && r.status !== 'cancelled';
  });
  if (hasShiftEntry) throw new Error('เครื่องนี้ลงยอดแบบ "ทั้งกะ" ของ' + (shiftDN === 'Day' ? 'กะเช้า' : 'กะดึก') + 'วันนี้ไปแล้ว — แก้ไขที่รายการเดิมแทน');

  var now = new Date();
  var recent = getRowsSince('ProductionLog', 'Timestamp', formatDate(new Date(now.getTime() - 86400000)));
  if (data.clientRequestId) {
    for (var i = 0; i < recent.length; i++) {
      if (String(recent[i].ClientRequestID) === String(data.clientRequestId)) return { success: true, duplicate: true, logId: recent[i].LogID };
    }
  }

  var ng = normalizeDefects(data.defectByComponent, data.defectQty, data.productCode);
  var actual = toNumber(data.actualQty);
  if (ng.defectQty > 0 && !hasNgReason(data.remark)) throw new Error('กรุณาระบุอาการ NG');
  // แถว NG แยกจากแถว FG: กรอก FG + NG พร้อมกัน → บันทึกเป็น 2 แถว (FG แถวหนึ่ง, NG แถวหนึ่ง) ไม่ทิ้งยอด FG
  var fgSplit = 0;
  if (LINE_CONFIG.NG_ROW_SEPARATE && ng.defectQty > 0 && actual > 0) fgSplit = actual;
  if (LINE_CONFIG.NG_ROW_SEPARATE && ng.defectQty > 0 && actual >= 0) actual = 0;

  // กันบันทึกซ้ำจากเนื้อหาเหมือนกันภายใน 2 นาที
  var twoMin = formatDate(new Date(now.getTime() - 120000));
  for (var j = recent.length - 1; j >= 0; j--) {
    var r = recent[j];
    if (r.Timestamp < twoMin) break;
    if (String(r.EmployeeID) === u.employeeId && String(r.MachineID) === m.machineId && r.Date === workDate &&
        r.TimePeriod === timePeriod && toNumber(r.ActualQty) === actual && toNumber(r.DefectQty) === ng.defectQty &&
        r.Status !== 'cancelled') {
      return { success: true, duplicate: true, logId: r.LogID };
    }
  }

  var planned = toNumber(data.plannedQty, machineCapacity(m, m.currentProduct));
  var base = {
    Timestamp: formatDate(now), Date: workDate, Shift: shiftFromPeriod(timePeriod), TimePeriod: timePeriod,
    EmployeeID: u.employeeId, EmployeeName: u.name, MachineID: m.machineId, ProductCode: m.currentProduct,
    Status: 'completed', ClientRequestID: data.clientRequestId || '', JobOrderID: m.currentJobOrder
  };
  var fgLogId = '';
  if (fgSplit > 0) {
    fgLogId = generateUUID();
    appendRow('ProductionLog', Object.assign({}, base, { LogID: fgLogId, PlannedQty: planned, ActualQty: fgSplit, DefectQty: 0, DefectDetails: '', Remark: '' }));
  }
  var logId = generateUUID();
  appendRow('ProductionLog', Object.assign({}, base, {
    LogID: logId, PlannedQty: fgSplit > 0 ? 0 : planned, ActualQty: actual, DefectQty: ng.defectQty,
    DefectDetails: Object.keys(ng.details).length ? JSON.stringify(ng.details) : '', Remark: data.remark || ''
  }));
  if (m.currentJobOrder) {
    var jo = findRow('JobOrders', 'JobOrderID', m.currentJobOrder);
    if (jo && jo.Status === 'open') updateRow('JobOrders', 'JobOrderID', m.currentJobOrder, { Status: 'in-progress' });
  }
  return { success: true, logId: logId, fgLogId: fgLogId, split: fgSplit > 0 };
}

/**
 * ลงยอดทั้งกะ (Leader ลงตอนเลิกกะ) — 1 ครั้ง/เครื่อง/กะ
 * data = { machineId, workDate, shiftDN:'Day'|'Night', clientRequestId,
 *          lines:[{ productCode, jobOrderId, hours, actualQty, ngItems:[{ reason, componentCode, componentName, qty }] }] }
 * บันทึกต่อ line: แถว FG 1 แถว (PlannedQty = capacity × ชม.) + แถว NG แยกตามอาการ (PlannedQty 0)
 * TimePeriod = 'Day'/'Night' → รายงานแยกจากแถวรายชั่วโมงได้
 */
function submitProductionShift(token, data) {
  var u = requirePermission(token, 'production');
  if (u.role !== 'admin') throw new Error('การลงยอดทั้งกะใช้ได้เฉพาะ Admin');
  data = data || {};
  var m = getMachine(data.machineId);
  if (!m) throw new Error('ไม่พบเครื่องจักร');
  var shiftDN = data.shiftDN;
  if (!isShiftPeriod(shiftDN)) throw new Error('กรุณาเลือกกะ');
  var workDate = data.workDate || getWorkDate();
  if (!isValidDateStr(workDate) || workDate > getWorkDate()) throw new Error('วันที่งานไม่ถูกต้อง');
  if (workDate === getWorkDate() && shiftDN === 'Night' && detectShift() === 'Day') throw new Error('ยังไม่ถึงกะดึกของวันนี้');

  var existing = readProductionRange(workDate, workDate);
  if (data.clientRequestId) {
    var recent = getRowsSince('ProductionLog', 'Timestamp', formatDate(new Date(Date.now() - 86400000)));
    for (var i = 0; i < recent.length; i++) {
      if (String(recent[i].ClientRequestID) === String(data.clientRequestId)) return { success: true, duplicate: true };
    }
  }
  var clash = existing.filter(function (r) {
    return r.machineId === m.machineId && r.shiftDN === shiftDN && r.status !== 'cancelled' && r.status !== 'sort-adjust';
  });
  if (clash.length) {
    var byShift = clash.some(function (r) { return r.timePeriod === shiftDN; });
    throw new Error('เครื่องนี้มียอดของ' + (shiftDN === 'Day' ? 'กะเช้า' : 'กะดึก') + ' วันที่ ' + workDate + ' แล้ว ' + clash.length + ' รายการ (' +
      (byShift ? 'ลงแบบทั้งกะ' : 'ลงรายชั่วโมง') + ') — ลบรายการเดิมก่อน หรือแก้ไขที่รายการเดิม');
  }

  var lines = (data.lines || []).filter(function (l) { return l && l.productCode; });
  if (!lines.length) throw new Error('กรุณาใส่ยอดอย่างน้อย 1 รุ่น');
  var caps = productCapacityMap();
  var joRows = {};
  getAllRows('JobOrders').forEach(function (r) { joRows[String(r.JobOrderID)] = r; });
  var totalHours = 0;
  var prepared = lines.map(function (l, idx) {
    var no = lines.length > 1 ? ' (บรรทัดที่ ' + (idx + 1) + ')' : '';
    var productCode = String(l.productCode);
    if (m.assignedProducts.indexOf(productCode) < 0 && productCode !== m.currentProduct) throw new Error('รุ่น ' + productCode + ' ไม่ได้ผูกกับเครื่องนี้' + no);
    var joId = String(l.jobOrderId || '');
    if (!joId) throw new Error('กรุณาเลือก Job Order' + no);
    var jo = joRows[joId];
    if (!jo) throw new Error('ไม่พบ Job Order ' + joId + no);
    if (String(jo.ProductCode) !== productCode) throw new Error('Job Order ' + joId + ' เป็นของรุ่น ' + jo.ProductCode + no);
    if (!joAllowsMachine(jo.MachineID, m.machineId)) throw new Error('Job Order ' + joId + ' ไม่ได้กำหนดให้เครื่องนี้' + no);
    if (JO_ACTIVE.indexOf(jo.Status || 'open') < 0 && joId !== m.currentJobOrder) throw new Error('Job Order ' + joId + ' ปิดไปแล้ว' + no);
    var hours = toNumber(l.hours);
    if (hours < 0 || hours > 12) throw new Error('ชั่วโมงทำงานต้องอยู่ระหว่าง 0–12' + no);
    totalHours += hours;
    var actual = Math.max(0, Math.round(toNumber(l.actualQty)));
    var ngByReason = {};
    (l.ngItems || []).forEach(function (it) {
      var q = Math.max(0, Math.round(toNumber(it && it.qty)));
      if (!q) return;
      var reason = String(it.reason || '').trim();
      if (!hasNgReason(reason)) throw new Error('กรุณาระบุอาการ NG ให้ครบ' + no);
      var g = ngByReason[reason] = ngByReason[reason] || { qty: 0, details: {} };
      g.qty += q;
      if (it.componentCode) {
        var d = g.details[it.componentCode] = g.details[it.componentCode] || { componentName: it.componentName || '', qty: 0 };
        d.qty += q;
      }
    });
    // บางรายการไม่ได้ระบุชิ้นส่วน → เก็บส่วนที่เหลือเป็น "ไม่ระบุชิ้นส่วน" (กราฟ NG ตามกลุ่มชิ้นส่วนไม่หาย)
    Object.keys(ngByReason).forEach(function (k) {
      var g = ngByReason[k], keys = Object.keys(g.details);
      var withComp = keys.reduce(function (s2, c) { return s2 + g.details[c].qty; }, 0);
      if (keys.length && withComp < g.qty) g.details._NA = { componentName: 'ไม่ระบุชิ้นส่วน', qty: g.qty - withComp };
    });
    var ngTotal = Object.keys(ngByReason).reduce(function (s, k) { return s + ngByReason[k].qty; }, 0);
    if (!actual && !ngTotal) throw new Error('ยังไม่ได้ใส่ยอด FG/NG' + no);
    return { productCode: productCode, joId: joId, jo: jo, hours: hours, actual: actual, ngByReason: ngByReason,
      planned: Math.round(machineCapacity(m, productCode, caps) * hours) };
  });
  if (totalHours > 12.5) throw new Error('ชั่วโมงทำงานรวมเกิน 1 กะ (' + totalHours + ' ชม.)');

  var now = formatDate();
  var ids = [];
  prepared.forEach(function (p) {
    var base = {
      Timestamp: now, Date: workDate, Shift: shiftDN, TimePeriod: shiftDN,
      EmployeeID: u.employeeId, EmployeeName: u.name, MachineID: m.machineId, ProductCode: p.productCode,
      Status: 'completed', ClientRequestID: data.clientRequestId || '', JobOrderID: p.joId,
      OT: data.ot ? 'Y' : ''
    };
    var fgId = generateUUID(); ids.push(fgId);
    appendRow('ProductionLog', Object.assign({}, base, { LogID: fgId, PlannedQty: p.planned, ActualQty: p.actual, DefectQty: 0, DefectDetails: '', Remark: '' }));
    Object.keys(p.ngByReason).forEach(function (reason) {
      var g = p.ngByReason[reason];
      var ngId = generateUUID(); ids.push(ngId);
      appendRow('ProductionLog', Object.assign({}, base, {
        LogID: ngId, PlannedQty: 0, ActualQty: 0, DefectQty: g.qty,
        DefectDetails: Object.keys(g.details).length ? JSON.stringify(g.details) : '', Remark: reason
      }));
    });
    if (p.jo.Status === 'open') { updateRow('JobOrders', 'JobOrderID', p.joId, { Status: 'in-progress' }); p.jo.Status = 'in-progress'; }
  });
  logAction(u, 'submitProductionShift', { machineId: m.machineId, workDate: workDate, shiftDN: shiftDN, ot: !!data.ot, rows: ids.length });
  return { success: true, rows: ids.length };
}

function getProductionRow(logId) {
  var r = findRow('ProductionLog', 'LogID', logId);
  if (!r) throw new Error('ไม่พบรายการ');
  return productionRowToObj(r);
}

function updateProductionEntry(token, logId, updates) {
  var u = requireLogin(token);
  var row = getProductionRow(logId);
  if (!canEditEntry(u, row)) throw new Error('แก้ไขไม่ได้ (เกิน 2 วัน หรือไม่ใช่รายการของคุณ)');
  updates = updates || {};
  var upd = {};
  var ng = updates.defectByComponent !== undefined || updates.defectQty !== undefined
    ? normalizeDefects(updates.defectByComponent, updates.defectQty, row.productCode) : null;
  var remark = updates.remark !== undefined ? updates.remark : row.remark;
  var actual = updates.actualQty !== undefined ? toNumber(updates.actualQty) : row.actualQty;
  if (ng) {
    if (ng.defectQty > 0 && !hasNgReason(remark)) throw new Error('กรุณาระบุอาการ NG');
    if (LINE_CONFIG.NG_ROW_SEPARATE && ng.defectQty > 0 && actual > 0) {
      throw new Error('รายการเดียวใส่ได้อย่างใดอย่างหนึ่ง: FG หรือ NG — ถ้าต้องการเพิ่ม NG ให้บันทึกรายการใหม่ในช่วงเวลาเดียวกัน');
    }
    upd.DefectQty = ng.defectQty;
    upd.DefectDetails = Object.keys(ng.details).length ? JSON.stringify(ng.details) : '';
  }
  upd.ActualQty = actual;
  if (updates.remark !== undefined) upd.Remark = updates.remark;
  if (updates.plannedQty !== undefined) upd.PlannedQty = toNumber(updates.plannedQty);
  if (updates.timePeriod) {
    if (getTimePeriods().indexOf(updates.timePeriod) < 0) throw new Error('ช่วงเวลาไม่ถูกต้อง');
    if (isFuturePeriod(row.date, updates.timePeriod)) throw new Error('ยังไม่ถึงช่วงเวลา ' + updates.timePeriod);
    upd.TimePeriod = updates.timePeriod;
  }
  if (updates.jobOrderId !== undefined) upd.JobOrderID = updates.jobOrderId;
  updateRow('ProductionLog', 'LogID', logId, upd);
  logAction(u, 'updateProductionEntry', { logId: logId, before: row, updates: upd });
  return { success: true };
}

function cancelProduction(token, logId) {
  var u = requireLogin(token);
  var row = getProductionRow(logId);
  if (row.employeeId !== u.employeeId && roleLevel(u.role) < roleLevel('supervisor')) throw new Error('ไม่มีสิทธิ์ยกเลิก');
  updateRow('ProductionLog', 'LogID', logId, { Status: 'cancelled' });
  logAction(u, 'cancelProduction', { logId: logId, snapshot: row });
  return { success: true };
}

/** ลบ = เปลี่ยนสถานะเป็น cancelled ทันที (ใส่เหตุผล) */
function requestDeleteProduction(token, logId, reason) {
  var u = requireLogin(token);
  if (!String(reason || '').trim()) throw new Error('กรุณาระบุเหตุผล');
  var row = getProductionRow(logId);
  if (!canEditEntry(u, row)) throw new Error('ลบไม่ได้ (เกิน 2 วัน หรือไม่ใช่รายการของคุณ)');
  updateRow('ProductionLog', 'LogID', logId, { Status: 'cancelled' });
  logAction(u, 'deleteProduction', { logId: logId, reason: reason, snapshot: row });
  return { success: true };
}

// ---------- Inbox ----------
function addInbox(employeeId, type, title, message, refId, createdBy) {
  appendRow('Inbox', {
    InboxID: generateUUID(), EmployeeID: employeeId, Type: type, Title: title, Message: message,
    RefID: refId || '', Status: 'unread', CreatedAt: formatDate(), CreatedBy: createdBy || 'system'
  });
}

function getInbox(token) {
  var u = requireLogin(token);
  if (LINE_CONFIG.INBOX_AM_CHECKSHEET && u.role === 'operator') {
    var ref = 'AM-' + getWorkDate();
    var has = getRowsSince('Inbox', 'CreatedAt', addDays(getWorkDate(), -1)).some(function (r) {
      return String(r.EmployeeID) === u.employeeId && r.RefID === ref;
    });
    if (!has) addInbox(u.employeeId, 'am_checksheet', 'AM Check Sheet ประจำวัน', 'กรุณาตรวจเช็คเครื่องจักรก่อนเริ่มงาน', ref);
  }
  var rows = getAllRows('Inbox').filter(function (r) { return String(r.EmployeeID) === u.employeeId; })
    .sort(function (a, b) { return a.CreatedAt < b.CreatedAt ? 1 : -1; }).slice(0, 100)
    .map(function (r) {
      return { inboxId: r.InboxID, type: r.Type, title: r.Title, message: r.Message, refId: r.RefID, status: r.Status, createdAt: r.CreatedAt, createdBy: r.CreatedBy };
    });
  return { success: true, data: rows };
}

function markInboxRead(token, inboxId) {
  var u = requireLogin(token);
  var r = findRow('Inbox', 'InboxID', inboxId);
  if (!r || String(r.EmployeeID) !== u.employeeId) throw new Error('ไม่พบข้อความ');
  updateRow('Inbox', 'InboxID', inboxId, { Status: 'read' });
  return { success: true };
}

// ---------- Action log ----------
function logAction(user, action, payload) {
  try {
    appendRow('ActionLog', {
      ActionID: generateUUID(), Timestamp: formatDate(), EmployeeID: user ? user.employeeId : '',
      EmployeeName: user ? user.name : '', Action: action, Payload: JSON.stringify(payload || {})
    });
  } catch (e) { console.error('logAction failed: ' + e); }
}

function getActionLogs(token, limit) {
  var u = requireLogin(token);
  limit = Math.min(1000, toNumber(limit, 200));
  var rows = getRowsSince('ActionLog', 'Timestamp', formatDate(new Date(Date.now() - 90 * 86400000)))
    .filter(function (r) { return u.role === 'admin' || String(r.EmployeeID) === u.employeeId; })
    .reverse().slice(0, limit)
    .map(function (r) { return { timestamp: r.Timestamp, employeeId: r.EmployeeID, employeeName: r.EmployeeName, action: r.Action, payload: r.Payload }; });
  return { success: true, data: rows };
}
