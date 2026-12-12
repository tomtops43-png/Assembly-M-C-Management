/**
 * ppt-export.js — ส่งออกสรุปการผลิตเป็น PowerPoint (.pptx) ด้วย PptxGenJS
 * รูปแบบสไลด์อิงตาม "Production Summary" (ปก / Overview / Output vs plan / Trend / Monthly / Machine / Product /
 * NG causes / Maintenance / Daily Check / Sorting / Thank you) — กราฟเป็น native chart แก้ไขต่อใน PowerPoint ได้
 *
 * ใช้: await PptExport.download(ctx)  (ctx ดู build())
 * ใช้ได้ทั้งในเบราว์เซอร์ (window.PptxGenJS) และ Node (ทดสอบ: module.exports.build)
 */
(function (root) {
  const LIB_SRC = ['https://cdnjs.cloudflare.com/ajax/libs/pptxgenjs/3.12.0/pptxgen.bundle.js',
    'https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js'];

  // ---- ธีม (ตามสไลด์ต้นแบบ) ----
  const C = { navy: '0F172A', ink: '1E293B', sub: '64748B', mute: '94A3B8', line: 'E2E8F0', card: 'F8FAFC', white: 'FFFFFF',
    blue: '1A73E8', green: '1E8E3E', red: 'D93025', orange: 'E37400', gray: 'A8B3C4', amber: 'E8A317' };
  let FONT = 'Tahoma'; // รองรับภาษาไทยบน Windows/Mac ; ภาษาจีนใช้ Microsoft YaHei
  const W = 13.333, H = 7.5, MX = 0.45;
  const SERIES = ['1A73E8', '1E8E3E', 'D93025', 'E37400', '7B3FC4', '16A3B8', 'E8750F', '64748B'];

  // ข้อความบนสไลด์ตามภาษา (key = อังกฤษ) : [ไทย, 中文]
  const LBL = {
    'Production Summary': ['สรุปการผลิต', '生产汇总'], 'Data period': ['ช่วงข้อมูล', '数据期间'], 'All data': ['ข้อมูลทั้งหมด', '全部数据'],
    'Generated': ['สร้างเมื่อ', '生成于'], 'Overview': ['ภาพรวม', '概览'], 'Output (FG)': ['ยอดผลิต (FG)', '产量 (FG)'], 'Plan': ['แผน', '计划'],
    'Plan achievement': ['% ทำได้ตามแผน', '计划达成率'], 'OEE %': ['% OEE', 'OEE %'], 'OT {n} shift(s)': ['OT {n} กะ', '加班 {n} 班'],
    'NG %': ['% NG', '不良率 %'], 'NG (pcs)': ['NG (ชิ้น)', '不良 (件)'], 'Open repair tickets': ['แจ้งซ่อมค้าง', '未关闭维修单'],
    'Carried over {n}': ['ยกมา {n}', '转入 {n}'], 'Production entries': ['จำนวนรายการผลิต', '生产记录数'], 'Sorting workload (pcs)': ['งานคัดแยก (ชิ้น)', '分拣工作量 (件)'],
    'Daily Check compliance': ['Daily Check ตรวจครบ', '日常点检完成率'], 'Output vs plan (daily)': ['ยอดผลิตเทียบแผน (รายวัน)', '产量对比计划 (每日)'],
    'Actual (FG)': ['ผลิตได้ (FG)', '实际 (FG)'], 'Production trend': ['แนวโน้มการผลิต', '生产趋势'],
    'Snapshot of the Dashboard trend chart (incl. 95% projection)': ['ภาพกราฟแนวโน้มจาก Dashboard (รวมช่วงคาดการณ์ 95%)', 'Dashboard 趋势图截图 (含 95% 预测区间)'],
    'Monthly FG / NG': ['FG / NG รายเดือน', '每月 FG / NG'], 'Left axis = pieces · Right axis = NG %': ['แกนซ้าย = ชิ้น · แกนขวา = % NG', '左轴 = 件数 · 右轴 = 不良率 %'],
    'FG': ['FG', '良品 FG'], 'NG': ['NG', '不良 NG'], '% NG': ['% NG', '不良率 %'], 'pcs': ['ชิ้น', '件'], 'Month': ['เดือน', '月份'],
    'Output by machine': ['ยอดผลิตตามเครื่อง', '按设备产量'], 'Machine': ['เครื่อง', '设备'], 'Output by product': ['ยอดผลิตตามรุ่น', '按产品产量'],
    'Top {n} products by output': ['{n} รุ่นที่ผลิตมากสุด', '产量前 {n} 的产品'], 'Product': ['รุ่น', '产品'], '% Yield': ['% Yield', '良率 %'],
    'Others': ['อื่น ๆ', '其他'], 'Product mix (FG)': ['สัดส่วนรุ่น (FG)', '产品占比 (FG)'], 'Top NG causes': ['อาการ NG หลัก', '主要不良原因'],
    'Cause': ['อาการ', '不良现象'], 'Qty (pcs)': ['จำนวน (ชิ้น)', '数量 (件)'], '% of all NG': ['% ของ NG ทั้งหมด', '占全部不良 %'], 'By shift': ['ตามกะ', '按班次'],
    'Shift': ['กะ', '班次'], 'Day': ['กะเช้า', '白班'], 'Night': ['กะดึก', '夜班'], 'N/A': ['ไม่ระบุ', '未指定'], 'Maintenance': ['ซ่อมบำรุง', '维修保养'],
    'Repair tickets': ['ใบแจ้งซ่อม', '维修单'], 'Downtime (hrs)': ['Downtime (ชม.)', '停机 (小时)'], 'Still open': ['ยังไม่ปิด', '未关闭'], 'Completed': ['เสร็จแล้ว', '已完成'],
    'Tickets': ['ใบ', '张'], 'Tickets by issue type': ['ใบแจ้งซ่อมตามประเภทปัญหา', '按问题类型的维修单'], 'Open repair work': ['งานซ่อมค้าง', '未完成维修'],
    'Date': ['วันที่', '日期'], 'Description': ['รายละเอียด', '描述'], 'Status': ['สถานะ', '状态'], 'carried': ['ยกมา', '转入'],
    'open': ['เปิด', '待处理'], 'in-progress': ['กำลังซ่อม', '维修中'], 'Daily Check': ['Daily Check', '日常点检'], 'Compliance': ['ตรวจครบ', '完成率'],
    'Checked {a} / {b}': ['ตรวจแล้ว {a} / {b}', '已检查 {a} / {b}'], 'Accept': ['ผ่าน', '接受'], 'Reject': ['ไม่ผ่าน', '不接受'], 'Not checked': ['ยังไม่ตรวจ', '未检查'],
    'Not checked yet': ['รายการที่ยังไม่ตรวจ', '尚未检查的项目'], 'Form': ['ฟอร์ม', '表单'], 'Sorting': ['คัดแยก', '分拣'], 'Jobs': ['งาน', '任务数'],
    'Total sorting workload (pcs)': ['งานคัดแยกทั้งหมด (ชิ้น)', '分拣总工作量 (件)'], 'Sorted': ['คัดแล้ว', '已分拣'], 'Good %': ['% งานดี', '良品率 %'],
    'Sorting NG %': ['% NG จากการคัดแยก', '分拣不良率 %'], 'Pending / in progress': ['รอ / กำลังคัด', '待处理 / 进行中'],
    'Total sorting workload (daily)': ['งานคัดแยกรายวัน', '每日分拣工作量'], 'Good + NG + work still waiting to be sorted': ['งานดี + NG + งานที่ยังรอคัด', '良品 + 不良 + 待分拣'],
    'Good': ['งานดี', '良品'], 'Waiting': ['รอคัด', '待分拣'], 'Sorting by machine': ['คัดแยกตามเครื่อง', '按设备分拣'], 'Workload': ['ปริมาณงาน', '工作量'],
    'Thank you': ['ขอบคุณ', '谢谢'], 'All figures come from the {line} system — the same data as the Dashboard': ['ตัวเลขทั้งหมดมาจากระบบ {line} — ข้อมูลชุดเดียวกับ Dashboard', '所有数据来自 {line} 系统，与 Dashboard 数据一致'],
    'No data': ['ไม่มีข้อมูล', '无数据'],
    'Daily': ['รายวัน', '每日'], 'Weekly': ['รายสัปดาห์', '每周'], 'Monthly': ['รายเดือน', '每月'], 'Quarterly': ['รายไตรมาส', '每季度'], 'Yearly': ['รายปี', '年度'],
    'Output vs plan (weekly)': ['ยอดผลิตเทียบแผน (รายสัปดาห์)', '产量对比计划 (每周)'], 'Output vs plan (monthly)': ['ยอดผลิตเทียบแผน (รายเดือน)', '产量对比计划 (每月)'],
    'Week of {d}': ['สัปดาห์ {d}', '{d} 周'],
    'Total sorting workload (weekly)': ['งานคัดแยกรายสัปดาห์', '每周分拣工作量'], 'Total sorting workload (monthly)': ['งานคัดแยกรายเดือน', '每月分拣工作量']
  };
  // ประเภทรอบรายงาน (เลือกตอน Export) → ชื่อบนปก + การรวมกราฟยอดผลิตเทียบแผน
  const PERIOD_NAME = { day: 'Daily', week: 'Weekly', month: 'Monthly', quarter: 'Quarterly', year: 'Yearly' };
  let LANG = 'en';
  const L = (k, v) => {
    const row = LBL[k];
    let s = LANG === 'th' && row ? row[0] : LANG === 'zh' && row ? row[1] : k;
    Object.keys(v || {}).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); });
    return s;
  };
  const MON_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  const num = (v, d = 0) => { const x = Number(v); return isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '-'; };
  const pct = (v, d = 1) => (v === null || v === undefined || !isFinite(Number(v)) ? '-' : num(v, d) + '%');
  const rate = (a, b) => (b > 0 ? a * 100 / b : null);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayLbl = (d) => (LANG === 'zh' ? `${+d.slice(5, 7)}/${+d.slice(8, 10)}` : `${+d.slice(8, 10)} ${(LANG === 'th' ? MON_TH : MON)[+d.slice(5, 7) - 1]}`);
  const monLbl = (m) => (LANG === 'zh' ? `${m.slice(2, 4)}年${+m.slice(5, 7)}月` : `${(LANG === 'th' ? MON_TH : MON)[+m.slice(5, 7) - 1]} ${m.slice(2, 4)}`);
  const clip = (s, n) => { s = String(s === null || s === undefined ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

  async function loadLib() {
    if (root.PptxGenJS) return root.PptxGenJS;
    for (const src of LIB_SRC) {
      await new Promise((resolve) => {
        const s = document.createElement('script'); s.src = src; s.onload = resolve;
        s.onerror = () => { s.remove(); resolve(); };
        document.head.appendChild(s);
      });
      if (root.PptxGenJS) return root.PptxGenJS;
    }
    throw new Error('โหลดตัวสร้าง PowerPoint ไม่ได้ — ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
  }

  /** วันจันทร์ของสัปดาห์ (YYYY-MM-DD) */
  function weekStart(ds) {
    const t = new Date(ds + 'T00:00:00Z'), dow = (t.getUTCDay() + 6) % 7;
    t.setUTCDate(t.getUTCDate() - dow);
    return t.toISOString().slice(0, 10);
  }
  /** รวม trend รายวันเป็นช่วง: by = 'day' | 'week' | 'month' → [{key, actual, plan, defect}] */
  function groupTrend(trend, by) {
    const o = {};
    trend.forEach((t) => {
      const key = by === 'month' ? t.date.slice(0, 7) : by === 'week' ? weekStart(t.date) : t.date;
      const b = o[key] = o[key] || { key, actual: 0, plan: 0, defect: 0 };
      b.actual += t.actual || 0; b.plan += t.plan || 0; b.defect += t.defect || 0;
    });
    return Object.keys(o).sort().map((k) => o[k]);
  }

  /** สรุปงานคัดแยกจากรายการ getSortingJobs (ช่วงเดียวกับรายงาน) */
  function summarizeSorting(jobs, partLabel) {
    if (!jobs) return null;
    const s = { jobs: jobs.length, total: 0, good: 0, ng: 0, open: 0, byPart: {}, byDay: {}, byMachine: {} };
    jobs.forEach((j) => {
      const tot = Number(j.totalQty) || 0, good = Number(j.goodQty) || 0, ng = Number(j.defectQty) || 0;
      s.total += tot; s.good += good; s.ng += ng;
      if (j.status !== 'completed') s.open++;
      Object.keys(j.defectDetails || {}).forEach((k) => { const q = Number(j.defectDetails[k]) || 0; if (q) s.byPart[k] = (s.byPart[k] || 0) + q; });
      const d = s.byDay[j.date] = s.byDay[j.date] || { good: 0, ng: 0, wait: 0 };
      d.good += good; d.ng += ng; d.wait += Math.max(0, tot - good - ng);
      const m = s.byMachine[j.machineId] = s.byMachine[j.machineId] || { jobs: 0, total: 0, good: 0, ng: 0 };
      m.jobs++; m.total += tot; m.good += good; m.ng += ng;
    });
    s.sorted = s.good + s.ng;
    s.partText = Object.keys(s.byPart).map((k) => `${partLabel(k)} ${num(s.byPart[k])}`).join(' · ');
    return s;
  }

  /**
   * ctx = {
   *   data: ผลลัพธ์ getDashboardData, lineName, filterText, generatedAt (Date),
   *   trendImage: {data: dataURL, w, h} | null  (ภาพกราฟแนวโน้มบน Dashboard),
   *   sortingJobs: [...] | null, machineName(id), issueLabel(key), partLabel(code),
   *   periodType: 'day' | 'week' | 'month' | 'quarter' | 'year' | undefined (= ตามช่วงบน Dashboard)
   * }
   */
  function build(PptxGenJS, ctx) {
    LANG = ['th', 'zh'].includes(ctx.lang) ? ctx.lang : 'en';
    FONT = LANG === 'zh' ? 'Microsoft YaHei' : 'Tahoma';
    const tx = ctx.tr || ((x) => x); // แปลข้อมูลภาษาไทย (อาการ NG ฯลฯ) ตามภาษาที่เลือก
    const d = ctx.data, k = d.kpi, mt = d.maintenance || {}, dc = d.dailyCheck;
    const lineName = ctx.lineName || 'Production';
    const mName = ctx.machineName || ((id) => id);
    const issueLabel = (x) => tx((ctx.issueLabel || ((y) => y || '-'))(x));
    const partLabel = (x) => tx((ctx.partLabel || ((y) => y))(x));
    const period = d.range && d.range.from ? `${d.range.from} – ${d.range.to || d.range.from}` : L('All data');
    const pType = PERIOD_NAME[ctx.periodType] ? ctx.periodType : '';
    const periodLine = `${L('Data period')}: ${pType ? L(PERIOD_NAME[pType]) + ' · ' : ''}${period}${ctx.filterText ? ' · ' + ctx.filterText : ''}`;
    const gen = ctx.generatedAt || new Date();
    const genTxt = gen.toLocaleString(LANG === 'zh' ? 'zh-CN' : 'en-GB', { timeZone: 'Asia/Bangkok' });

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.title = `${lineName} ${L('Production Summary')}${ctx.periodType && PERIOD_NAME[ctx.periodType] ? ' (' + L(PERIOD_NAME[ctx.periodType]) + ')' : ''}`;
    pptx.company = lineName;
    pptx.theme = { headFontFace: FONT, bodyFontFace: FONT };
    let page = 0;

    // ---------- ส่วนประกอบ ----------
    function content(title, subtitle) {
      const s = pptx.addSlide();
      page++;
      s.background = { color: C.white };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.08, fill: { color: C.blue }, line: { color: C.blue } });
      s.addText(title, { x: MX, y: 0.25, w: W - 2 * MX, h: 0.5, fontFace: FONT, fontSize: 24, bold: true, color: C.navy, margin: 0 });
      s.addText(subtitle || periodLine, { x: MX, y: 0.75, w: W - 2 * MX, h: 0.3, fontFace: FONT, fontSize: 11, color: C.sub, margin: 0 });
      s.addText(`${lineName} · ${period}`, { x: MX, y: H - 0.38, w: 6, h: 0.25, fontFace: FONT, fontSize: 8, color: C.mute, margin: 0 });
      s.addText(String(page), { x: W - MX - 1, y: H - 0.38, w: 1, h: 0.25, fontFace: FONT, fontSize: 8, color: C.mute, align: 'right', margin: 0 });
      return s;
    }
    function dark(title, lines, center) {
      const s = pptx.addSlide();
      page++;
      s.background = { color: C.navy };
      if (!center) s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.18, h: H, fill: { color: C.blue }, line: { color: C.blue } });
      s.addText(title, { x: center ? 0.6 : 0.75, y: center ? 2.9 : 2.5, w: W - 1.5, h: 0.9, fontFace: FONT, fontSize: center ? 40 : 36, bold: true, color: C.white, align: center ? 'center' : 'left', margin: 0 });
      s.addText(lines.map((t, i) => ({ text: t, options: { breakLine: i < lines.length - 1 } })),
        { x: center ? 0.6 : 0.75, y: center ? 3.9 : 3.55, w: W - 1.5, h: 0.8, fontFace: FONT, fontSize: center ? 13 : 15, color: 'CBD5E1', align: center ? 'center' : 'left', valign: 'top', margin: 0 });
      return s;
    }
    /** การ์ดตัวเลข: cards = [{v, l, sub?, color?}] วางเป็นตาราง cols คอลัมน์ */
    function cards(s, list, o = {}) {
      const cols = o.cols || 4, x0 = o.x || MX, y0 = o.y || 1.25, cw = o.w || 2.6, ch = o.h || 1.3, gx = 0.2, gy = 0.2;
      list.forEach((c, i) => {
        const x = x0 + (i % cols) * (cw + gx), y = y0 + Math.floor(i / cols) * (ch + gy);
        s.addShape(pptx.ShapeType.roundRect, { x, y, w: cw, h: ch, rectRadius: 0.08, fill: { color: C.card }, line: { color: C.line, width: 1 } });
        const long = String(c.v).length > 11;
        s.addText(String(c.v), { x: x + 0.18, y: y + 0.14, w: cw - 0.3, h: 0.55, fontFace: FONT, fontSize: long ? 16 : 26, bold: true, color: c.color || C.ink, margin: 0, valign: 'middle', fit: 'shrink' });
        s.addText(c.l, { x: x + 0.18, y: y + 0.72, w: cw - 0.3, h: 0.25, fontFace: FONT, fontSize: 10, color: C.sub, margin: 0 });
        if (c.sub) s.addText(c.sub, { x: x + 0.18, y: y + 0.97, w: cw - 0.3, h: 0.25, fontFace: FONT, fontSize: 8, color: C.sub, margin: 0, fit: 'shrink' });
      });
    }
    /** ตาราง: head = [[text, align]], rows = [[...]] */
    function table(s, head, rows, o) {
      const hdr = head.map((h) => ({ text: h[0], options: { bold: true, color: C.white, fill: { color: C.navy }, align: h[1] || 'left' } }));
      const body = rows.map((r, ri) => r.map((v, i) => ({ text: v === null || v === undefined ? '' : String(v),
        options: { align: head[i][1] || 'left', fill: { color: ri % 2 ? C.card : C.white }, bold: !!(o.boldRow && o.boldRow(r, ri)) } })));
      s.addTable([hdr].concat(body.length ? body : [[{ text: L('No data'), options: { colspan: head.length, color: C.sub } }]]), Object.assign({
        fontFace: FONT, fontSize: 9, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, margin: 0.04, rowH: 0.26, autoPage: false
      }, o));
    }
    const axis = { catAxisLabelFontFace: FONT, valAxisLabelFontFace: FONT, catAxisLabelFontSize: 9, valAxisLabelFontSize: 9,
      catAxisLabelColor: C.sub, valAxisLabelColor: C.sub, valGridLine: { color: C.line, size: 0.5 }, catGridLine: { style: 'none' },
      valAxisLabelFormatCode: '#,##0', legendFontFace: FONT, legendFontSize: 9, legendColor: C.ink };
    const comboOpts = (o) => Object.assign({}, axis, {
      showLegend: true, legendPos: 't',
      valAxes: [{ showValAxisTitle: !!o.yTitle, valAxisTitle: o.yTitle || '', valAxisMinVal: 0, valAxisLabelFormatCode: '#,##0' },
        { showValAxisTitle: !!o.y2Title, valAxisTitle: o.y2Title || '', valAxisMinVal: 0, valAxisLabelFormatCode: o.y2Fmt || '0.0"%"', valGridLine: { style: 'none' } }],
      catAxes: [{ catAxisTitle: '' }, { catAxisHidden: true }]
    }, o.extra || {});

    // ---------- 1) ปก ----------
    dark(`${lineName} ${L('Production Summary')}${pType ? ' (' + L(PERIOD_NAME[pType]) + ')' : ''}`, [periodLine, `${L('Generated')} ${genTxt}`]);

    // ---------- 2) Overview ----------
    const sort = summarizeSorting(ctx.sortingJobs, partLabel);
    {
      const s = content(L('Overview'));
      const ach = rate(k.actual, k.plan);
      const parts = Object.keys(d.ngByPart || {}).filter((g) => d.ngByPart[g]);
      const list = [
        { v: num(k.actual), l: L('Output (FG)'), color: C.blue },
        { v: num(k.plan), l: L('Plan') },
        { v: pct(ach), l: L('Plan achievement') },
        { v: pct(k.oee), l: L('OEE %'), color: C.green, sub: k.otShifts ? L('OT {n} shift(s)', { n: k.otShifts }) : '' },
        { v: pct(k.defectRate, 2), l: L('NG %'), color: C.red, sub: parts.map((g) => `${partLabel(g)} ${num(d.ngByPart[g])}`).join(' · ') },
        { v: num(k.defect), l: L('NG (pcs)'), color: C.red },
        { v: num(mt.open || 0), l: L('Open repair tickets'), color: C.orange, sub: mt.carriedOver ? L('Carried over {n}', { n: mt.carriedOver }) : '' },
        { v: num(k.entries || 0), l: L('Production entries') }
      ];
      if (sort) list.push({ v: num(sort.total), l: L('Sorting workload (pcs)') });
      if (dc) list.push({ v: pct(dc.compliance), l: L('Daily Check compliance'), color: C.green, sub: `${dc.checked}/${dc.expected}` });
      cards(s, list, { cols: 4, w: 2.95, h: 1.3 });
    }

    // ---------- 3) Output vs plan (รายวัน / รายสัปดาห์ (ไตรมาส) / รายเดือน (รายปี)) ----------
    const trend = (d.trend || []).filter((t) => t.date);
    const bucket = pType === 'year' ? 'month' : pType === 'quarter' ? 'week' : 'day';
    const buckets = groupTrend(trend, bucket);
    if (buckets.length && pType !== 'day') {
      const s = content(L(bucket === 'month' ? 'Output vs plan (monthly)' : bucket === 'week' ? 'Output vs plan (weekly)' : 'Output vs plan (daily)'));
      const labels = buckets.map((b) => (bucket === 'month' ? monLbl(b.key) : bucket === 'week' ? L('Week of {d}', { d: dayLbl(b.key) }) : dayLbl(b.key)));
      s.addChart([
        { type: pptx.ChartType.bar, data: [{ name: L('Actual (FG)'), labels, values: buckets.map((t) => t.actual) }], options: { chartColors: [C.green], barGapWidthPct: 40 } },
        { type: pptx.ChartType.line, data: [{ name: L('Plan'), labels, values: buckets.map((t) => t.plan) }], options: { chartColors: [C.orange], lineSize: 2, lineDataSymbol: 'none' } }
      ], Object.assign({}, axis, { x: MX, y: 1.15, w: W - 2 * MX, h: 5.85, showLegend: true, legendPos: 't', valAxisMinVal: 0,
        showValue: buckets.length <= 16, dataLabelFormatCode: '#,##0', dataLabelFontSize: 8, dataLabelColor: C.ink }));
    }

    // ---------- 4) ภาพกราฟแนวโน้มจาก Dashboard ----------
    if (ctx.trendImage && ctx.trendImage.data) {
      const s = content(L('Production trend'), `${periodLine} · ${L('Snapshot of the Dashboard trend chart (incl. 95% projection)')}`);
      const bw = W - 2 * MX, bh = 5.85, r = ctx.trendImage.w / ctx.trendImage.h || 2;
      const w = Math.min(bw, bh * r), h = w / r;
      s.addImage({ data: ctx.trendImage.data, x: (W - w) / 2, y: 1.15 + (bh - h) / 2, w, h });
    }

    // ---------- 5) Monthly FG / NG (ข้ามเมื่อรอบรายงานอยู่ในเดือนเดียว: รายวัน / สัปดาห์ / เดือน) ----------
    if (trend.length && !['day', 'week', 'month'].includes(pType)) {
      const byM = {};
      trend.forEach((t) => { const m = t.date.slice(0, 7), o = byM[m] = byM[m] || { a: 0, n: 0, p: 0 }; o.a += t.actual || 0; o.n += t.defect || 0; o.p += t.plan || 0; });
      const months = Object.keys(byM).sort().slice(-12);
      const labels = months.map(monLbl);
      const s = content(L('Monthly FG / NG'), `${periodLine} · ${L('Left axis = pieces · Right axis = NG %')}`);
      s.addChart([
        { type: pptx.ChartType.bar, data: [{ name: L('FG'), labels, values: months.map((m) => byM[m].a) }, { name: L('NG'), labels, values: months.map((m) => byM[m].n) }],
          options: { chartColors: [C.green, C.red], barGrouping: 'stacked', barGapWidthPct: 60 } },
        { type: pptx.ChartType.line, data: [{ name: L('% NG'), labels, values: months.map((m) => +(rate(byM[m].n, byM[m].a + byM[m].n) || 0).toFixed(2)) }],
          options: { chartColors: [C.orange], lineSize: 2, lineDataSymbolSize: 7, secondaryValAxis: true, secondaryCatAxis: true } }
      ], comboOpts({ yTitle: L('pcs'), y2Title: L('% NG'), extra: { x: MX, y: 1.15, w: W - 2 * MX, h: 3.45 } }));
      const cw = Math.min(1.6, (W - 2 * MX - 2.2) / months.length);
      const tRows = [
        [L('FG')].concat(months.map((m) => num(byM[m].a))),
        [L('Plan')].concat(months.map((m) => num(byM[m].p))),
        [L('Plan achievement')].concat(months.map((m) => pct(rate(byM[m].a, byM[m].p)))),
        [L('NG (pcs)')].concat(months.map((m) => num(byM[m].n))),
        [L('% NG')].concat(months.map((m) => pct(rate(byM[m].n, byM[m].a + byM[m].n), 2)))
      ];
      table(s, [[L('Month')]].concat(labels.map((l) => [l, 'right'])), tRows, { x: MX, y: 4.75, w: 2.2 + cw * months.length, colW: [2.2].concat(months.map(() => cw)) });
    }

    // ---------- 6) Output by machine ----------
    const machines = d.byMachine || [];
    if (machines.length) {
      const s = content(L('Output by machine'));
      const labels = machines.map((m) => m.machineName);
      s.addChart(pptx.ChartType.bar, [
        { name: L('Actual (FG)'), labels, values: machines.map((m) => m.actual || 0) },
        { name: L('Plan'), labels, values: machines.map((m) => m.plan || 0) }
      ], Object.assign({}, axis, { x: MX, y: 1.15, w: 6.6, h: 5.85, barGrouping: 'clustered', chartColors: [C.green, C.gray], showLegend: true, legendPos: 't', valAxisMinVal: 0 }));
      const rows = machines.map((m) => [m.machineName, num(m.plan), num(m.actual), num(m.defect), pct(m.defectRate), pct(m.oee)]);
      const rh = Math.min(0.3, 5.6 / (rows.length + 1));
      table(s, [[L('Machine')], [L('Plan'), 'right'], [L('Actual (FG)'), 'right'], [L('NG (pcs)'), 'right'], [L('NG %'), 'right'], [L('OEE %'), 'right']], rows.slice(0, 20),
        { x: 7.25, y: 1.2, w: W - 7.25 - MX, colW: [1.35, 1.0, 1.05, 0.85, 0.6, 0.78], rowH: rh, fontSize: rows.length > 14 ? 8 : 9 });
    }

    // ---------- 7) Output by product ----------
    const products = (d.byProduct || []).slice().sort((a, b) => b.actual - a.actual);
    if (products.length) {
      const top = products.slice(0, 15);
      const s = content(L('Output by product'), `${L('Top {n} products by output', { n: top.length })} · ${periodLine}`);
      table(s, [[L('Product')], [L('Plan'), 'right'], [L('Actual (FG)'), 'right'], [L('NG (pcs)'), 'right'], [L('% Yield'), 'right'], [L('NG %'), 'right']],
        top.map((p) => [p.productCode, num(p.plan), num(p.actual), num(p.defect), pct(p.yield), pct(p.defectRate)]),
        { x: MX, y: 1.2, w: 7.6, colW: [2.4, 1.1, 1.2, 1.0, 0.9, 1.0], rowH: Math.min(0.3, 5.6 / (top.length + 1)) });
      const pie = top.slice(0, 7), rest = products.slice(7).reduce((a, p) => a + (p.actual || 0), 0);
      const lbl = pie.map((p) => p.productCode).concat(rest ? [L('Others')] : []);
      s.addChart(pptx.ChartType.doughnut, [{ name: L('FG'), labels: lbl, values: pie.map((p) => p.actual || 0).concat(rest ? [rest] : []) }],
        { x: 8.3, y: 1.15, w: W - 8.3 - MX, h: 5.6, holeSize: 55, chartColors: SERIES, showLegend: true, legendPos: 'b', legendFontFace: FONT, legendFontSize: 9,
          showPercent: true, showValue: false, dataLabelColor: C.white, dataLabelFontSize: 9, showTitle: true, title: L('Product mix (FG)'), titleFontFace: FONT, titleFontSize: 11, titleColor: C.ink });
    }

    // ---------- 8) Top NG causes + by shift ----------
    const reasons = Object.keys(d.ngByReason || {}).filter((r) => d.ngByReason[r] > 0).sort((a, b) => d.ngByReason[b] - d.ngByReason[a]);
    const shifts = Object.keys(d.byShift || {}).sort();
    if (reasons.length || shifts.length) {
      const s = content(L('Top NG causes'));
      const ngTotal = reasons.reduce((a, r) => a + d.ngByReason[r], 0);
      const top = reasons.slice(0, 10);
      if (top.length) {
        const rev = top.slice().reverse(); // บาร์แนวนอน: อันดับ 1 อยู่บน
        s.addChart(pptx.ChartType.bar, [{ name: L('NG (pcs)'), labels: rev.map((r) => clip(tx(r), 28)), values: rev.map((r) => d.ngByReason[r]) }],
          Object.assign({}, axis, { x: MX, y: 1.15, w: 6.9, h: 5.85, barDir: 'bar', chartColors: [C.red], showLegend: false, valAxisMinVal: 0,
            showValue: true, dataLabelFormatCode: '#,##0', dataLabelFontSize: 8, dataLabelColor: C.ink, dataLabelPosition: 'outEnd', barGapWidthPct: 50 }));
      }
      const px = 7.6, tw = W - px - MX;
      table(s, [[L('Cause')], [L('Qty (pcs)'), 'right'], [L('% of all NG'), 'right']],
        top.map((r) => [clip(tx(r), 40), num(d.ngByReason[r]), pct(rate(d.ngByReason[r], ngTotal))]),
        { x: px, y: 1.2, w: tw, colW: [tw - 2.1, 1.0, 1.1] });
      if (shifts.length) {
        const sy = 1.2 + 0.26 * (Math.max(top.length, 1) + 1) + 0.35;
        s.addText(L('By shift'), { x: px, y: sy, w: tw, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
        table(s, [[L('Shift')], [L('Actual (FG)'), 'right'], [L('NG (pcs)'), 'right'], [L('NG %'), 'right']],
          shifts.map((x) => { const b = d.byShift[x]; return [x === '-' ? L('N/A') : x === 'Day' || x === 'Night' ? L(x) : L('Shift') + ' ' + x, num(b.actual), num(b.defect), pct(rate(b.defect, b.actual + b.defect), 2)]; }),
          { x: px, y: sy + 0.32, w: tw, colW: [tw - 3.0, 1.1, 1.0, 0.9] });
      }
    }

    // ---------- 9) Maintenance ----------
    {
      const s = content(L('Maintenance'));
      cards(s, [
        { v: num(mt.total || 0), l: L('Repair tickets') },
        { v: num((mt.downtime || 0) / 60, 1), l: L('Downtime (hrs)') },
        { v: num(mt.open || 0), l: L('Still open'), color: C.orange, sub: mt.carriedOver ? L('Carried over {n}', { n: mt.carriedOver }) : '' },
        { v: num(mt.resolved || 0), l: L('Completed'), color: C.green }
      ], { cols: 4, w: 2.95, h: 1.2 });
      const types = Object.keys(mt.byType || {}).sort((a, b) => mt.byType[b].tickets - mt.byType[a].tickets).slice(0, 8);
      if (types.length) {
        const rev = types.slice().reverse();
        s.addChart(pptx.ChartType.bar, [{ name: L('Tickets'), labels: rev.map((t) => clip(issueLabel(t), 24)), values: rev.map((t) => mt.byType[t].tickets) }],
          Object.assign({}, axis, { x: MX, y: 2.65, w: 5.6, h: 4.35, barDir: 'bar', chartColors: [C.orange], showLegend: false, valAxisMinVal: 0,
            showValue: true, dataLabelFontSize: 8, dataLabelColor: C.ink, dataLabelPosition: 'outEnd', showTitle: true, title: L('Tickets by issue type'),
            titleFontFace: FONT, titleFontSize: 11, titleColor: C.ink }));
      }
      const px = types.length ? 6.3 : MX, tw = W - px - MX;
      s.addText(L('Open repair work'), { x: px, y: 2.65, w: tw, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
      const open = (mt.unclosedList || []).slice(0, 12);
      table(s, [[L('Date')], [L('Machine')], [L('Description')], [L('Status')]],
        open.map((t) => [t.date || '', mName(t.machineId), clip([issueLabel(t.issueType), tx(t.description || '')].filter(Boolean).join(' · '), 70), L(t.status) + (t.carried ? ` (${L('carried')})` : '')]),
        { x: px, y: 2.97, w: tw, colW: [1.05, 1.1, tw - 3.45, 1.3], fontSize: 8, rowH: 0.27 });
    }

    // ---------- 10) Daily Check ----------
    if (dc) {
      const s = content(L('Daily Check'));
      cards(s, [
        { v: pct(dc.compliance), l: L('Compliance'), color: C.green, sub: L('Checked {a} / {b}', { a: dc.checked, b: dc.expected }) },
        { v: num(dc.accept), l: L('Accept'), color: C.green },
        { v: num(dc.reject), l: L('Reject'), color: C.red },
        { v: num((dc.missing || []).length), l: L('Not checked'), color: C.orange }
      ], { cols: 4, w: 2.95, h: 1.2 });
      const miss = (dc.missing || []).slice(0, 14);
      if (miss.length) {
        s.addText(L('Not checked yet'), { x: MX, y: 2.65, w: 6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
        table(s, [[L('Machine')], [L('Shift')], [L('Form')]], miss.map((m) => [mName(m.machineId), L(m.shiftDN === 'Night' ? 'Night' : 'Day'), tx(m.formTab || '')]),
          { x: MX, y: 2.97, w: 7.5, colW: [2.5, 1.5, 3.5] });
      }
    }

    // ---------- 11–13) Sorting ----------
    if (sort && sort.jobs) {
      const s = content(L('Sorting'));
      cards(s, [
        { v: num(sort.jobs), l: L('Jobs') },
        { v: num(sort.total), l: L('Total sorting workload (pcs)'), color: C.blue },
        { v: num(sort.sorted), l: L('Sorted') },
        { v: pct(rate(sort.good, sort.sorted)), l: L('Good %'), color: C.green },
        { v: pct(rate(sort.ng, sort.sorted)), l: L('Sorting NG %'), color: C.red, sub: sort.partText },
        { v: num(sort.ng), l: L('NG (pcs)'), color: C.red },
        { v: num(sort.open), l: L('Pending / in progress'), color: C.orange }
      ], { cols: 4, w: 2.95, h: 1.3 });

      const byB = {};
      Object.keys(sort.byDay).filter(Boolean).forEach((x) => {
        const key = bucket === 'month' ? x.slice(0, 7) : bucket === 'week' ? weekStart(x) : x;
        const b = byB[key] = byB[key] || { good: 0, ng: 0, wait: 0 };
        b.good += sort.byDay[x].good; b.ng += sort.byDay[x].ng; b.wait += sort.byDay[x].wait;
      });
      const days = Object.keys(byB).sort();
      if (days.length) {
        const s2 = content(L(bucket === 'month' ? 'Total sorting workload (monthly)' : bucket === 'week' ? 'Total sorting workload (weekly)' : 'Total sorting workload (daily)'),
          `${periodLine} · ${L('Good + NG + work still waiting to be sorted')}`);
        const labels = days.map((x) => (bucket === 'month' ? monLbl(x) : bucket === 'week' ? L('Week of {d}', { d: dayLbl(x) }) : dayLbl(x)));
        s2.addChart(pptx.ChartType.bar, [
          { name: L('Good'), labels, values: days.map((x) => byB[x].good) },
          { name: L('NG'), labels, values: days.map((x) => byB[x].ng) },
          { name: L('Waiting'), labels, values: days.map((x) => byB[x].wait) }
        ], Object.assign({}, axis, { x: MX, y: 1.15, w: W - 2 * MX, h: 5.85, barGrouping: 'stacked', chartColors: [C.green, C.red, C.gray],
          showLegend: true, legendPos: 't', valAxisMinVal: 0, barGapWidthPct: 40 }));
      }
      const ms = Object.keys(sort.byMachine).sort();
      if (ms.length) {
        const s3 = content(L('Sorting by machine'));
        table(s3, [[L('Machine')], [L('Jobs'), 'right'], [L('Workload'), 'right'], [L('Sorted'), 'right'], [L('NG (pcs)'), 'right'], [L('Good %'), 'right']],
          ms.slice(0, 20).map((id) => { const m = sort.byMachine[id], so = m.good + m.ng; return [mName(id), num(m.jobs), num(m.total), num(so), num(m.ng), pct(rate(m.good, so))]; }),
          { x: MX, y: 1.2, w: W - 2 * MX, rowH: Math.min(0.3, 5.6 / (ms.length + 1)) });
      }
    }

    // ---------- ปิด ----------
    dark(L('Thank you'), [L('All figures come from the {line} system — the same data as the Dashboard', { line: lineName })], true);
    return pptx;
  }

  /**
   * ช่วงวันที่ของรอบรายงานที่มีวันอ้างอิง ref (YYYY-MM-DD): type = day | week | month | quarter | year
   * สัปดาห์เริ่มวันจันทร์ · ตัดปลายไม่เกิน maxDate (วันทำงานปัจจุบัน) ถ้าส่งมา
   */
  function periodRange(type, ref, maxDate) {
    const y = +ref.slice(0, 4), m = +ref.slice(5, 7);
    const iso = (yy, mm, dd) => new Date(Date.UTC(yy, mm - 1, dd)).toISOString().slice(0, 10);
    let from = ref, to = ref;
    if (type === 'week') { from = weekStart(ref); const t = new Date(from + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + 6); to = t.toISOString().slice(0, 10); }
    else if (type === 'month') { from = iso(y, m, 1); to = iso(y, m + 1, 0); }
    else if (type === 'quarter') { const q = Math.floor((m - 1) / 3) * 3 + 1; from = iso(y, q, 1); to = iso(y, q + 3, 0); }
    else if (type === 'year') { from = iso(y, 1, 1); to = iso(y, 12, 31); }
    if (maxDate && to > maxDate) to = maxDate < from ? from : maxDate;
    return { from, to };
  }

  async function download(ctx) {
    const Lib = await loadLib();
    const pptx = build(Lib, ctx);
    await pptx.writeFile({ fileName: ctx.fileName || 'production-summary.pptx' });
  }

  const api = { build, download, summarizeSorting, groupTrend, periodRange };
  root.PptExport = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
