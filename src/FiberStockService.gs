/**
 * FiberStockService.gs — เบิกไฟเบอร์ Arc Stack (High / Medium) แบบ "เบิกเป็นชิ้นต่อ Order"
 * (ใบ "ตารางรับเข้าไฟเบอร์ Cut Chamber" ที่ติดป้าย Arc Stack Medium 1# / High)
 *
 * วงจร:
 *   1) เปิดเบิก (FiberStock) = รับไฟเบอร์เข้ามา 1 Order เช่น 100,000 ชิ้น → สถานะ open
 *   2) พนักงานลงเบิกผลิตรายวัน (FiberStockUse) → ยอดคงเหลือลดลงเรื่อยๆ (ห้ามลงเกินยอดคงเหลือ)
 *   3) คงเหลือ = 0 → ปิด Order อัตโนมัติ (closed) → ถึงจะเปิดเบิก Order ใหม่ได้
 *   เครื่องละ 1 Order ที่เปิดอยู่เท่านั้น ; ของเหลือค้าง (เสีย/คืน) → หัวหน้ากด "ปิดยอด" พร้อมเหตุผล
 */
function fiberStockConfig() { return LINE_CONFIG.FIBER_STOCK; }

function fiberStockMachine(machineId) {
  var list = fiberStockConfig().MACHINES || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === String(machineId)) return list[i];
  return null;
}

function fiberStockToObj(r) {
  return {
    stockId: String(r.StockID), timestamp: r.Timestamp, receiveDate: r.ReceiveDate, machineId: String(r.MachineID),
    orderNo: String(r.OrderNo || ''), receivedQty: toNumber(r.ReceivedQty), usedQty: toNumber(r.UsedQty),
    status: String(r.Status || 'open'), recordedBy: String(r.RecordedBy || ''), recorderName: r.RecorderName || '', remark: r.Remark || '',
    closedAt: r.ClosedAt || '', closedBy: r.ClosedBy || '', closeReason: r.CloseReason || '', updatedAt: r.UpdatedAt || '', updatedBy: r.UpdatedBy || ''
  };
}

function fiberStockUseToObj(r) {
  return {
    useId: String(r.UseID), timestamp: r.Timestamp, stockId: String(r.StockID), date: r.Date, shiftDN: r.ShiftDN,
    machineId: String(r.MachineID), qty: toNumber(r.Qty), recordedBy: String(r.RecordedBy || ''), recorderName: r.RecorderName || '',
    remark: r.Remark || '', status: String(r.Status || 'active'), updatedAt: r.UpdatedAt || '', updatedBy: r.UpdatedBy || ''
  };
}

/* ---- เขียนชีทโดยตรง (เรียกภายใต้ withLock ของ caller เท่านั้น — appendRow/updateRow มี lock ของตัวเอง ซ้อนไม่ได้) ---- */
function fsAppendRaw(name, obj) {
  var headers = getHeaders(name);
  getSheet(name).appendRow(headers.map(function (h) { var v = obj[h]; return v === undefined || v === null ? '' : v; }));
}

function fsUpdateRaw(name, rowObj, updates) {
  var headers = getHeaders(name), sh = getSheet(name);
  Object.keys(updates).forEach(function (k) {
    var c = headers.indexOf(k);
    if (c >= 0) sh.getRange(rowObj._row, c + 1).setValue(updates[k] === undefined || updates[k] === null ? '' : updates[k]);
  });
}

function fsEnsureSheets() { ensureSheetExists('FiberStock'); ensureSheetExists('FiberStockUse'); }

/** อ่านทั้งหมด (ภายใต้ lock หรือไม่ก็ได้) → { lots: [raw], uses: [raw active] } */
function fsReadAll() {
  return {
    lots: getAllRows('FiberStock').filter(function (r) { return String(r.Status) !== 'cancelled'; }),
    uses: getAllRows('FiberStockUse').filter(function (r) { return String(r.Status || 'active') === 'active'; })
  };
}

function fsUsedOf(uses, stockId) {
  return uses.reduce(function (a, r) { return String(r.StockID) === String(stockId) ? a + toNumber(r.Qty) : a; }, 0);
}

