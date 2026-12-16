// Dashivo Data Engineer · Doing Tasks: dashboard, project pages (understand · steps · done · recap · impact), guide, after-projects.
const VERSION = 'V2.3';
Object.assign(ICONS, {
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a4 4 0 000-8H8a4 4 0 010-8h8"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  flag: '<path d="M5 21V4m0 0h11l-2 4 2 4H5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  rocket: '<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3 0 6 1 6 1s1 3 1 6c-2 3-5 6-8 8l-4-4c2-3 5-6 5-11zM15 9h.01"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/>',
  chevd: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
});
const sv = (tag, attrs = {}, ...kids) => {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
  kids.flat().forEach((c) => c != null && n.append(c));
  return n;
};

// ---------- store ----------
const KEY = 'dashivo-de-doingtasks-v2';
const DAY = 864e5;
let storageFailed = false;
const base = { checks: {}, start: null, hpd: 2.5, dpw: 5, last: null };
const saved = (() => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === 'object' ? { ...base, ...v } : { ...base }; } catch { storageFailed = true; return { ...base }; } })();
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { storageFailed = true; } };
// Project content exists in Romanian and English (same ids, so progress is shared); de/fr/es/it show the English content.
let D, P, EX, ENV;
const loadData = () => {
  D = DATA[I18N.lang === 'ro' ? 'ro' : 'en'];
  P = D.projects;
  for (const p of P) {
    p.steps = p.phases.flatMap((f) => f.steps.map((s) => Object.assign(s, { id: `${p.id}/s${s.n}`, pid: p.id })));
    p.dones = p.done.map((html, i) => ({ id: `${p.id}/d${i + 1}`, html }));
    p.items = [...p.steps, ...p.dones];
  }
  EX = D.extras || {};
  ENV = D.intro.env.map((html, i) => ({ id: `env/e${i + 1}`, html }));
};
const projLabel = (p) => t('Proiectul {0} · {1}', p.num, p.level);
const on = (it) => !!saved.checks[it.id];
const doneOf = (p) => p.items.filter(on).length;
const fracOf = (p) => (p.items.length ? doneOf(p) / p.items.length : 0);
const pctOf = (p) => fracOf(p) * 100;
const midH = (p) => (p.lo + p.hi) / 2;
const leftH = (p) => midH(p) * (1 - fracOf(p));
const totalPct = () => (100 * P.reduce((a, p) => a + doneOf(p), 0)) / P.reduce((a, p) => a + p.items.length, 0);
const totalLeft = () => P.reduce((a, p) => a + leftH(p), 0);
const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
const startMs = () => (saved.start ? Date.parse(saved.start) : today());
const perDay = () => Math.max(0.1, (Number(saved.hpd) || 2.5) * (Number(saved.dpw) || 5) / 7);
const endAfter = (hours) => startMs() + Math.ceil(hours / perDay()) * DAY;
const fmt = (ms) => new Date(ms).toLocaleDateString(I18N.locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const num = (n) => (Math.round(n * 10) / 10).toLocaleString(I18N.locale);
const hrs = (n) => `${num(n)} h`;
const pct = (v) => `${Math.floor(v)}%`;
const finishOf = (p) => { let acc = 0; for (const q of P) { acc += leftH(q); if (q === p) break; } return acc <= 0 ? null : endAfter(acc); };
const nextStep = (p) => p.steps.find((s) => !on(s));
const toggle = (id) => { if (saved.checks[id]) delete saved.checks[id]; else saved.checks[id] = Date.now(); saved.last = id.split('/')[0]; persist(); };

// ---------- small views ----------
const ring = (p, size = 64) => {
  const r = (size - 8) / 2, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, p));
  return h('span', { class: 'lc-ring', style: { width: `${size}px`, height: `${size}px` }, role: 'img', 'aria-label': t('{0} realizat', pct(v)) },
    sv('svg', { viewBox: `0 0 ${size} ${size}`, width: size, height: size, 'aria-hidden': 'true' },
      sv('circle', { cx: size / 2, cy: size / 2, r, class: 'lc-ring-bg' }),
      v > 0 ? sv('circle', { cx: size / 2, cy: size / 2, r, class: 'lc-ring-fg', 'stroke-dasharray': `${(c * v) / 100} ${c}`, transform: `rotate(-90 ${size / 2} ${size / 2})` }) : null),
    h('b', { style: { fontSize: `${Math.round(size / 4.6)}px` } }, pct(v)));
};
const track = (p, cls = '') => h('span', { class: `lc-track ${cls}`, 'aria-hidden': 'true' }, h('span', { style: { width: `${Math.max(0, Math.min(100, p))}%` } }));
const kpi = (label, value, impact, cls = '') => h('div', { class: `lc-kpi ${cls}` }, h('span', null, label), h('strong', null, value), impact ? h('small', null, h('b', null, t('Impact: ')), impact) : null);
const rich = (html, cls = '') => { const d = h('div', { class: `de-rich ${cls}` }); d.innerHTML = html; return d; };
const inl = (html) => { const s = h('span'); s.innerHTML = html; return s; };
const card = (title, ...kids) => h('section', { class: 'card mt' }, title ? h('h3', { class: 'lc-h3' }, title) : null, kids);
const sect = (num, title, ...kids) => h('section', { class: 'card mt' }, h('h3', { class: 'lc-h3' }, num ? h('span', { class: 'de-num' }, num) : null, title), kids);
const ck = (it, label) => h('label', { class: 'de-ck' }, h('input', { type: 'checkbox', checked: on(it), 'aria-label': label, onchange: () => { toggle(it.id); App.rerender(); } }), h('span', null, icon('check', 14)));

