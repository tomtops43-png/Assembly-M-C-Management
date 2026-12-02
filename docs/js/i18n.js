/**
 * i18n.js — เลือกภาษาหน้าเว็บ: ไทย (ต้นฉบับ) / English / 中文
 *
 * หลักการ: หน้าเว็บเขียนเป็นภาษาไทยตามเดิม — สคริปต์นี้แปล "ข้อความไทย" ที่แสดงบนจอเป็นภาษาที่เลือกตอนแสดงผล
 *  - คำแปลอยู่ใน i18n-dict.js (ไทย → EN / 中文) จับคู่ทีละช่วงข้อความไทย (ข้อความยาวก่อน แล้วค่อยทีละคำที่คั่นด้วยช่องว่าง)
 *  - แปล text node + placeholder/title ทุกครั้งที่ DOM เปลี่ยน (MutationObserver) — ไม่แตะค่าที่ผู้ใช้พิมพ์ / value ของ option
 *  - กราฟ (Chart.js): แปลชื่อแกน/ชุดข้อมูลตอนวาด (ค่าเดิมเก็บใน ds._thLabel / chart.$thLabels)
 *  - อาการ NG ที่ผู้ใช้เพิ่มเอง: คำแปลมาจากชีต NgReasons (NameEN / NameZH) — ตั้งได้ที่ Dashboard → NG Pareto → แปลอาการ
 *  - ข้อความที่ไม่มีคำแปลจะแสดงเป็นภาษาไทยเดิม
 * ไม่ต้องการให้แปลส่วนใด: ใส่ attribute data-no-i18n ที่ element นั้น
 */