function fsOpenLot(lots, machineId) {
  return lots.filter(function (r) { return String(r.MachineID) === String(machineId) && String(r.Status) === 'open'; })[0] || null;
}

/** Order ล่าสุดของเครื่อง (ตามเวลาเปิดเบิก) */
function fsLatestLot(lots, machineId) {
  return lots.filter(function (r) { return String(r.MachineID) === String(machineId); })
    .sort(function (a, b) { return String(a.Timestamp) < String(b.Timestamp) ? 1 : -1; })[0] || null;
}

/** คำนวณยอดใช้ใหม่ + ปิด/เปิด Order ตามยอดคงเหลือ (ภายใต้ lock) */
function fsSyncLot(lot, uses, u) {
  var used = fsUsedOf(uses, lot.StockID);
  var bal = toNumber(lot.ReceivedQty) - used;
  var upd = { UsedQty: used, UpdatedAt: formatDate(), UpdatedBy: u.name };
  if (bal <= 0 && String(lot.Status) === 'open') {
    upd.Status = 'closed'; upd.ClosedAt = formatDate(); upd.ClosedBy = u.name; upd.CloseReason = 'ใช้ครบ';
  } else if (bal > 0 && String(lot.Status) === 'closed' && String(lot.CloseReason) === 'ใช้ครบ') {
    // แก้/ลบยอดของ Order ที่เพิ่งปิด (ยังไม่เปิด Order ใหม่) → กลับมาเปิดต่อ
    upd.Status = 'open'; upd.ClosedAt = ''; upd.ClosedBy = ''; upd.CloseReason = '';
  }
  fsUpdateRaw('FiberStock', lot, upd);
  return { used: used, balance: bal, closed: upd.Status === 'closed' };
}

/** Order ที่ยังแก้ยอดเบิกได้: Order ที่เปิดอยู่ หรือ Order ล่าสุดที่ปิดเพราะใช้ครบ (ยังไม่เปิดใหม่) */
function fsLotEditable(lots, lot) {
  if (!lot) return false;
  if (String(lot.Status) === 'open') return true;
  var latest = fsLatestLot(lots, lot.MachineID);
  return String(lot.Status) === 'closed' && String(lot.CloseReason) === 'ใช้ครบ' && latest && String(latest.StockID) === String(lot.StockID);
}

function fsFindRaw(rows, col, id) {
  for (var i = 0; i < rows.length; i++) if (String(rows[i][col]) === String(id)) return rows[i];
  return null;
}

/** ข้อมูลหน้า "เบิกไฟเบอร์ Arc Stack": ทุก Order ของแต่ละเครื่อง + ยอดเบิกรายวัน + ยอดผลิต (ตัวช่วยเทียบ) */
function getFiberStock(token) {
  requireLogin(token);
  var cfg = fiberStockConfig();
  var ids = (cfg.MACHINES || []).map(function (m) { return m.id; });
  var all = fsReadAll();
  var lots = all.lots.filter(function (r) { return ids.indexOf(String(r.MachineID)) >= 0; }).map(fiberStockToObj);
  var uses = all.uses.filter(function (r) { return ids.indexOf(String(r.MachineID)) >= 0; }).map(fiberStockUseToObj);
  lots.forEach(function (l) {
    l.usedQty = uses.reduce(function (a, x) { return x.stockId === l.stockId ? a + x.qty : a; }, 0);
    l.balance = l.receivedQty - l.usedQty;
  });
  var to = getWorkDate(), from = addDays(to, -45);
  var produced = {};
  readProductionRange(from, to).forEach(function (r) {
    if (r.status === 'cancelled' || r.status === 'sort-adjust' || ids.indexOf(r.machineId) < 0) return;
    var k = r.date + '|' + r.machineId + '|' + r.shiftDN;
    produced[k] = (produced[k] || 0) + r.actualQty;
  });
  var names = {};
  getMachines().forEach(function (m) { names[m.machineId] = m.machineName; });
  return {
    success: true,
    data: {
      title: cfg.TITLE, unit: cfg.UNIT || 'ชิ้น',
      machines: (cfg.MACHINES || []).map(function (m) { return { machineId: m.id, label: m.label, no: m.no || '', machineName: names[m.id] || m.id }; }),
      lots: lots, uses: uses, produced: produced
    }
  };
}