const KIND = { Instalare: 'inst', Documentație: 'doc', Tutorial: 'tut', Sursă: 'src', Unealtă: 'tool', Install: 'inst', Docs: 'doc', Source: 'src', Tool: 'tool' };
const ROWCLS = { Verificare: 'vr', Indiciu: 'hint', Capcană: 'trap', Cerere: 'req', 'Criterii de acceptare': 'acc', Check: 'vr', Hint: 'hint', Pitfall: 'trap', Request: 'req', 'Acceptance criteria': 'acc' };
const linkList = (links) => h('ul', { class: 'de-links' }, (links || []).map((l) => h('li', null, h('span', { class: `de-lk ${KIND[l.k] || 'doc'}` }, l.k), h('a', { href: l.u, target: '_blank', rel: 'noopener noreferrer' }, l.t))));
const subId = (sid, j) => `${sid}/ss${j}`;
const subCount = (sid) => { const x = EX[sid]; if (!x) return [0, 0]; return [x.sub.filter((_, j) => saved.checks[subId(sid, j)]).length, x.sub.length]; };
const codeRich = (t) => { const d = h('span'); d.innerHTML = t.replace(/`([^`]+)`/g, '<code>$1</code>'); return d; };
// Hover/focus help, and an explicit info button for touch or keyboard use.
const Help = {
  box: null, target: null, pending: null, timer: null, closeTimer: null, pinned: false, trigger: null,
  hide(restore = false) {
    clearTimeout(this.timer); clearTimeout(this.closeTimer); this.pending = null;
    const trigger = this.trigger;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    this.box?.remove();
    this.box = this.target = this.trigger = null; this.pinned = false;
    if (restore && trigger?.isConnected) trigger.focus({ preventScroll: true });
  },
  position() {
    if (!this.box || !this.target?.isConnected) { if (this.box) this.hide(); return; }
    const a = this.target.getBoundingClientRect();
    const vw = innerWidth, vh = innerHeight, pad = 12, gap = 8;
    if (a.bottom < 0 || a.top > vh) { this.hide(); return; }
    const max = Math.min(560, vh * .65);
    this.box.style.maxHeight = max + 'px';
    const w = this.box.offsetWidth;
    // Prefer a side panel. On narrow screens constrain its height to the available
    // side of the row so the tooltip never covers the + or checkbox.
    let x, y;
    if (vw - a.right >= w + gap + pad) { x = a.right + gap; y = a.top; }
    else if (a.left >= w + gap + pad) { x = a.left - w - gap; y = a.top; }
    else {
      x = Math.max(pad, Math.min(a.left, vw - w - pad));
      const below = vh - a.bottom - gap - pad, above = a.top - gap - pad;
      const useBelow = below >= Math.min(max, this.box.offsetHeight) || below >= above;
      const available = Math.max(100, useBelow ? below : above);
      this.box.style.maxHeight = Math.min(max, available) + 'px';
      y = useBelow ? a.bottom + gap : a.top - this.box.offsetHeight - gap;
    }
    const ht = this.box.offsetHeight;
    this.box.style.left = Math.max(pad, Math.min(x, vw - w - pad)) + 'px';
    this.box.style.top = Math.max(pad, Math.min(y, vh - ht - pad)) + 'px';
  },
  open(target, trigger, title, body, pinned = false) {
    if (this.target === target && this.box) {
      clearTimeout(this.closeTimer);
      if (pinned) { this.pinned = true; trigger.setAttribute('aria-expanded', 'true'); this.box.setAttribute('role', 'dialog'); this.box.focus({ preventScroll: true }); }
      return;
    }
    if (this.pinned && !pinned) return;
    this.hide();
    this.target = target; this.trigger = trigger; this.pinned = pinned;
    this.box = h('aside', { class: 'de-help', id: 'de-task-help', role: 'dialog', 'aria-label': t('Detalii task'), tabindex: '-1',
      onpointerenter: () => clearTimeout(this.closeTimer),
      onpointerleave: () => this.leave(),
      onfocusin: () => clearTimeout(this.closeTimer),
      onfocusout: (e) => { if (!this.pinned && !this.box?.contains(e.relatedTarget)) this.leave(); } },
      h('div', { class: 'de-help-head' }, h('strong', null, t('Detalii task')),
        h('button', { type: 'button', class: 'de-help-close', 'aria-label': t('Închide detaliile'), onclick: () => this.hide(this.pinned) }, icon('close', 18))),
      h('div', { class: 'de-help-title' }, title()), h('div', { class: 'de-help-body' }, body()));
    document.body.append(this.box);
    trigger.setAttribute('aria-expanded', 'true');
    this.position();
    if (pinned) this.box.focus({ preventScroll: true });
  },
  leave() {
    clearTimeout(this.timer); this.pending = null; clearTimeout(this.closeTimer);
    if (!this.pinned) this.closeTimer = setTimeout(() => this.hide(), 260);
  },
  attach(target, title, body) {
    const trigger = h('button', { type: 'button', class: 'de-info', 'aria-label': t('Detalii task'), 'aria-expanded': 'false', 'aria-haspopup': 'dialog',
      onclick: (event) => {
        event.stopPropagation();
        if (this.pinned && this.target === target) this.hide(true);
        else this.open(target, trigger, title, body, true);
      } }, icon('info', 17));
    target.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || this.pinned) return;
      clearTimeout(this.closeTimer); clearTimeout(this.timer); this.pending = target;
      this.timer = setTimeout(() => { if (this.pending === target && target.isConnected) this.open(target, trigger, title, body); }, 180);
    });
    target.addEventListener('pointerleave', () => this.leave());
    return trigger;
  },
  install() {
    document.addEventListener('pointerdown', (e) => {
      if (this.box && !this.box.contains(e.target) && !this.target?.contains(e.target)) this.hide();
    });
    window.addEventListener('resize', () => this.position());
    window.addEventListener('scroll', () => this.position(), { passive: true });
  },
};
const detailSection = (label, body) => h('section', { class: 'de-help-section' }, h('h4', null, label), body);
const plainCode = (line) => h('span', null, line.split('`').map((part, i) => i % 2 ? h('code', null, part) : part));
const microId = (sid, j, k) => sid + '/ss' + j + '/m' + k;
const microList = (sid, j, checkable = false) => {
  const arr = EX[sid]?.micro?.[j] || [];
  return h('ol', { class: checkable ? 'de-micro-list' : 'de-help-list' }, arr.map((line, k) => {
    if (!checkable) return h('li', null, plainCode(line));
    const id = microId(sid, j, k);
    const label = h('span', { class: 'de-micro-text' }, plainCode(line));
    const row = h('li', { class: saved.checks[id] ? 'micro-done' : '' }, h('label', null,
      h('input', { type: 'checkbox', checked: !!saved.checks[id], onchange: (e) => { toggle(id); row.classList.toggle('micro-done', e.target.checked); } }), label));
    return row;
  }));
};
const ticketHelp = (s) => h('div', null,
  s.rows.map(([k, html]) => detailSection(k, rich(html))),
  EX[s.id]?.sub?.length ? detailSection(t('Subpași practici'), h('ol', { class: 'de-help-list' }, EX[s.id].sub.map((line) => h('li', null, codeRich(line))))) : null,
  EX[s.id]?.links?.length ? detailSection(t('Ce îți trebuie · linkuri'), linkList(EX[s.id].links)) : null);