(function () {
  const LANGS = {
    th: { label: 'ไทย', short: 'TH', locale: 'th-TH', html: 'th' },
    en: { label: 'English', short: 'EN', locale: 'en-GB', html: 'en' },
    zh: { label: '中文', short: '中文', locale: 'zh-CN', html: 'zh-CN' }
  };
  const KEY = ((window.APP_CONFIG && APP_CONFIG.STORAGE_PREFIX) || 'amc_') + 'lang';
  let lang = 'th';
  try { const v = localStorage.getItem(KEY); if (LANGS[v]) lang = v; } catch (e) { /* ใช้ค่าเริ่มต้น */ }

  // ---------- พจนานุกรม ----------
  const maps = { en: new Map(), zh: new Map() };
  String(window.I18N_DICT || '').split('\n').forEach((line) => {
    const p = line.split('\t');
    if (p.length < 3 || !p[0].trim()) return;
    const th = p[0].trim();
    if (p[1].trim()) maps.en.set(th, p[1].trim());
    if (p[2].trim()) maps.zh.set(th, p[2].trim());
  });
  /** เพิ่มคำแปลเพิ่มเติม (เช่น อาการ NG จากชีต): { 'ไทย': { en, zh } } */
  function addTerms(terms) {
    let changed = false;
    Object.keys(terms || {}).forEach((th) => {
      const t = terms[th] || {}, k = String(th).trim();
      if (!k) return;
      ['en', 'zh'].forEach((l) => { const v = String(t[l] || '').trim(); if (v && maps[l].get(k) !== v) { maps[l].set(k, v); changed = true; } });
    });
    return changed;
  }

  const HAS_TH = /[฀-๿]/;
  const RUN = /[฀-๿]+(?:[  ]+[฀-๿]+)*/g;
  const WORDY = /[A-Za-z0-9)\]%]/;
  function trRun(run, m) {
    const whole = m.get(run);
    if (whole) return whole;
    // ไม่มีทั้งวลี → ลองทีละส่วนที่คั่นด้วยช่องว่าง (ส่วนที่ไม่มีคำแปลคงเป็นไทย)
    let any = false;
    const out = run.split(/([  ]+)/).map((s) => { if (!s.trim()) return s; const t = m.get(s); if (t) { any = true; return t; } return s; });
    return any ? out.join('') : run;
  }
  /** แปลข้อความ (ภาษาปัจจุบัน หรือ toLang) — ไม่มีอักษรไทย/ภาษาไทย คืนค่าเดิม */
  function tr(str, toLang) {
    const l = toLang || lang;
    if (l === 'th' || typeof str !== 'string' || !HAS_TH.test(str)) return str;
    const m = maps[l];
    return str.replace(RUN, (run, off, whole) => {
      let t = trRun(run, m);
      if (t === run) return run;
      if (l === 'en') {
        const prev = whole[off - 1], next = whole[off + run.length];
        if (prev && WORDY.test(prev)) t = ' ' + t;
        if (next && /[A-Za-z0-9(\[]/.test(next)) t += ' ';
      }
      return t;
    });
  }

  // ---------- DOM ----------
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1 };
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-title'];
  const skipEl = (el) => !el || SKIP_TAGS[el.tagName] || el.isContentEditable || (el.closest && el.closest('[data-no-i18n]'));

  function trText(node) {
    const cur = node.nodeValue;
    if (node.__trOut === cur) return; // ค่าที่เราแปลไว้แล้ว
    if (!HAS_TH.test(cur)) { node.__thSrc = undefined; return; }
    const p = node.parentElement;
    if (skipEl(p)) return;
    // <option>ไทย</option> ที่ไม่มี value → ล็อก value เป็นข้อความไทยเดิม (โค้ดใช้ค่าไทยในการบันทึก)
    if (p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', p.textContent);
    node.__thSrc = cur;
    const out = tr(cur);
    node.__trOut = out;
    if (out !== cur) node.nodeValue = out;
  }
  function trAttrs(el) {
    if (skipEl(el)) return;
    const src = el.__thAttr || (el.__thAttr = {});
    ATTRS.forEach((a) => {
      const v = el.getAttribute(a);
      if (v === null || v === (src[a] && src[a].out)) return;
      if (!HAS_TH.test(v)) return;
      const out = tr(v);
      src[a] = { th: v, out };
      if (out !== v) el.setAttribute(a, out);
    });
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && HAS_TH.test(el.value)) el.value = tr(el.value);
  }
  function translateDom(root) {
    if (lang === 'th' || !root) return root;
    if (root.nodeType === 3) { trText(root); return root; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return root;
    if (root.nodeType === 1) trAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) trText(n); else trAttrs(n); }
    return root;
  }
  /** แปลใหม่ทั้งหน้าจากข้อความไทยต้นฉบับ (หลังได้คำแปลเพิ่ม) */
  function retranslateAll() {
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (n.__thSrc && n.nodeValue === n.__trOut) { n.nodeValue = n.__thSrc; n.__trOut = undefined; } trText(n); }
      else if (n.__thAttr) { Object.keys(n.__thAttr).forEach((a) => { const s = n.__thAttr[a]; if (n.getAttribute(a) === s.out) n.setAttribute(a, s.th); s.out = undefined; }); trAttrs(n); }
    }
    refreshCharts();
  }

  let observer = null;
  function startObserver() {
    if (observer || lang === 'th' || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver((list) => {
      list.forEach((m) => {
        if (m.type === 'characterData') trText(m.target);
        else if (m.type === 'attributes') trAttrs(m.target);
        else m.addedNodes.forEach((x) => translateDom(x));
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // ---------- title / กล่องข้อความของเบราว์เซอร์ ----------
  if (lang !== 'th') {
    ['alert', 'confirm', 'prompt'].forEach((fn) => {
      const orig = window[fn];
      if (typeof orig === 'function') window[fn] = function (msg, ...rest) { return orig.call(window, tr(String(msg === undefined ? '' : msg)), ...rest); };
    });
    try {
      const d = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
      if (d && d.set) Object.defineProperty(document, 'title', { configurable: true, get() { return d.get.call(document); }, set(v) { d.set.call(document, tr(String(v))); } });
    } catch (e) { /* เบราว์เซอร์เก่า */ }
  }

  // ---------- Chart.js ----------
  const chartPlugin = {
    id: 'i18n',
    beforeUpdate(chart) {
      if (lang === 'th') return;
      const d = chart.data || {};
      const labs = d.labels;
      if (labs && labs !== chart.$trLabels) chart.$thLabels = labs;
      if (chart.$thLabels && chart.$thLabels.some((x) => typeof x === 'string' && HAS_TH.test(x))) {
        chart.$trLabels = chart.$thLabels.map((x) => (typeof x === 'string' ? tr(x) : Array.isArray(x) ? x.map((y) => tr(y)) : x));
        d.labels = chart.$trLabels;
      }
      (d.datasets || []).forEach((ds) => {
        if (ds.label !== ds._trLabel) ds._thLabel = ds.label;
        if (typeof ds._thLabel === 'string' && HAS_TH.test(ds._thLabel)) { ds._trLabel = tr(ds._thLabel); ds.label = ds._trLabel; }
      });
      const o = chart.options || {};
      const fix = (obj, k) => { if (obj && typeof obj[k] === 'string' && HAS_TH.test(obj[k])) obj[k] = tr(obj[k]); };
      if (o.plugins) { fix(o.plugins.title, 'text'); fix(o.plugins.subtitle, 'text'); }
      Object.values(o.scales || {}).forEach((s) => fix(s && s.title, 'text'));
    }
  };
  let chartRegistered = false;
  function registerChart() {
    if (chartRegistered || lang === 'th' || !window.Chart || !Chart.register) return;
    Chart.register(chartPlugin);
    chartRegistered = true;
  }
  function refreshCharts() {
    if (!window.Chart || !Chart.instances) return;
    Object.values(Chart.instances).forEach((c) => { try { c.update('none'); } catch (e) { /* ไม่เป็นไร */ } });
  }

  // ---------- อาการ NG (คำแปลจากชีต NgReasonI18n — แคชในเครื่องเพื่อแสดงทันที) ----------
  const NG_KEY = KEY + '_ng';
  function ngTerms(list) {
    const t = {};
    (list || []).forEach((r) => { if (r && r.reasonName && (r.nameEn || r.nameZh)) t[r.reasonName] = { en: r.nameEn, zh: r.nameZh }; });
    return t;
  }
  try { addTerms(ngTerms(JSON.parse(localStorage.getItem(NG_KEY) || '[]'))); } catch (e) { /* ไม่มีแคช */ }
  /** ดึงคำแปลอาการ NG ล่าสุดจาก server (force = ข้ามช่วงพัก 10 นาที) */
  async function loadNgTerms(force) {
    // API / Auth เป็น const ระดับ global (ไม่อยู่บน window) — เช็คด้วย typeof
    if (typeof API === 'undefined' || typeof Auth === 'undefined' || !Auth.isLoggedIn()) return [];
    let at = 0;
    try { at = Number(localStorage.getItem(NG_KEY + '_at')) || 0; } catch (e) { /* - */ }
    if (!force && (lang === 'th' || Date.now() - at < 600000)) return null;
    try {
      const r = await API.get('getNgTranslations', {}, { silent: true });
      if (!r || !r.success) return null;
      try { localStorage.setItem(NG_KEY, JSON.stringify(r.data)); localStorage.setItem(NG_KEY + '_at', String(Date.now())); } catch (e) { /* - */ }
      if (addTerms(ngTerms(r.data)) && lang !== 'th') retranslateAll();
      return r.data;
    } catch (e) { return null; }
  }

  // ---------- ตัวเลือกภาษา ----------
  function setLang(l) {
    if (!LANGS[l] || l === lang) return;
    try { localStorage.setItem(KEY, l); } catch (e) { /* โหมดส่วนตัว */ }
    location.reload();
  }
  /** <select> เลือกภาษา (ใส่ใน top nav / หน้า login) */
  function selector(cls) {
    const s = document.createElement('select');
    s.className = cls || 'lang-select';
    s.setAttribute('data-no-i18n', '');
    s.title = 'Language / ภาษา / 语言';
    s.innerHTML = Object.keys(LANGS).map((k) => `<option value="${k}">${LANGS[k].short === LANGS[k].label ? LANGS[k].label : LANGS[k].short + ' · ' + LANGS[k].label}</option>`).join('');
    s.value = lang;
    s.onchange = () => setLang(s.value);
    return s;
  }

  function init() {
    document.documentElement.lang = LANGS[lang].html;
    if (lang === 'th') return;
    registerChart();
    translateDom(document.body);
    startObserver();
    if (document.title) document.title = document.title; // ผ่าน setter ที่แปล
    loadNgTerms();
  }
  // แปลให้เร็วที่สุด (ก่อนเห็นภาษาไทยแวบ) แล้วตรวจซ้ำตอนโหลดเสร็จ
  if (lang !== 'th') {
    document.documentElement.lang = LANGS[lang].html;
    if (document.body) { translateDom(document.body); startObserver(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', () => { registerChart(); refreshCharts(); });

  window.I18N = {
    LANGS, tr, translateDom, addTerms, setLang, selector, retranslateAll, ngTerms, loadNgTerms, registerChart,
    get lang() { return lang; },
    get locale() { return LANGS[lang].locale; },
    /** ตัวช่วยเลือกข้อความตามภาษา: I18N.pick({ th, en, zh }) */
    pick: (o) => (o && (o[lang] !== undefined ? o[lang] : o.th))
  };
})();