/** เปิดเบิก Order ใหม่ — ได้เมื่อ Order เดิมของเครื่องนั้นใช้ครบ (หรือหัวหน้าปิดยอดแล้ว) */
function openFiberStock(token, data) {
  var u = requirePermission(token, 'fiber');
  data = data || {};
  var mc = fiberStockMachine(data.machineId);
  if (!mc) throw new Error('เครื่องนี้ไม่ได้เบิกไฟเบอร์แบบ Order');
  var orderNo = String(data.orderNo || '').trim().toUpperCase();
  if (!orderNo) throw new Error('กรุณากรอกเลข Order');
  var qty = Math.round(toNumber(data.receivedQty));
  if (!(qty > 0)) throw new Error('กรุณากรอกจำนวนที่เบิก (ชิ้น)');
  var receiveDate = data.receiveDate || getWorkDate();
  if (!isValidDateStr(receiveDate) || receiveDate > getWorkDate()) throw new Error('วันรับเข้าไม่ถูกต้อง');
  fsEnsureSheets();
  var res = withLock(function () {
    var all = fsReadAll();
    var open = fsOpenLot(all.lots, mc.id);
    if (open) {
      var bal = toNumber(open.ReceivedQty) - fsUsedOf(all.uses, open.StockID);
      throw new Error('Order ' + open.OrderNo + ' ยังเบิกไม่หมด (คงเหลือ ' + bal.toLocaleString() + ' ชิ้น) — ลงเบิกผลิตให้ครบก่อน หรือให้หัวหน้ากด "ปิดยอด"');
    }
    var dup = all.lots.filter(function (r) { return String(r.MachineID) === mc.id && String(r.OrderNo).toUpperCase() === orderNo; })[0];
    if (dup) throw new Error('Order ' + orderNo + ' ของเครื่องนี้ เปิดเบิกไปแล้วเมื่อ ' + dup.ReceiveDate);
    var id = makeId('FS', receiveDate);
    fsAppendRaw('FiberStock', {
      StockID: id, Timestamp: formatDate(), ReceiveDate: receiveDate, MachineID: mc.id, OrderNo: orderNo, ReceivedQty: qty, UsedQty: 0,
      Status: 'open', RecordedBy: u.employeeId, RecorderName: u.name, Remark: String(data.remark || '').trim()
    });
    return { success: true, stockId: id };
  });
  logAction(u, 'openFiberStock', { stockId: res.stockId, machineId: mc.id, orderNo: orderNo, qty: qty });
  return res;
}