const subHelp = (sid, j) => {
  const x = EX[sid], p = P.find((item) => item.id === sid.split('/')[0]), parent = p?.steps.find((s) => s.id === sid);
  const verification = parent?.rows.find(([k]) => ['Verificare','Check'].includes(k));
  return h('div', null,
    detailSection(t('Ce faci concret'), microList(sid, j)),
    verification ? detailSection(t('Verificare tichet'), rich(verification[1])) : null,
    x.links?.length ? detailSection(t('Ce îți trebuie · linkuri'), linkList(x.links)) : null);
};
const subList = (sid) => {
  const x = EX[sid]; if (!x) return null;
  return h('div', { class: 'de-sub' }, h('div', { class: 'de-subh' }, t('Subpași practici')), h('ol', { class: 'de-sub-list' }, x.sub.map((line, j) => {
    const id = subId(sid, j), open = App.microOpen.has(id), micros = x.micro?.[j] || [];
    const row = h('div', { class: 'de-subrow' });
    row.append(h('label', { class: 'de-subtask-label' },
      h('input', { type: 'checkbox', checked: !!saved.checks[id], onchange: () => { toggle(id); App.rerender(); } }),
      h('span', { class: 'de-subtask-text' }, codeRich(line))));
    row.append(Help.attach(row, () => codeRich(line), () => subHelp(sid, j)));
    if (micros.length) row.append(h('button', { type: 'button', class: 'de-expand', 'aria-expanded': open, 'aria-label': t(open ? 'Restrânge pașii mici' : 'Arată pașii mici'),
      title: t(open ? 'Restrânge pașii mici' : 'Arată pașii mici'), onclick: () => { Help.hide(); if (open) App.microOpen.delete(id); else App.microOpen.add(id); App.rerender(); } }, icon(open ? 'minus' : 'plus', 17)));
    return h('li', { class: 'de-subitem' + (saved.checks[id] ? ' done' : '') }, row,
      open && micros.length ? h('div', { class: 'de-micro' }, h('div', { class: 'de-subh' }, t('Pași mici · execută și verifică')), microList(sid, j, true)) : null);
  })), h('div', { class: 'de-subh' }, t('Ce îți trebuie · linkuri')), linkList(x.links));
};

