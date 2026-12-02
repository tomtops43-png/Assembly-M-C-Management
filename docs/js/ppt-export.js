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
  const FONT = 'Tahoma'; // รองรับภาษาไทยบน Windows/Mac
  const W = 13.333, H = 7.5, MX = 0.45;
  const SERIES = ['1A73E8', '1E8E3E', 'D93025', 'E37400', '7B3FC4', '16A3B8', 'E8750F', '64748B'];

  const num = (v, d = 0) => { const x = Number(v); return isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '-'; };
  const pct = (v, d = 1) => (v === null || v === undefined || !isFinite(Number(v)) ? '-' : num(v, d) + '%');
  const rate = (a, b) => (b > 0 ? a * 100 / b : null);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayLbl = (d) => `${+d.slice(8, 10)} ${MON[+d.slice(5, 7) - 1]}`;
  const monLbl = (m) => `${MON[+m.slice(5, 7) - 1]} ${m.slice(2, 4)}`;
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
   *   sortingJobs: [...] | null, machineName(id), issueLabel(key), partLabel(code)
   * }
   */
  function build(PptxGenJS, ctx) {
    const d = ctx.data, k = d.kpi, mt = d.maintenance || {}, dc = d.dailyCheck;
    const lineName = ctx.lineName || 'Production';
    const mName = ctx.machineName || ((id) => id);
    const issueLabel = ctx.issueLabel || ((x) => x || '-');
    const partLabel = ctx.partLabel || ((x) => x);
    const period = d.range && d.range.from ? `${d.range.from} – ${d.range.to || d.range.from}` : 'All data';
    const periodLine = `Data period: ${period}${ctx.filterText ? ' · ' + ctx.filterText : ''}`;
    const gen = ctx.generatedAt || new Date();
    const genTxt = gen.toLocaleString('en-GB', { timeZone: 'Asia/Bangkok' });

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.title = `${lineName} Production Summary`;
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
      s.addTable([hdr].concat(body.length ? body : [[{ text: 'No data', options: { colspan: head.length, color: C.sub } }]]), Object.assign({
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
    dark(`${lineName} Production Summary`, [periodLine, `Generated ${genTxt}`]);

    // ---------- 2) Overview ----------
    const sort = summarizeSorting(ctx.sortingJobs, partLabel);
    {
      const s = content('Overview');
      const ach = rate(k.actual, k.plan);
      const parts = Object.keys(d.ngByPart || {}).filter((g) => d.ngByPart[g]);
      const list = [
        { v: num(k.actual), l: 'Output (FG)', color: C.blue },
        { v: num(k.plan), l: 'Plan' },
        { v: pct(ach), l: 'Plan achievement' },
        { v: pct(k.oee), l: 'OEE %', color: C.green, sub: k.otShifts ? `OT ${k.otShifts} shift(s)` : '' },
        { v: pct(k.defectRate, 2), l: 'NG %', color: C.red, sub: parts.map((g) => `${partLabel(g)} ${num(d.ngByPart[g])}`).join(' · ') },
        { v: num(k.defect), l: 'NG (pcs)', color: C.red },
        { v: num(mt.open || 0), l: 'Open repair tickets', color: C.orange, sub: mt.carriedOver ? `Carried over ${mt.carriedOver}` : '' },
        { v: num(k.entries || 0), l: 'Production entries' }
      ];
      if (sort) list.push({ v: num(sort.total), l: 'Sorting workload (pcs)' });
      if (dc) list.push({ v: pct(dc.compliance), l: 'Daily Check compliance', color: C.green, sub: `${dc.checked}/${dc.expected}` });
      cards(s, list, { cols: 4, w: 2.95, h: 1.3 });
    }

    // ---------- 3) Output vs plan (daily) ----------
    const trend = (d.trend || []).filter((t) => t.date);
    if (trend.length) {
      const s = content('Output vs plan (daily)');
      const labels = trend.map((t) => dayLbl(t.date));
      s.addChart([
        { type: pptx.ChartType.bar, data: [{ name: 'Actual (FG)', labels, values: trend.map((t) => t.actual || 0) }], options: { chartColors: [C.green], barGapWidthPct: 40 } },
        { type: pptx.ChartType.line, data: [{ name: 'Plan', labels, values: trend.map((t) => t.plan || 0) }], options: { chartColors: [C.orange], lineSize: 2, lineDataSymbol: 'none' } }
      ], Object.assign({}, axis, { x: MX, y: 1.15, w: W - 2 * MX, h: 5.85, showLegend: true, legendPos: 't', valAxisMinVal: 0,
        showValue: trend.length <= 16, dataLabelFormatCode: '#,##0', dataLabelFontSize: 8, dataLabelColor: C.ink }));
    }

    // ---------- 4) ภาพกราฟแนวโน้มจาก Dashboard ----------
    if (ctx.trendImage && ctx.trendImage.data) {
      const s = content('Production trend', `${periodLine} · Snapshot of the Dashboard trend chart (incl. 95% projection)`);
      const bw = W - 2 * MX, bh = 5.85, r = ctx.trendImage.w / ctx.trendImage.h || 2;
      const w = Math.min(bw, bh * r), h = w / r;
      s.addImage({ data: ctx.trendImage.data, x: (W - w) / 2, y: 1.15 + (bh - h) / 2, w, h });
    }

    // ---------- 5) Monthly FG / NG ----------
    if (trend.length) {
      const byM = {};
      trend.forEach((t) => { const m = t.date.slice(0, 7), o = byM[m] = byM[m] || { a: 0, n: 0, p: 0 }; o.a += t.actual || 0; o.n += t.defect || 0; o.p += t.plan || 0; });
      const months = Object.keys(byM).sort().slice(-12);
      const labels = months.map(monLbl);
      const s = content('Monthly FG / NG', `${periodLine} · Left axis = pieces · Right axis = NG %`);
      s.addChart([
        { type: pptx.ChartType.bar, data: [{ name: 'FG', labels, values: months.map((m) => byM[m].a) }, { name: 'NG', labels, values: months.map((m) => byM[m].n) }],
          options: { chartColors: [C.green, C.red], barGrouping: 'stacked', barGapWidthPct: 60 } },
        { type: pptx.ChartType.line, data: [{ name: '% NG', labels, values: months.map((m) => +(rate(byM[m].n, byM[m].a + byM[m].n) || 0).toFixed(2)) }],
          options: { chartColors: [C.orange], lineSize: 2, lineDataSymbolSize: 7, secondaryValAxis: true, secondaryCatAxis: true } }
      ], comboOpts({ yTitle: 'pcs', y2Title: '% NG', extra: { x: MX, y: 1.15, w: W - 2 * MX, h: 3.45 } }));
      const cw = Math.min(1.6, (W - 2 * MX - 2.2) / months.length);
      const tRows = [
        ['FG'].concat(months.map((m) => num(byM[m].a))),
        ['Plan'].concat(months.map((m) => num(byM[m].p))),
        ['Plan achievement'].concat(months.map((m) => pct(rate(byM[m].a, byM[m].p)))),
        ['NG (pcs)'].concat(months.map((m) => num(byM[m].n))),
        ['% NG'].concat(months.map((m) => pct(rate(byM[m].n, byM[m].a + byM[m].n), 2)))
      ];
      table(s, [['Month']].concat(labels.map((l) => [l, 'right'])), tRows, { x: MX, y: 4.75, w: 2.2 + cw * months.length, colW: [2.2].concat(months.map(() => cw)) });
    }

    // ---------- 6) Output by machine ----------
    const machines = d.byMachine || [];
    if (machines.length) {
      const s = content('Output by machine');
      const labels = machines.map((m) => m.machineName);
      s.addChart(pptx.ChartType.bar, [
        { name: 'Actual (FG)', labels, values: machines.map((m) => m.actual || 0) },
        { name: 'Plan', labels, values: machines.map((m) => m.plan || 0) }
      ], Object.assign({}, axis, { x: MX, y: 1.15, w: 6.6, h: 5.85, barGrouping: 'clustered', chartColors: [C.green, C.gray], showLegend: true, legendPos: 't', valAxisMinVal: 0 }));
      const rows = machines.map((m) => [m.machineName, num(m.plan), num(m.actual), num(m.defect), pct(m.defectRate), pct(m.oee)]);
      const rh = Math.min(0.3, 5.6 / (rows.length + 1));
      table(s, [['Machine'], ['Plan', 'right'], ['Actual (FG)', 'right'], ['NG (pcs)', 'right'], ['NG %', 'right'], ['OEE %', 'right']], rows.slice(0, 20),
        { x: 7.25, y: 1.2, w: W - 7.25 - MX, colW: [1.35, 1.0, 1.05, 0.85, 0.6, 0.78], rowH: rh, fontSize: rows.length > 14 ? 8 : 9 });
    }

    // ---------- 7) Output by product ----------
    const products = (d.byProduct || []).slice().sort((a, b) => b.actual - a.actual);
    if (products.length) {
      const top = products.slice(0, 15);
      const s = content('Output by product', `Top ${top.length} products by output · ${periodLine}`);
      table(s, [['Product'], ['Plan', 'right'], ['Actual (FG)', 'right'], ['NG (pcs)', 'right'], ['% Yield', 'right'], ['NG %', 'right']],
        top.map((p) => [p.productCode, num(p.plan), num(p.actual), num(p.defect), pct(p.yield), pct(p.defectRate)]),
        { x: MX, y: 1.2, w: 7.6, colW: [2.4, 1.1, 1.2, 1.0, 0.9, 1.0], rowH: Math.min(0.3, 5.6 / (top.length + 1)) });
      const pie = top.slice(0, 7), rest = products.slice(7).reduce((a, p) => a + (p.actual || 0), 0);
      const lbl = pie.map((p) => p.productCode).concat(rest ? ['Others'] : []);
      s.addChart(pptx.ChartType.doughnut, [{ name: 'FG', labels: lbl, values: pie.map((p) => p.actual || 0).concat(rest ? [rest] : []) }],
        { x: 8.3, y: 1.15, w: W - 8.3 - MX, h: 5.6, holeSize: 55, chartColors: SERIES, showLegend: true, legendPos: 'b', legendFontFace: FONT, legendFontSize: 9,
          showPercent: true, showValue: false, dataLabelColor: C.white, dataLabelFontSize: 9, showTitle: true, title: 'Product mix (FG)', titleFontFace: FONT, titleFontSize: 11, titleColor: C.ink });
    }

    // ---------- 8) Top NG causes + by shift ----------
    const reasons = Object.keys(d.ngByReason || {}).filter((r) => d.ngByReason[r] > 0).sort((a, b) => d.ngByReason[b] - d.ngByReason[a]);
    const shifts = Object.keys(d.byShift || {}).sort();
    if (reasons.length || shifts.length) {
      const s = content('Top NG causes');
      const ngTotal = reasons.reduce((a, r) => a + d.ngByReason[r], 0);
      const top = reasons.slice(0, 10);
      if (top.length) {
        const rev = top.slice().reverse(); // บาร์แนวนอน: อันดับ 1 อยู่บน
        s.addChart(pptx.ChartType.bar, [{ name: 'NG (pcs)', labels: rev.map((r) => clip(r, 28)), values: rev.map((r) => d.ngByReason[r]) }],
          Object.assign({}, axis, { x: MX, y: 1.15, w: 6.9, h: 5.85, barDir: 'bar', chartColors: [C.red], showLegend: false, valAxisMinVal: 0,
            showValue: true, dataLabelFormatCode: '#,##0', dataLabelFontSize: 8, dataLabelColor: C.ink, dataLabelPosition: 'outEnd', barGapWidthPct: 50 }));
      }
      const tx = 7.6, tw = W - tx - MX;
      table(s, [['Cause'], ['Qty (pcs)', 'right'], ['% of all NG', 'right']],
        top.map((r) => [clip(r, 40), num(d.ngByReason[r]), pct(rate(d.ngByReason[r], ngTotal))]),
        { x: tx, y: 1.2, w: tw, colW: [tw - 2.1, 1.0, 1.1] });
      if (shifts.length) {
        const sy = 1.2 + 0.26 * (Math.max(top.length, 1) + 1) + 0.35;
        s.addText('By shift', { x: tx, y: sy, w: tw, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
        table(s, [['Shift'], ['Actual (FG)', 'right'], ['NG (pcs)', 'right'], ['NG %', 'right']],
          shifts.map((x) => { const b = d.byShift[x]; return [x === '-' ? 'N/A' : 'Shift ' + x, num(b.actual), num(b.defect), pct(rate(b.defect, b.actual + b.defect), 2)]; }),
          { x: tx, y: sy + 0.32, w: tw, colW: [tw - 3.0, 1.1, 1.0, 0.9] });
      }
    }

    // ---------- 9) Maintenance ----------
    {
      const s = content('Maintenance');
      cards(s, [
        { v: num(mt.total || 0), l: 'Repair tickets' },
        { v: num((mt.downtime || 0) / 60, 1), l: 'Downtime (hrs)' },
        { v: num(mt.open || 0), l: 'Still open', color: C.orange, sub: mt.carriedOver ? `Carried over ${mt.carriedOver}` : '' },
        { v: num(mt.resolved || 0), l: 'Completed', color: C.green }
      ], { cols: 4, w: 2.95, h: 1.2 });
      const types = Object.keys(mt.byType || {}).sort((a, b) => mt.byType[b].tickets - mt.byType[a].tickets).slice(0, 8);
      if (types.length) {
        const rev = types.slice().reverse();
        s.addChart(pptx.ChartType.bar, [{ name: 'Tickets', labels: rev.map((t) => clip(issueLabel(t), 24)), values: rev.map((t) => mt.byType[t].tickets) }],
          Object.assign({}, axis, { x: MX, y: 2.65, w: 5.6, h: 4.35, barDir: 'bar', chartColors: [C.orange], showLegend: false, valAxisMinVal: 0,
            showValue: true, dataLabelFontSize: 8, dataLabelColor: C.ink, dataLabelPosition: 'outEnd', showTitle: true, title: 'Tickets by issue type',
            titleFontFace: FONT, titleFontSize: 11, titleColor: C.ink }));
      }
      const tx = types.length ? 6.3 : MX, tw = W - tx - MX;
      s.addText('Open repair work', { x: tx, y: 2.65, w: tw, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
      const open = (mt.unclosedList || []).slice(0, 12);
      table(s, [['Date'], ['Machine'], ['Description'], ['Status']],
        open.map((t) => [t.date || '', mName(t.machineId), clip([issueLabel(t.issueType), t.description].filter(Boolean).join(' · '), 70), t.status + (t.carried ? ' (carried)' : '')]),
        { x: tx, y: 2.97, w: tw, colW: [1.05, 1.1, tw - 3.45, 1.3], fontSize: 8, rowH: 0.27 });
    }

    // ---------- 10) Daily Check ----------
    if (dc) {
      const s = content('Daily Check');
      cards(s, [
        { v: pct(dc.compliance), l: 'Compliance', color: C.green, sub: `Checked ${dc.checked} / ${dc.expected}` },
        { v: num(dc.accept), l: 'Accept', color: C.green },
        { v: num(dc.reject), l: 'Reject', color: C.red },
        { v: num((dc.missing || []).length), l: 'Not checked', color: C.orange }
      ], { cols: 4, w: 2.95, h: 1.2 });
      const miss = (dc.missing || []).slice(0, 14);
      if (miss.length) {
        s.addText('Not checked yet', { x: MX, y: 2.65, w: 6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ink, margin: 0 });
        table(s, [['Machine'], ['Shift'], ['Form']], miss.map((m) => [mName(m.machineId), m.shiftDN === 'Night' ? 'Night' : 'Day', m.formTab || '']),
          { x: MX, y: 2.97, w: 7.5, colW: [2.5, 1.5, 3.5] });
      }
    }

    // ---------- 11–13) Sorting ----------
    if (sort && sort.jobs) {
      const s = content('Sorting');
      cards(s, [
        { v: num(sort.jobs), l: 'Jobs' },
        { v: num(sort.total), l: 'Total sorting workload (pcs)', color: C.blue },
        { v: num(sort.sorted), l: 'Sorted' },
        { v: pct(rate(sort.good, sort.sorted)), l: 'Good %', color: C.green },
        { v: pct(rate(sort.ng, sort.sorted)), l: 'Sorting NG %', color: C.red, sub: sort.partText },
        { v: num(sort.ng), l: 'NG (pcs)', color: C.red },
        { v: num(sort.open), l: 'Pending / in progress', color: C.orange }
      ], { cols: 4, w: 2.95, h: 1.3 });

      const days = Object.keys(sort.byDay).filter(Boolean).sort();
      if (days.length) {
        const s2 = content('Total sorting workload (daily)', `${periodLine} · Good + NG + work still waiting to be sorted`);
        const labels = days.map(dayLbl);
        s2.addChart(pptx.ChartType.bar, [
          { name: 'Good', labels, values: days.map((x) => sort.byDay[x].good) },
          { name: 'NG', labels, values: days.map((x) => sort.byDay[x].ng) },
          { name: 'Waiting', labels, values: days.map((x) => sort.byDay[x].wait) }
        ], Object.assign({}, axis, { x: MX, y: 1.15, w: W - 2 * MX, h: 5.85, barGrouping: 'stacked', chartColors: [C.green, C.red, C.gray],
          showLegend: true, legendPos: 't', valAxisMinVal: 0, barGapWidthPct: 40 }));
      }
      const ms = Object.keys(sort.byMachine).sort();
      if (ms.length) {
        const s3 = content('Sorting by machine');
        table(s3, [['Machine'], ['Jobs', 'right'], ['Workload', 'right'], ['Sorted', 'right'], ['NG (pcs)', 'right'], ['Good %', 'right']],
          ms.slice(0, 20).map((id) => { const m = sort.byMachine[id], so = m.good + m.ng; return [mName(id), num(m.jobs), num(m.total), num(so), num(m.ng), pct(rate(m.good, so))]; }),
          { x: MX, y: 1.2, w: W - 2 * MX, rowH: Math.min(0.3, 5.6 / (ms.length + 1)) });
      }
    }

    // ---------- ปิด ----------
    dark('Thank you', [`All figures come from the ${lineName} system — the same data as the Dashboard`], true);
    return pptx;
  }

  async function download(ctx) {
    const Lib = await loadLib();
    const pptx = build(Lib, ctx);
    await pptx.writeFile({ fileName: ctx.fileName || 'production-summary.pptx' });
  }

  const api = { build, download, summarizeSorting };
  root.PptExport = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