/** ลงเบิกผลิตรายวัน (มี useId = แก้ไข) — ตัดจาก Order ที่เปิดอยู่ของเครื่องนั้น */
function saveFiberStockUse(token, data) {
  var u = requirePermission(token, 'fiber');
  data = data || {};
  var mc = fiberStockMachine(data.machineId);
  if (!mc) throw new Error('เครื่องนี้ไม่ได้เบิกไฟเบอร์แบบ Order');
  var date = data.date || getWorkDate();
  if (!isValidDateStr(date) || date > getWorkDate()) throw new Error('วันที่ไม่ถูกต้อง');
  var shiftDN = data.shiftDN;
  if (DC_SHIFTS.indexOf(shiftDN) < 0) throw new Error('กรุณาเลือกกะ');
  if (date === getWorkDate() && shiftDN === 'Night' && detectShift() === 'Day') throw new Error('ยังไม่ถึงกะดึก');
  var qty = Math.round(toNumber(data.qty));
  if (!(qty > 0)) throw new Error('กรุณากรอกจำนวนที่เบิก (ชิ้น)');
  var remark = String(data.remark || '').trim();
  fsEnsureSheets();
  return withLock(function () {
    var all = fsReadAll();
    var lot, cur = null;
    if (data.useId) {
      cur = fsFindRaw(all.uses, 'UseID', data.useId);
      if (!cur) throw new Error('ไม่พบรายการ');
      lot = fsFindRaw(all.lots, 'StockID', cur.StockID);
      if (!fsLotEditable(all.lots, lot)) throw new Error('Order นี้ปิดไปแล้ว — แก้ไขยอดไม่ได้');
    } else {
      if (data.clientRequestId) {
        var dup = all.uses.filter(function (r) { return String(r.ClientRequestID) === String(data.clientRequestId); })[0];
        if (dup) return { success: true, duplicate: true, useId: String(dup.UseID) };
      }
      lot = fsOpenLot(all.lots, mc.id);
      if (!lot) throw new Error('เครื่องนี้ยังไม่มี Order ที่เปิดเบิก — เปิดเบิก Order ใหม่ก่อน');
    }
    var used = fsUsedOf(all.uses, lot.StockID) - (cur ? toNumber(cur.Qty) : 0);
    var bal = toNumber(lot.ReceivedQty) - used;
    if (qty > bal) throw new Error('เกินยอดคงเหลือของ Order ' + lot.OrderNo + ' (คงเหลือ ' + bal.toLocaleString() + ' ชิ้น) — ถ้าไฟเบอร์หมด Order แล้ว ลงเท่าที่เหลือ แล้วเปิดเบิก Order ใหม่');
    var fields = { Date: date, ShiftDN: shiftDN, Qty: qty, Remark: remark };
    var id;
    if (cur) {
      fields.UpdatedAt = formatDate(); fields.UpdatedBy = u.name;
      fsUpdateRaw('FiberStockUse', cur, fields);
      cur.Qty = qty; id = String(cur.UseID);
    } else {
      id = makeId('FSU', date);
      fields.UseID = id; fields.Timestamp = formatDate(); fields.StockID = lot.StockID; fields.MachineID = mc.id;
      fields.RecordedBy = u.employeeId; fields.RecorderName = u.name; fields.Status = 'active'; fields.ClientRequestID = data.clientRequestId || '';
      fsAppendRaw('FiberStockUse', fields);
      all.uses.push({ StockID: lot.StockID, Qty: qty });
    }
    var s = fsSyncLot(lot, all.uses, u);
    return { success: true, updated: !!cur, useId: id, orderNo: String(lot.OrderNo), balance: s.balance, closed: s.closed };
  });
}

/** ลบยอดเบิกรายวัน — ผู้บันทึกหรือหัวหน้า และเฉพาะ Order ที่ยังแก้ได้ */
function cancelFiberStockUse(token, useId) {
  var u = requirePermission(token, 'fiber');
  fsEnsureSheets();
  var res = withLock(function () {
    var all = fsReadAll();
    var cur = fsFindRaw(all.uses, 'UseID', useId);
    if (!cur) throw new Error('ไม่พบรายการ');
    if (String(cur.RecordedBy) !== u.employeeId && roleLevel(u.role) < roleLevel('supervisor')) throw new Error('ลบได้เฉพาะผู้บันทึกหรือหัวหน้า');
    var lot = fsFindRaw(all.lots, 'StockID', cur.StockID);
    if (!fsLotEditable(all.lots, lot)) throw new Error('Order นี้ปิดไปแล้ว — ลบยอดไม่ได้');
    fsUpdateRaw('FiberStockUse', cur, { Status: 'cancelled', UpdatedAt: formatDate(), UpdatedBy: u.name });
    var rest = all.uses.filter(function (r) { return String(r.UseID) !== String(useId); });
    var s = fsSyncLot(lot, rest, u);
    return { success: true, balance: s.balance };
  });
  logAction(u, 'cancelFiberStockUse', { useId: useId });
  return res;
}