const TABS = [['invata', 'Înțelege', 'bulb'], ['pasi', 'Tichetele', 'list'], ['gata', 'Gata când', 'flag'], ['recap', 'Recapitulare', 'book'], ['impact', 'Impact', 'target']];
const closePops = (a) => { a.themePop.classList.remove('on'); a.langPop.classList.remove('on'); };
const PAGES = { '': ['Tablou de bord', 'Trei proiecte ca în job: API, depozit de date, streaming'], ghid: ['Ghid și mediu', 'Cum lucrezi și ce instalezi o singură dată'], dupa: ['După proiecte', 'Portofoliu, CV, interviu și surse'] };

const App = {
  themePop: null,
  langPop: null,
  open: new Set(),
  microOpen: new Set(),
  boot() {
    Help.install();
    Theme.init();
    I18N.init();
    loadData();
    const top = document.getElementById('top');
    new ResizeObserver(() => document.documentElement.style.setProperty('--top-h', `${top.offsetHeight}px`)).observe(top);
    window.addEventListener('hashchange', () => { this.render(); window.scrollTo(0, 0); });
    matchMedia('(min-width:961px)').addEventListener('change', () => this.menu(false));
    document.getElementById('back').addEventListener('click', () => this.menu(false));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#themeWrap')) this.themePop.classList.remove('on');
      if (!e.target.closest('#langWrap')) this.langPop.classList.remove('on');
      const b = e.target.closest('.de-code .cp');
      if (b && navigator.clipboard) navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent).then(() => { const o = b.textContent; b.textContent = t('Copiat'); setTimeout(() => { b.textContent = o; }, 1200); });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (Help.box) Help.hide(Help.pinned); else { this.menu(false); closePops(this); } } });
    document.querySelector('.skip-link').addEventListener('click', (e) => { e.preventDefault(); document.getElementById('view').focus(); });
    this.render();
  },
  menu(open) {
    for (const id of ['side', 'back']) document.getElementById(id).classList.toggle('on', open);
    document.body.classList.toggle('side-open', open);
  },
  link(label, path, attrs = {}) { return h('a', { href: `#/${path}`, ...attrs, onclick: () => this.menu(false) }, label); },
  route() {
    const [a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const p = P.find((x) => x.id === a);
    if (p) return { view: 'project', p, tab: TABS.some(([id]) => id === b) ? b : (doneOf(p) ? 'pasi' : 'invata') };
    if (a === 'ghid' || a === 'dupa') return { view: a };
    return { view: 'home' };
  },
  shell(rt) {
    const item = (label, path, ic, active, cnt) => this.link([icon(ic), h('span', null, label), cnt ? h('span', { class: 'cnt' + (cnt.hot ? ' hot' : '') }, cnt.text) : null], path, active ? { class: 'on', 'aria-current': 'page' } : {});
    document.getElementById('side').replaceChildren(
      h('button', { class: 'ico-btn side-close', 'aria-label': t('Închide meniul'), onclick: () => this.menu(false) }, icon('close')),
      h('div', { class: 'brand' }, h('div', { class: 'brand-logo' }, brandImg()), h('div', { class: 'brand-app' }, 'DATA ENGINEER')),
      h('nav', { class: 'nav', 'aria-label': t('Navigare') },
        item(t('Tablou de bord'), '', 'library', rt.view === 'home'),
        h('div', { class: 'nav-g' }, t('PROIECTE')),
        P.map((p) => item(`${p.num} · ${p.level}`, p.id, p.num === 1 ? 'route' : p.num === 2 ? 'layers' : 'rocket', rt.p === p, { text: pct(pctOf(p)), hot: fracOf(p) >= 1 })),
        h('div', { class: 'nav-g' }, t('RESURSE')),
        item(t('Ghid și mediu'), 'ghid', 'book', rt.view === 'ghid'),
        item(t('După proiecte'), 'dupa', 'briefcase', rt.view === 'dupa')),
      h('div', { class: 'side-foot' }, 'DASHIVO', h('br'), `DOING TASKS · ${VERSION}`));
    document.getElementById('side').setAttribute('aria-label', t('Navigare principală'));
    this.themePop = h('div', { class: 'pop' });
    this.langPop = h('div', { class: 'pop' });
    const [ttl, sub] = rt.p ? [projLabel(rt.p), rt.p.title] : PAGES[rt.view === 'home' ? '' : rt.view].map((x) => t(x));
    document.getElementById('top').replaceChildren(
      h('button', { class: 'ico-btn burger', id: 'side-toggle', 'aria-label': t('Meniu'), onclick: () => (innerWidth <= 960 ? this.menu(!document.body.classList.contains('side-open')) : document.body.classList.toggle('side-hidden')) }, icon('menu')),
      h('div', { class: 'ttl' }, h('h1', null, ttl), h('p', null, sub)),
      h('div', { class: 'theme-wrap', id: 'themeWrap' }, h('button', { class: 'ico-btn theme-btn', 'aria-label': t('Alege designul'), onclick: () => { this.langPop.classList.remove('on'); themeMenu(this.themePop); } }, icon('palette')), this.themePop),
      h('div', { class: 'theme-wrap', id: 'langWrap' }, langButton(this.langPop), this.langPop));
  },
  render() {
    Help.hide();
    const rt = this.route();
    document.title = `${rt.p ? t('Proiectul {0} · ', rt.p.num) : ''}Dashivo Data Engineer`;
    document.querySelector('.skip-link').textContent = t('Sari la conținut');
    this.shell(rt);
    const view = rt.view === 'home' ? this.home() : rt.view === 'project' ? this.project(rt.p, rt.tab) : rt.view === 'ghid' ? this.guide() : this.after();
    document.getElementById('view').replaceChildren(storageFailed ? h('p', { class: 'lc-warn', role: 'alert' }, t('Browserul nu permite salvarea: progresul se pierde la reîncărcare.')) : '', I18N.lang !== 'ro' && I18N.lang !== 'en' ? h('p', { class: 'lc-muted', lang: 'en' }, t('Conținutul proiectelor (tichete, pași, linkuri) este afișat în engleză; interfața e tradusă.')) : '', view);
  },
  rerender() {
    const y = window.scrollY;
    this.render();
    window.scrollTo(0, y);
  },

  home() {
    const last = P.find((p) => p.id === saved.last && nextStep(p)) || P.find((p) => nextStep(p));
    const nx = last && nextStep(last);
    const left = totalLeft();
    const stepsDone = P.reduce((a, p) => a + p.steps.filter(on).length, 0);
    const stepsAll = P.reduce((a, p) => a + p.steps.length, 0);
    return h('div', null,
      h('section', { class: 'card lc-hero' }, h('h2', null, t('Trei proiecte ca în job: de la tichet la producție')),
        h('p', null, t('Lucrezi ca într-o echipă de date: primești tichete, le clarifici, construiești, deschizi PR-uri, operezi și rezolvi incidente. Fiecare proiect folosește o sursă publică reală, fără date inventate. Bifezi un tichet doar când trece verificarea; progresul rămâne salvat în acest browser.'))),
      nx ? h('a', { class: 'card mt lc-continue', href: `#/${last.id}/pasi`, onclick: () => { App.open.add(nx.id); } },
        h('span', { class: 'lc-eyebrow' }, t('Continuă · Proiectul {0} · {1}', last.num, last.level)), h('strong', null, t('Tichetul {0}: ', nx.n), inl(nx.title)),
        h('span', { class: 'btn pri' }, t('Continuă'), icon('right', 15))) : null,
      h('section', { class: 'card mt de-overall' }, ring(totalPct(), 84),
        h('div', { class: 'de-kpis' },
          kpi(t('Tichete închise'), `${stepsDone}/${stepsAll}`, t('fiecare tichet închis cu verificare e o situație reală de job pe care o poți povesti la interviu.')),
          kpi(t('Ore rămase'), left <= 0 ? '0 h' : `~${hrs(left)}`, t('arată cât mai ai până la cele trei repo-uri de portofoliu; e o estimare după mijlocul intervalelor de efort.')),
          kpi(t('Gata estimat'), left <= 0 ? '✓' : fmt(endAfter(left)), t('data la care ai cele trei repo-uri gata, la ritmul ales mai jos; o muți schimbând orele pe zi.')))),
      h('div', { class: 'grid mt' }, P.map((p) => {
        const f = finishOf(p), n = nextStep(p);
        return h('a', { class: 'card c4 lc-rcard', href: `#/${p.id}` },
          h('div', { class: 'lc-rcard-top' }, ring(pctOf(p), 64), h('div', null, h('span', { class: 'de-badge b' + p.num }, projLabel(p)), h('h2', null, p.title))),
          h('div', { class: 'lc-rcard-stats' }, kpi(t('Bife'), `${doneOf(p)}/${p.items.length}`), kpi(t('Efort'), `${p.lo}–${p.hi} h`), kpi(t('Gata estimat'), f ? fmt(f) : '✓')),
          h('p', { class: 'lc-next' }, h('b', null, t('Impact: ')), p.impact),
          n ? h('p', { class: 'lc-next' }, t('Următorul: '), h('b', null, inl(n.title))) : h('p', { class: 'lc-next' }, t('Terminat ✓')));
      })),
      this.planCard());
  },
  planCard() {
    const f = (label, attrs, key) => h('label', { class: 'lc-field' }, label, h('input', { ...attrs, value: saved[key] ?? '', onchange: (e) => { saved[key] = e.target.value; persist(); this.rerender(); } }));
    return card(t('Planul tău'),
      h('p', { class: 'lc-muted' }, t('Ghidul propune 2–3 ore pe zi. Datele de finalizare se recalculează din orele rămase.')),
      h('div', { class: 'lc-start' }, f(t('Data de start'), { type: 'date' }, 'start'), f(t('Ore pe zi'), { type: 'number', min: 0.5, max: 12, step: 0.5 }, 'hpd'), f(t('Zile pe săptămână'), { type: 'number', min: 1, max: 7, step: 1 }, 'dpw'),
        h('button', { class: 'btn danger sm', type: 'button', onclick: () => { if (confirm(t('Ștergi tot progresul bifat?'))) { saved.checks = {}; persist(); this.rerender(); } } }, t('Resetează progresul'))),
      h('p', { class: 'lc-note' }, t('Impact: data de start și ritmul decid toate estimările de pe pagină; dacă le lași goale, calculul pornește de azi, la 2,5 ore pe zi, 5 zile pe săptămână.')));
  },

  project(p, tab) {
    const f = finishOf(p), n = nextStep(p);
    const head = h('section', { class: 'card lc-head' }, ring(pctOf(p), 84),
      h('div', { class: 'lc-head-main' },
        h('div', { class: 'lc-head-stats' }, kpi(t('Bife'), `${doneOf(p)}/${p.items.length}`), kpi(t('Ore rămase'), hrs(leftH(p))), kpi(t('Gata estimat'), f ? fmt(f) : '✓')),
        h('p', { class: 'lc-use' }, h('b', null, t('Impact: ')), p.impact),
        n ? this.link([h('span', null, t('Continuă: tichetul {0}', n.n)), icon('right', 15)], `${p.id}/pasi`, { class: 'btn pri lc-cta', onclick: () => { this.open.add(n.id); this.menu(false); } }) : h('p', { class: 'lc-next' }, t('Proiect terminat ✓'))));
    const tabs = h('nav', { class: 'lc-tabs', 'aria-label': t('Secțiuni') }, TABS.map(([id, label, ic]) => this.link([icon(ic, 16), h('span', null, t(label))], `${p.id}/${id}`, id === tab ? { class: 'on', 'aria-current': 'page' } : {})));
    return h('div', null, h('section', { class: 'card lc-hero' }, h('span', { class: 'de-badge b' + p.num }, projLabel(p)), h('h2', null, p.title), rich(p.lead)), h('div', { class: 'mt' }, head), tabs, { invata: () => this.learn(p), pasi: () => this.steps(p), gata: () => this.done(p), recap: () => this.recap(p), impact: () => this.impact(p) }[tab]());
  },
  learn(p) {
    const eli = sect('1', t('Analogia (ELI5)'), rich(p.analogy));
    eli.classList.add('de-eli');
    return h('div', null,
      eli,
      sect('2', t('Explicația tehnică'), h('h4', { class: 'de-h4' }, t('Scenariul')), rich(p.scenario), h('h4', { class: 'de-h4' }, t('Arhitectura')), rich(p.arch), h('h4', { class: 'de-h4' }, t('Uneltele')), rich(p.tools), p.repo ? [h('h4', { class: 'de-h4' }, t('Structura repo-ului')), rich(p.repo)] : null),
      h('div', { class: 'lc-pager' }, h('span'), this.link([t('Tichetele'), icon('right', 15)], `${p.id}/pasi`, { class: 'btn pri' })));
  },
  steps(p) {
    const all = h('div', { class: 'de-ctrl' },
      h('button', { class: 'btn sm', type: 'button', onclick: () => { p.steps.forEach((s) => this.open.add(s.id)); this.rerender(); } }, t('Deschide tot')),
      h('button', { class: 'btn sm', type: 'button', onclick: () => { p.steps.forEach((s) => this.open.delete(s.id)); this.rerender(); } }, t('Închide tot')));
    const first = nextStep(p);
    return h('div', null, h('section', { class: 'card mt' }, h('div', { class: 'de-sechead' }, h('h3', { class: 'lc-h3' }, t('3 · Tichetele '), h('small', null, t('{0} tichete · bifează fiecare după verificare', p.steps.length))), all),
      h('p', { class: 'lc-muted de-hover-note' }, t('Treci cu mouse-ul peste un task sau apasă ⓘ pentru explicații. Apasă + pentru pași mai mici.')),
      p.phases.map((ph) => {
        const d = ph.steps.filter(on).length;
        return h('div', { class: 'de-phase' }, h('div', { class: 'de-ph' }, h('h4', null, ph.name), h('span', null, `${d}/${ph.steps.length}`)),
          ph.steps.map((s) => {
            const open = this.open.has(s.id);
            const change = () => { Help.hide(); if (open) this.open.delete(s.id); else this.open.add(s.id); this.rerender(); };
            const header = h('div', { class: 'de-sh' }, ck(s, t('Tichetul {0} gata', s.n)),
              h('button', { class: 'de-st', type: 'button', 'aria-expanded': open, onclick: change },
                h('span', { class: 'de-stt' }, inl(s.title)), (() => { const [a, b] = subCount(s.id); return b ? h('span', { class: 'de-sc' }, `${a}/${b}`) : null; })()));
            header.append(Help.attach(header, () => inl(s.title), () => ticketHelp(s)));
            header.append(h('button', { class: 'de-expand de-ticket-expand', type: 'button', 'aria-expanded': open,
              'aria-label': t(open ? 'Restrânge tichetele' : 'Arată subpașii'), title: t(open ? 'Restrânge tichetele' : 'Arată subpașii'), onclick: change }, icon(open ? 'minus' : 'plus', 18)));
            return h('article', { class: `de-step${on(s) ? ' done' : ''}${open ? ' open' : ''}${s === first ? ' next' : ''}`, id: `s-${s.id.replace('/', '-')}` },
              header, open ? h('div', { class: 'de-sb' }, subList(s.id), s.rows.map(([k, html]) => h('div', { class: `de-row ${ROWCLS[k] || ''}` }, k ? h('span', { class: 'de-k' }, k) : null, rich(html)))) : null);
          }));
      })),
      h('div', { class: 'lc-pager' }, this.link([icon('left', 15), t('Înțelege')], `${p.id}/invata`, { class: 'btn' }), this.link([t('Gata când'), icon('right', 15)], `${p.id}/gata`, { class: 'btn pri' })));
  },
  done(p) {
    return card(t('Gata când'),
      h('p', { class: 'lc-muted' }, t('Criteriile de acceptare ale proiectului. Impact: fără ele nu știi dacă proiectul e un produs demonstrabil sau doar cod care merge la tine pe calculator.')),
      h('ul', { class: 'lc-checks' }, p.dones.map((d) => h('li', null, ck(d, d.html.replace(/<[^>]+>/g, '')), h('div', { class: 'lc-topic' }, h('label', null, inl(d.html)))))));
  },
  recap(p) {
    return h('div', null, sect('4', t('Idei-cheie'), rich(p.ideas)), sect('5', t('Concepții greșite'), rich(p.misc)), sect('6', t('Explorare suplimentară'), rich(p.explore)));
  },
  impact(p) {
    return h('div', null, card(t('Impactul proiectului'), rich(p.impactHtml)),
      card(t('Cât ai parcurs'), h('div', { class: 'lc-bar' }, h('div', { class: 'lc-bar-cap' }, h('span', null, t('{0}/{1} bife · {2} rămase', doneOf(p), p.items.length, hrs(leftH(p)))), h('strong', null, pct(pctOf(p)))), track(pctOf(p)))));
  },
  guide() {
    const d = D.intro;
    return h('div', null, card(t('Cum folosești ghidul'), rich(d.overview)),
      card(t('Pregătirea mediului'), h('p', { class: 'lc-muted' }, t('O singură dată. Bifează pe măsură ce faci.')), h('ul', { class: 'lc-checks' }, ENV.map((e) => h('li', null, ck(e, t('Gata')), h('div', { class: 'lc-topic' }, h('p', null, inl(e.html)), EX[e.id] ? linkList(EX[e.id].links) : null, EX[e.id] ? h('ul', { class: 'de-envsub' }, EX[e.id].sub.map((t) => h('li', null, codeRich(t)))) : null))))),
      card(t('Cum lucrezi'), rich(d.how)));
  },
  after() { return h('div', null, card(t('După proiecte'), rich(D.after.html)), card(t('Surse'), rich(D.sources.html))); },
};