/** หัวหน้า: ปิดยอด Order ที่ยังเหลือ (ไฟเบอร์เสีย/คืนคลัง/ย้ายเครื่อง) → เปิดเบิกใหม่ได้ */
function closeFiberStock(token, stockId, reason) {
  var u = requirePermission(token, 'fiber');
  if (roleLevel(u.role) < roleLevel('supervisor')) throw new Error('ปิดยอดได้เฉพาะหัวหน้า');
  reason = String(reason || '').trim();
  if (!reason) throw new Error('กรุณาระบุเหตุผลที่ปิดยอด (เช่น ไฟเบอร์เสีย / คืนคลัง)');
  fsEnsureSheets();
  var res = withLock(function () {
    var all = fsReadAll();
    var lot = fsFindRaw(all.lots, 'StockID', stockId);
    if (!lot || String(lot.Status) !== 'open') throw new Error('Order นี้ไม่ได้เปิดอยู่');
    var used = fsUsedOf(all.uses, lot.StockID);
    var left = toNumber(lot.ReceivedQty) - used;
    fsUpdateRaw('FiberStock', lot, {
      UsedQty: used, Status: 'closed', ClosedAt: formatDate(), ClosedBy: u.name,
      CloseReason: 'ปิดยอด เหลือ ' + left + ' ชิ้น: ' + reason, UpdatedAt: formatDate(), UpdatedBy: u.name
    });
    return { success: true, left: left };
  });
  logAction(u, 'closeFiberStock', { stockId: stockId, left: res.left, reason: reason });
  return res;
}

/** หัวหน้า: แก้เลข Order / จำนวนรับ / วันรับเข้า ของ Order ที่เปิดอยู่ (กรอกผิด) ; จำนวนรับต้องไม่น้อยกว่ายอดที่ใช้ไปแล้ว */
function updateFiberStock(token, stockId, data) {
  var u = requirePermission(token, 'fiber');
  if (roleLevel(u.role) < roleLevel('supervisor')) throw new Error('แก้ไขได้เฉพาะหัวหน้า');
  data = data || {};
  fsEnsureSheets();
  return withLock(function () {
    var all = fsReadAll();
    var lot = fsFindRaw(all.lots, 'StockID', stockId);
    if (!fsLotEditable(all.lots, lot)) throw new Error('Order นี้ปิดไปแล้ว — แก้ไขไม่ได้');
    var used = fsUsedOf(all.uses, lot.StockID);
    var upd = {};
    if (data.orderNo !== undefined) {
      var no = String(data.orderNo || '').trim().toUpperCase();
      if (!no) throw new Error('กรุณากรอกเลข Order');
      upd.OrderNo = no;
    }
    if (data.receivedQty !== undefined) {
      var q = Math.round(toNumber(data.receivedQty));
      if (!(q > 0) || q < used) throw new Error('จำนวนรับต้องไม่น้อยกว่ายอดที่ใช้ไปแล้ว (' + used.toLocaleString() + ' ชิ้น)');
      upd.ReceivedQty = q;
    }
    if (data.receiveDate !== undefined) {
      if (!isValidDateStr(data.receiveDate) || data.receiveDate > getWorkDate()) throw new Error('วันรับเข้าไม่ถูกต้อง');
      upd.ReceiveDate = data.receiveDate;
    }
    fsUpdateRaw('FiberStock', lot, upd);
    Object.keys(upd).forEach(function (k) { lot[k] = upd[k]; });
    var s = fsSyncLot(lot, all.uses, u);
    return { success: true, balance: s.balance, closed: s.closed };
  });
}

/** หัวหน้า: ยกเลิก Order ที่เปิดผิด (ต้องยังไม่มียอดเบิกรายวัน) */
function cancelFiberStock(token, stockId) {
  var u = requirePermission(token, 'fiber');
  if (roleLevel(u.role) < roleLevel('supervisor')) throw new Error('ยกเลิกได้เฉพาะหัวหน้า');
  fsEnsureSheets();
  withLock(function () {
    var all = fsReadAll();
    var lot = fsFindRaw(all.lots, 'StockID', stockId);
    if (!lot || String(lot.Status) !== 'open') throw new Error('Order นี้ไม่ได้เปิดอยู่');
    if (fsUsedOf(all.uses, lot.StockID) > 0) throw new Error('Order นี้มียอดเบิกแล้ว — ลบยอดเบิกออกก่อน หรือใช้ "ปิดยอด"');
    fsUpdateRaw('FiberStock', lot, { Status: 'cancelled', UpdatedAt: formatDate(), UpdatedBy: u.name });
  });
  logAction(u, 'cancelFiberStock', { stockId: stockId });
  return { success: true };
}
