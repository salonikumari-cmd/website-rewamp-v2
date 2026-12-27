import { DCLogic } from './runtime.js';
import { template } from './template.js';

export class Component extends DCLogic {
  setPb = (el) => { this.pb = el; };
  setFt = (el) => { this.ft = el; };
  setBkF = (el) => { this.bkF = el; };
  setSo = (el) => { this.so = el; };
  setHw = (el) => { this.hw = el; };
  setWy = (el) => { this.wy = el; };
  setWw = (el) => { this.ww = el; };
  setRs = (el) => { this.rs = el; };
  setSy = (el) => { this.sy = el; };
  setQy = (el) => { this.qy = el; };
  WYQ = [
    { q: 'Which SaaS companies in our ICP raised funding this month, and who should we reach first?', a: 'Top accounts to reach', t: ['Funding signals', 'Hiring signals', 'Win history'], k: 'Scanning your market' },
    { q: 'Draft a follow-up for the VP Sales at Northstar who opened our email twice.', a: 'Draft ready for review', t: ['Email activity', 'Contact profile', 'Your brand voice'], k: 'Reading the thread' },
    { q: 'How many qualified meetings did we book this week, and from which channels?', a: 'This week', t: ['Calendars', 'CRM records', 'Channel data'], k: 'Pulling this week\'s data' }
  ];
  SYQ = [
    { q: 'New signal: Halcyon Pay just raised a $32M Series B. Is it worth reaching out?', a: 'Signal scored: worth reaching out', t: ['Funding round', 'Open AE roles', 'Your ICP'], k: 'Scoring the signal' },
    { q: 'What changed across our target accounts this week?', a: '4 new buying signals', t: ['Funding news', 'Job postings', 'Leadership moves'], k: 'Scanning your accounts' },
    { q: 'Build the pre-call brief for Thursday\'s call with Halcyon Pay.', a: 'Pre-call brief, sent to your AE', t: ['Account research', 'Conversation so far', 'Talking points'], k: 'Building the brief' }
  ];
  QYQ = [
    { q: 'Maya Chen, VP Sales at Halcyon Pay, wants to talk. Can we book Thursday 3 PM?', a: '5 of 5 checks passed', t: ['Fit and authority', 'Need and timing', 'Reply history'], k: 'Running the 5-point check' },
    { q: 'Tom at Kestrel wants a call. Should it go on the AE\'s calendar?', a: '3 of 5 checks: not booked', t: ['Role and budget', 'Buying timeline', 'Reply history'], k: 'Running the 5-point check' },
    { q: 'Is today\'s Fintech sequence safe to send from our domain?', a: 'Send check: all clear', t: ['Inbox volume', 'Domain health', 'SDR approval'], k: 'Checking deliverability' }
  ];
  KTY = ["Your best closed-won deals came from Series A-C SaaS companies with a sales team of 5-40. We weighted funding and hiring signals higher, and excluded agencies and companies under 50 people.", "Ramp the 4 new AEs with booked meetings from week one, instead of a quarter of cold prospecting.", "We run outbound for teams like yours and put qualified meetings on new reps\' calendars from day one. Open to a 20-minute call next week?", "Maya is asking about cost after opening the case study twice. We share the pilot structure without a number and propose a short call, since pricing depends on target volume.", "Budget owner confirmed. Hiring 4 AEs this quarter and wants outbound running before they start. Current process is manual, with no SDR team in place."];
  componentDidMount() {
    this.lastScroll = 0; this.idle = () => Date.now() - this.lastScroll > 700;
    this.stopD = { Hb: true, Fq: true, Bk: true }; this.seenD = {};
    this.CH = [['problem','The problem'],['compare','Why fixes fail'],['solution','Our answer'],['how','How it works'],['why','Quality'],['results','Results'],['fit','Who it\'s for'],['engage','Plans'],['founders','Team'],['faq','FAQ']];
    this.onRail = () => { const y = window.innerHeight * 0.4; let a = -1; this.CH.forEach(([id], i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < y) a = i; }); const bk = document.getElementById('book'); if (bk && bk.getBoundingClientRect().top < y) a = -2; if (a !== this.state.rail) this.setState({ rail: a }); };
    window.addEventListener('scroll', this.onRail, { passive: true });
    this.stopDemo = (k) => { if (this.progClick || this.stopD[k]) return; this.stopD[k] = true; clearTimeout(this['ct' + k]); this.setState({ ['cu' + k + 'C']: 'off' }); };
    this.curN = {};
    this.cur = (key, cont, el, click) => {
      if (!cont || !el || (this.stopD && this.stopD[key])) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const c = cont.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (!r.width) return;
      const s = { ['cu' + key + 'X']: Math.round(r.left - c.left + Math.min(r.width * 0.62, r.width - 18)), ['cu' + key + 'Y']: Math.round(r.top - c.top + Math.min(r.height * 0.58, r.height - 10)) };
      const n = (this.curN[key] || 0) + (click ? 1 : 0); this.curN[key] = n;
      s['cu' + key + 'C'] = click ? 'on c' + (n % 2) : 'on';
      this.setState(s);
    };
    this.q = (root, sel, i) => { const l = root ? root.querySelectorAll(sel) : []; return l[i] || null; };
    this.curGo = (key, idx, click, nextIdx, delay) => {
      const M = {
        Pc: () => [this.pb && this.pb.querySelector('.pcrow'), '.pccard'],
        Hb: () => [this.so && this.so.querySelector('.hbgrid'), '.hbcard, .hball2'],
        Ks: () => [this.hw && this.hw.querySelector('.ksgrid'), '.ksn'],
        Ww: () => [this.ww && this.ww.querySelector('.wwstage'), '.wwtab'],
        Rs: () => [this.rs, '.rspin'],
        Fq: () => { const e = document.querySelector('.fqlist'); return [e, '.fqq']; },
        Wy: () => { const e = document.querySelector('.wyxtabs'); return [e, '.wyxt']; },
        Bk: () => { const e = document.querySelector('.bkpick'); return [e, '.bkd.av']; }
      };
      setTimeout(() => { const [c, sel] = M[key](); this.cur(key, c, this.q(c, sel, idx), click); }, 60);
      if (nextIdx != null) { clearTimeout(this['ct' + key]); this['ct' + key] = setTimeout(() => { const [c, sel] = M[key](); this.cur(key, c, this.q(c, sel, nextIdx), false); }, delay); }
    };
    this.tm9 = setInterval(() => this.setState({ clk: Date.now() }), 20000);
    this.onS = () => {
      this.lastScroll = Date.now(); if (!this.state.scr) this.setState({ scr: true }); clearTimeout(this.scrT); this.scrT = setTimeout(() => this.setState({ scr: false }), 700);
      { const de = document.documentElement; const sy = window.scrollY || de.scrollTop || 0; const mx = Math.max(1, de.scrollHeight - window.innerHeight);
        const uxP = Math.round(sy / mx * 1000) / 10, uxOn = sy > 700;
        if (Math.abs(uxP - (this.state.uxP || 0)) > 0.4 || uxOn !== !!this.state.uxOn) this.setState({ uxP, uxOn }); }
      { const vh = window.innerHeight;
        const SD = { Wy: () => document.querySelector('.wyxtabs'), Pc: () => this.pb && this.pb.querySelector('.pcrow'), Hb: () => this.so && this.so.querySelector('.hbgrid'), Ks: () => this.hw, Ww: () => this.ww, Rs: () => this.rs, Fq: () => document.querySelector('.fqlist'), Bk: () => document.querySelector('.bkpick') };
        const IX = { Wy: () => this.state.wyT || 0, Pc: () => this.state.pc || 0, Hb: () => { const m = this.state.hbM ?? 0; let k = 0; while (k < 5 && (m & (1 << k))) k++; return k; }, Ks: () => this.state.hs || 0, Ww: () => this.state.wc ?? 0, Rs: () => this.state.rc || 0, Fq: () => Math.max(0, this.state.fq ?? 0), Bk: () => this.bkI || 0 };
        Object.keys(SD).forEach((k) => { if (this.seenD[k] || this.stopD[k]) return; const e = SD[k](); if (!e) return; const r = e.getBoundingClientRect(); if (r.top < vh * 0.7 && r.bottom > vh * 0.2) { this.seenD[k] = true; this.curGo(k, IX[k](), true); } }); }
      { const vh = window.innerHeight; const ns = {};
        [['ftSeen', this.ft], ['ksSeen', this.hw], ['wySeen', this.wy], ['sySeen', this.sy], ['qySeen', this.qy]].forEach(([k, e]) => { if (e && !this.state[k]) { const r = e.getBoundingClientRect(); if (r.top < vh * 0.62 && r.bottom > vh * 0.2) ns[k] = true; } });
        if (Object.keys(ns).length) this.setState(ns); }
      const el = this.pb; if (!el) return;
      const r = el.getBoundingClientRect();
      const tot = Math.max(1, r.height - Math.min(window.innerHeight, 860));
      const p = Math.min(1, Math.max(0, -r.top / tot));
      if (Math.abs(p - (this.state.p || 0)) > 0.004) this.setState({ p });
      const s = this.so; if (!s) return;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const sr = s.getBoundingClientRect(), vh = window.innerHeight;
      const q = rm ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - sr.top - 120) / Math.max(1, sr.height - 200)));
      if (Math.abs(q - (this.state.q ?? -1)) > 0.004) this.setState({ q });
    };
    this.ktT = 0;
    this.tm2 = setInterval(() => {
      const r = this.hw && this.hw.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hs = this.state.hs || 0, END = 125;
      if (rm) { if (this.ktT !== 100) { this.ktT = 100; this.setState({ ktT: 100 }); } return; }
      const hold = (this.stopD && this.stopD.Ks) || !this.idle();
      if (hold && this.ktT >= 100) return;
      this.ktT++;
      if (this.ktT === 92) this.curGo('Ks', (hs + 1) % 5, false);
      if (this.ktT >= END) { this.ktT = 0; this.setState({ hs: (hs + 1) % 5, ktT: 0 }); this.curGo('Ks', (hs + 1) % 5, true); return; }
      if (this.ktT % 2 === 0) this.setState({ ktT: this.ktT });
    }, 80);
    this.wyQ = 0; this.wyN = 0; this.wyHold = 0;
    this.tm4 = setInterval(() => {
      const Q = this.WYQ; const r = this.wy && this.wy.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const full = Q[this.wyQ].q.length;
      if (rm) { this.setState({ wyq: this.wyQ, wyn: full, wya: true, wyh: 100 }); return; }
      if (this.wyN < full) { this.wyN = Math.min(full, this.wyN + 2); this.setState({ wyq: this.wyQ, wyn: Math.max(0, this.wyN), wya: false }); return; }
      this.wyHold++;
      if (this.wyHold % 2 === 0) this.setState({ wyh: this.wyHold });
      if (this.wyHold > 196) { this.wyHold = 0; this.wyN = -14; this.wyQ = (this.wyQ + 1) % Q.length; this.setState({ wyq: this.wyQ, wyn: 0, wya: false, wyh: 0, wyz: true }); setTimeout(() => this.setState({ wyz: false }), 60); }
    }, 45);
    this.syQ = 0; this.syN = 0; this.syHold = 0;
    this.tm5 = setInterval(() => {
      const Q = this.SYQ; const r = this.sy && this.sy.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const full = Q[this.syQ].q.length;
      if (rm) { this.setState({ syq: this.syQ, syn: full, sya: true, syh: 100 }); return; }
      if (this.syN < full) { this.syN = Math.min(full, this.syN + 2); this.setState({ syq: this.syQ, syn: Math.max(0, this.syN), sya: false }); return; }
      this.syHold++;
      if (this.syHold % 2 === 0) this.setState({ syh: this.syHold });
      if (this.syHold > 196) { this.syHold = 0; this.syN = -14; this.syQ = (this.syQ + 1) % Q.length; this.setState({ syq: this.syQ, syn: 0, sya: false, syh: 0, syz: true }); setTimeout(() => this.setState({ syz: false }), 60); }
    }, 45);
    this.qyQ = 0; this.qyN = 0; this.qyHold = 0;
    this.tm6 = setInterval(() => {
      const Q = this.QYQ; const r = this.qy && this.qy.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const full = Q[this.qyQ].q.length;
      if (rm) { this.setState({ qyq: this.qyQ, qyn: full, qya: true, qyh: 100 }); return; }
      if (this.qyN < full) { this.qyN = Math.min(full, this.qyN + 2); this.setState({ qyq: this.qyQ, qyn: Math.max(0, this.qyN), qya: false }); return; }
      this.qyHold++;
      if (this.qyHold % 2 === 0) this.setState({ qyh: this.qyHold });
      if (this.qyHold > 196) { this.qyHold = 0; this.qyN = -14; this.qyQ = (this.qyQ + 1) % Q.length; this.setState({ qyq: this.qyQ, qyn: 0, qya: false, qyh: 0, qyz: true }); setTimeout(() => this.setState({ qyz: false }), 60); }
    }, 45);
    this.tm7 = setInterval(() => {
      if (!this.idle()) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.stopD.Rs) return;
      const r = this.rs && this.rs.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const nr = ((this.state.rc || 0) + 1) % 5; this.setState({ rc: nr }); this.curGo('Rs', nr, true, (nr + 1) % 5, 3600);
    }, 4200);
    this.wwTick = 0;
    this.tm8 = setInterval(() => {
      if (!this.idle()) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.stopD.Ww) return;
      const r = this.ww && this.ww.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const cur = this.state.wc ?? 0;
      this.wwTick++;
      if (cur === 3 ? this.wwTick < 3 : this.wwTick < 2) return;
      this.wwTick = 0;
      this.setState({ wc: (cur + 1) % 4 }); this.curGo('Ww', (cur + 1) % 4, true, (cur + 2) % 4, 2200);
    }, 1800);
    this.tm3 = setInterval(() => {
      if (!this.idle()) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.stopD.Pc) return;
      const r = this.pb && this.pb.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const np = ((this.state.pc || 0) + 1) % 6; this.setState({ pc: np }); this.curGo('Pc', np, true, (np + 1) % 6, 2600);
    }, 4000);
    this.tm = setInterval(() => {
      if (!this.idle()) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.stopD.Hb) return;
      const r = this.so && this.so.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      const m = this.state.hbM ?? 0; this.hbBulk = false;
      if (m === 31) { this.hbHold = (this.hbHold || 0) + 1; if (this.hbHold === 1) this.curGo('Hb', 5, false); if (this.hbHold > 2) { this.hbHold = 0; this.hbBulk = true; this.setState({ hbM: 0 }); this.curGo('Hb', 5, true, 0, 1200); } return; }
      let k = 0; while (m & (1 << k)) k++;
      this.setState({ hbM: m | (1 << k) }); this.curGo('Hb', k, true, k < 4 ? k + 1 : 5, 1300);
    }, 2200);
    this.kick = setTimeout(() => { const m = this.state.hbM ?? 0; let k = 0; while (k < 5 && (m & (1 << k))) k++;
      this.curGo('Pc', this.state.pc || 0, false); this.curGo('Hb', k, false); this.curGo('Ks', this.state.hs || 0, false); this.curGo('Ww', this.state.wc ?? 0, false); this.curGo('Rs', this.state.rc || 0, false); }, 900);
    this.tmW = setInterval(() => {
      if (!this.idle()) return;
      if (this.stopD.Wy) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const e = document.querySelector('.wyxtabs'); if (!e) return; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
      const n = ((this.state.wyT || 0) + 1) % 3; this.setState({ wyT: n }); this.curGo('Wy', n, true, (n + 1) % 3, 11000);
    }, 13000);
    this.tmF = setInterval(() => {
      if (!this.idle()) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.stopD.Fq) return;
      const e = document.querySelector('.fqlist'); if (!e) return; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
      const n = ((this.state.fq ?? -1) + 1) % 7; this.setState({ fq: n }); this.curGo('Fq', n, true, (n + 1) % 7, 2600);
    }, 3800);
    this.bkI = 0;
    this.tmB = setInterval(() => {
      if (!this.idle()) return;
      if (this.stopD.Bk || this.bkTouched || (this.state.bkStep && this.state.bkStep !== 'pick')) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const e = document.querySelector('.bkpick'); if (!e) return; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
      const days = e.querySelectorAll('.bkd.av'); if (!days.length) return;
      this.bkI = (this.bkI + 1) % Math.min(days.length, 6); this.progClick = true; days[this.bkI].click(); this.progClick = false; this.bkTouched = false;
      this.curGo('Bk', this.bkI, true, (this.bkI + 1) % Math.min(days.length, 6), 2200);
    }, 3200);
    this.icPos = () => { const b = document.querySelector('nav.up .btn'); if (b) { const r = b.getBoundingClientRect(); this.setState({ icX: Math.round(r.left + r.width * 0.32 - 12), icY: Math.round(r.bottom - 14 - 8) }); } };
    this.onIc = () => { const y = window.scrollY || document.documentElement.scrollTop || 0; const c = y > 160; if (c !== !!this.state.icChat) this.setState({ icChat: c }); };
    window.addEventListener('scroll', this.onIc, { passive: true });
    window.addEventListener('scroll', this.onS, { passive: true });
    window.addEventListener('resize', this.onS);
    this.onS();
  }
  componentWillUnmount() {
    clearTimeout(this.scrT); window.removeEventListener('scroll', this.onRail);
    clearInterval(this.tmW); clearInterval(this.tmF); clearInterval(this.tmB); clearTimeout(this.icT); window.removeEventListener('scroll', this.onIc);
    clearTimeout(this.kick);
    ['Pc','Hb','Ks','Ww','Rs'].forEach((k) => clearTimeout(this['ct' + k]));
    clearInterval(this.tm9);
    clearInterval(this.tm);
    clearInterval(this.tm2);
    clearInterval(this.tm3);
    clearInterval(this.tm4);
    clearInterval(this.tm8);
    clearInterval(this.tm7);
    clearInterval(this.tm5);
    clearInterval(this.tm6);
    window.removeEventListener('scroll', this.onS);
    window.removeEventListener('resize', this.onS);
  }
  renderVals() {
    const p = this.state.p || 0;
    const n = 6;
    const step = Math.min(n - 1, Math.floor(p * n));
    const P = [
      ['Building lists', 'Somewhere, there\'s a list of people you meant to message. It\'s still a spreadsheet.'],
      ['Researching accounts', 'Monday: "This week, I\'ll do outbound." Friday: same tab, still open.'],
      ['Chasing contacts', 'You\'ve rewritten the first line eleven times. It\'s still in drafts.'],
      ['Founder in every deal', 'Your pipeline shouldn\'t depend on you having a quiet week.'],
      ['Hiring resets the clock', 'A new SDR means a salary, a list, a script and three months before the first real meeting.'],
      ['Stack sits underused', 'The subscription is cheap. Your evenings aren\'t.']
    ];
    const probs = P.map(([t, d], k) => ({ t, d, op: k === step ? '1' : '0', y: k === step ? 0 : (k < step ? -14 : 14) }));
    const pcI = this.state.pc || 0;
    const pcards = P.map(([t, d], k) => {
      const c = { n: '0' + (k + 1), t, d, on: k === pcI ? 'on' : '', ex: k === pcI ? 'true' : 'false',
        go: () => { this.pcPause = Date.now() + 6000; if ((this.state.pc || 0) !== k) this.setState({ pc: k }); } };
      for (let j = 0; j < 6; j++) c['v' + j] = k === pcI && j === k;
      return c;
    });
    const v0 = {};
    ['Pc','Hb','Ks','Ww','Rs'].forEach((k) => { v0['cu' + k + 'X'] = this.state['cu' + k + 'X'] ?? 40; v0['cu' + k + 'Y'] = this.state['cu' + k + 'Y'] ?? 40; v0['cu' + k + 'C'] = this.state['cu' + k + 'C'] || ''; });
    v0.uxP = this.state.uxP || 0; v0.uxOn = this.state.uxOn ? 'on' : '';
    const v = {
      pcards, pcIn: () => { this.pcHover = true; }, pcOut: () => { this.pcHover = false; this.pcPause = Date.now() + 2500; },
      setPb: this.setPb, probs, num: '0' + (step + 1),
      segs: P.map((_, k) => ({ c: k === step ? 'c' : (k < step ? 'd' : '') })),
      draw: (1 - Math.min(1, 0.18 + (step + 1) / n * 0.82)).toFixed(3)
    };
    for (let k = 0; k < n; k++) v['b' + k] = k === step ? 'on cur' : (k < step ? 'on' : '');
    // ---- how it works ----
    const HS = [
      { t: 'Define', s: 'Your ICP, offer and target accounts', cell: [5, 0], path: [[4, 0]], blk: [0, 0], ex: [[0, 3], [1, 3]],
        h: 'We start with your business, your ICP and your offer.', d: 'Together we define who you sell to, what you offer and which accounts are worth winning, so every step after this is aimed at the right buyers.' },
      { t: 'Research', s: 'Accounts scored, decision-makers found', cell: [6, 1], path: [[5, 1]], blk: [1, 1], ex: [[1, 0], [2, 0], [0, 3]],
        h: 'Every account researched before we reach out.', d: 'AI agents score each account against your ICP, find the decision-makers and track the funding, hiring and leadership signals that make now the right time.' },
      { t: 'Outreach', s: 'Email and LinkedIn, written for each person', cell: [7, 3], path: [[4, 3], [5, 3], [6, 3]], blk: [0, 1], ex: [[2, 0], [3, 0], [3, 4]],
        h: 'Messages written for each account and each person.', d: 'Personalized email and LinkedIn outreach goes out at the right moment, and your dedicated SDRs review the conversations to keep the quality high.' },
      { t: 'Follow-up', s: 'Every reply answered, nothing goes cold', cell: [5, 4], path: [[4, 3], [4, 4]], blk: [1, 0], ex: [[0, 1], [0, 2], [2, 3]],
        h: 'Every reply answered. Every thread kept moving.', d: 'We follow up, answer questions and nurture interest until the buyer is ready to talk, so no promising conversation slips away.' },
      { t: 'Meeting', s: 'Booked on your calendar, with full context', cell: [1, 4], path: [], blk: [1, 1], ex: [[5, 2], [0, 1], [2, 4]],
        h: 'Qualified meetings, handed over with full context.', d: 'The meeting lands on your calendar with the account research and the conversation so far, ready for your team to close.' }
    ];
    const hs = this.state.hs || 0;
    const W = new Set();
    const S = HS[hs], [bx, by] = S.blk, [sx, sy] = S.cell;
    for (let c = bx; c < bx + 4; c++) for (let r = by; r < by + 3; r++) W.add(c + ',' + r);
    S.ex.concat(S.path, [S.cell]).forEach(([c, r]) => W.add(c + ',' + r));
    const isW = (c, r) => W.has(c + ',' + r);
    const R = 24, cells = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
      if ((c === 7 && r === 0) || (c === 7 && r === 4)) continue;
      const w = isW(c, r);
      const tl = w && !isW(c - 1, r) && !isW(c, r - 1) ? R : 0, tr = w && !isW(c + 1, r) && !isW(c, r - 1) ? R : 0;
      const br = w && !isW(c + 1, r) && !isW(c, r + 1) ? R : 0, bl = w && !isW(c - 1, r) && !isW(c, r + 1) ? R : 0;
      cells.push({ x: c * 166, y: r * 146, cls: w ? 'w' : '', dl: (Math.abs(c - sx) + Math.abs(r - sy)) * 55, r: w ? tl + 'px ' + tr + 'px ' + br + 'px ' + bl + 'px' : '50%' });
    }
    for (let k = 0; k < 5; k++) {
      v['kt' + k] = k === hs ? 'on' : ''; v['ktp' + k] = k === hs ? 'on' : '';
      v['ktg' + k] = () => { if ((this.state.hs || 0) !== k) { this.ktT = 0; this.setState({ hs: k, ktT: 0 }); } };
    }
    v.ktBg = 'b' + hs;
    { const t = this.state.ktT || 0, L = Math.ceil(this.KTY[hs].length / 2), END = L + 95;
      for (let k = 0; k < 5; k++) {
        const on = k === hs;
        v['ktc' + k] = on ? 'on' : '';
        v['kty' + k] = on ? this.KTY[k].slice(0, Math.min(t * 2, this.KTY[k].length)) : this.KTY[k];
        v['kcar' + k] = on && t <= L + 6 ? 'on' : '';
        const c = t - L;
        v['kc' + k] = !on || c < 8 ? '' : c < 32 ? 'go' : c < 37 ? 'click' : c < 60 ? 'go' : 'out';
        v['kd' + k] = !on ? '' : c >= 32 && c < 37 ? 'press' : c >= 35 ? 'done' : '';
        v['kts' + k] = on && c >= 40 ? 'on' : '';
      }
      for (let k = 0; k < 5; k++) v['ktW' + k] = k === hs ? Math.min(100, t / END * 100).toFixed(1) : (k < hs ? 0 : 0); }
    v.hcells = cells; v.hnum = '0' + (hs + 1); v.hbx = bx * 166; v.hby = by * 146;
    v.hwIn = () => { this.hwHover = true; };
    v.hwOut = () => { this.hwHover = false; this.hwPause = Date.now() + 2500; };
    v.setHw = this.setHw;
    v.hsteps = HS.map((x, k) => ({ k: k + 1, t: x.t, s: x.s, h: x.h, d: x.d, x: x.cell[0] * 166, yy: x.cell[1] * 146,
      c: k === hs ? 'on' : '', op: k === hs ? '1' : '0', y: k === hs ? 0 : (k < hs ? -16 : 16), b: k === hs ? 0 : 4,
      m: k === hs ? 'on' : (k < hs ? 'd' : ''),
      go: () => { if ((this.state.hs || 0) !== k) this.setState({ hs: k }); } }));

    const ssI = this.state.ss || 0;
    for (let k = 0; k < 5; k++) {
      const rel = (k - ssI + 5) % 5;
      v['sl' + k] = rel === 0 ? 'cur' : rel === 1 ? 'nx' : rel === 4 ? 'pv' : 'gone';
      v['sw' + k] = k === ssI ? 'on' : '';
      v['so' + k] = k === ssI ? '1' : '0';
      v['sy' + k] = k === ssI ? 0 : (k < ssI ? -14 : 14);
      v['sg' + k] = () => { this.slPause = Date.now() + 6000; if ((this.state.ss || 0) !== k) this.setState({ ss: k }); };
    }
    v.slIn = () => { this.slHover = true; };
    v.slOut = () => { this.slHover = false; this.slPause = Date.now() + 2500; };
    { const wq = this.state.wyq || 0, wn = this.state.wyn ?? 0, wa = !!this.state.wya;
      v.setWy = this.setWy; v.wyText = this.WYQ[wq].q.slice(0, wn); v.wyHead = this.WYQ[wq].a;
      v.wySend = wn >= this.WYQ[wq].q.length ? 'on' : ''; v.wyShow = wa ? 'on' : '';
      v.wyA0 = wq === 0; v.wyA1 = wq === 1; v.wyA2 = wq === 2;
      const hd = wn >= this.WYQ[wq].q.length ? (this.state.wyh || 0) : 0;
      v.wyPh = hd >= 175 ? 'pe' : (hd >= 90 ? 'p2' : (hd >= 44 ? 'pb' : (hd >= 12 ? 'p1' : (wn === 0 && this.state.wyz ? 'p0 z' : 'p0'))));
      v.wyThink = this.WYQ[wq].k; v.wyPhd = wn > 0 ? 'off' : '';
      for (let k = 0; k < 3; k++) v['wysr' + k] = this.WYQ[wq].t[k];
      v.wyShow = hd >= 92 && hd < 175 ? 'on' : ''; }
    { const wq = this.state.syq || 0, wn = this.state.syn ?? 0, wa = !!this.state.sya;
      v.setSy = this.setSy; v.syText = this.SYQ[wq].q.slice(0, wn); v.syHead = this.SYQ[wq].a;
      v.sySend = wn >= this.SYQ[wq].q.length ? 'on' : ''; v.syShow = wa ? 'on' : '';
      v.syA0 = wq === 0; v.syA1 = wq === 1; v.syA2 = wq === 2;
      const hd = wn >= this.SYQ[wq].q.length ? (this.state.syh || 0) : 0;
      v.syPh = hd >= 175 ? 'pe' : (hd >= 90 ? 'p2' : (hd >= 44 ? 'pb' : (hd >= 12 ? 'p1' : (wn === 0 && this.state.syz ? 'p0 z' : 'p0'))));
      v.syThink = this.SYQ[wq].k; v.syPhd = wn > 0 ? 'off' : '';
      for (let k = 0; k < 3; k++) v['sysr' + k] = this.SYQ[wq].t[k];
      v.syShow = hd >= 92 && hd < 175 ? 'on' : ''; }
    { const wq = this.state.qyq || 0, wn = this.state.qyn ?? 0, wa = !!this.state.qya;
      v.setQy = this.setQy; v.qyText = this.QYQ[wq].q.slice(0, wn); v.qyHead = this.QYQ[wq].a;
      v.qySend = wn >= this.QYQ[wq].q.length ? 'on' : ''; v.qyShow = wa ? 'on' : '';
      v.qyA0 = wq === 0; v.qyA1 = wq === 1; v.qyA2 = wq === 2;
      const hd = wn >= this.QYQ[wq].q.length ? (this.state.qyh || 0) : 0;
      v.qyPh = hd >= 175 ? 'pe' : (hd >= 90 ? 'p2' : (hd >= 44 ? 'pb' : (hd >= 12 ? 'p1' : (wn === 0 && this.state.qyz ? 'p0 z' : 'p0'))));
      v.qyThink = this.QYQ[wq].k; v.qyPhd = wn > 0 ? 'off' : '';
      for (let k = 0; k < 3; k++) v['qysr' + k] = this.QYQ[wq].t[k];
      v.qyShow = hd >= 92 && hd < 175 ? 'on' : ''; }
    { const AE = [ { who: '1 Founder', n: 1 }, { who: '3 AEs', n: 3 }, { who: '5 AEs', n: 5 }, { who: '10 AEs', n: 10 } ];
      const ai = this.state.ae ?? 1, t = AE[ai].n * 40, bh = 12 * AE[ai].n, ah = bh + 19 * AE[ai].n;
      v.aeWho = AE[ai].who; v.aeGain = ah - bh; v.aeBh = bh; v.aeAh = ah; v.aeB = 30; v.aeA = 77.5;
      v.aeR = -ai * 80; v.aeY = -ai * 80;
      const PER = [5, 3, 5, 4, 2];
      const MV = this.state.hbM ?? 0;
      let left = 0, ours = 0;
      for (let k = 0; k < 5; k++) {
        const on = !!(MV & (1 << k));
        v['hbm' + k] = on ? 'mv' : ''; v['hbp' + k] = on ? 'true' : 'false'; v['hbd' + k] = this.hbBulk ? k * 110 : 0;
        if (on) ours += PER[k] * AE[ai].n; else left += PER[k] * AE[ai].n;
        v['hbt' + k] = () => { this.hbBulk = false; this.hbPause = Date.now() + 9000; this.setState({ hbM: (this.state.hbM ?? 0) ^ (1 << k) }); };
      }
      v.hbLeft = left; v.hbOurs = ours; v.hbSell = 12 * AE[ai].n + ours;
      v.hbAllT = MV === 31 ? 'Reset the week' : 'Hand everything to SuprGTM';
      v.hbAll = () => { this.hbBulk = true; this.hbPause = Date.now() + 9000; this.setState({ hbM: (this.state.hbM ?? 0) === 31 ? 0 : 31 }); };
      v.hbIn = () => { this.hbHover = true; };
      v.hbOut = () => { this.hbHover = false; this.hbPause = Date.now() + 3000; };
      const DB = [[2,1,1,1,0,2,1],[1,1,2,1,0,2,1],[1,0,1,1,1,2,2],[1,1,1,0,1,1,3],[0,0,0,1,0,2,5]];
      const aft = !!this.state.wkA, hi = this.state.wkH ?? -1;
      const NM = ['Research', 'Signals', 'Outreach', 'Follow-ups', 'Meetings'];
      const DS = ['building and scoring the account list against your ICP', 'tracking funding, hiring and leadership changes', 'writing email and LinkedIn messages for each account', 'answering replies and keeping threads moving', 'booking calls and passing over context'];
      DB.forEach((row, d) => {
        const r = aft ? [0, 0, 0, 0, 0, row[5], 8 - row[5]] : row;
        r.forEach((x, k) => { v['wk' + d + '_' + k] = (x / 8 * 100).toFixed(2); });
        v['wkd' + d] = 8;
      });
      for (let k = 0; k < 7; k++) v['wkh' + k] = hi < 0 ? '' : (k === hi ? 'hi' : 'dim');
      for (let k = 0; k < 5; k++) {
        v['wkc' + k] = hi < 0 ? '' : (k === hi ? 'on' : 'dim');
        v['wkg' + k] = () => { this.wkPause = Date.now() + 6000; if ((this.state.wkH ?? -1) !== k) this.setState({ wkH: k }); };
      }
      v.wkIn = () => { this.wkHover = true; };
      v.wkOut = () => { this.wkHover = false; this.wkPause = Date.now() + 2500; if ((this.state.wkH ?? -1) !== -1) this.setState({ wkH: -1 }); };
      v.wkBefore = () => { this.wkPause = Date.now() + 8000; this.setState({ wkA: false }); };
      v.wkAfterF = () => { this.wkPause = Date.now() + 8000; this.setState({ wkA: true }); };
      v.wkT0 = aft ? '' : 'on'; v.wkT1 = aft ? 'on' : ''; v.wkPx = aft ? 100 : 0;
      v.wkSell = aft ? 31 : 12;
      v.wkTitle = aft ? 'With SuprGTM: outbound is off their week.' : 'Today: most of the week goes to outbound.';
      v.wkNote = hi >= 0
        ? NM[hi] + ' costs ' + AE[ai].who + ' ' + (PER[hi] * AE[ai].n) + 'h a week ' + DS[hi] + '. With SuprGTM, that is ' + (aft ? 'already off the calendar.' : 'handled by our team.')
        : (aft ? 'Research, signals, outreach, follow-ups and booking move to SuprGTM. ' + AE[ai].who + ' get ' + (19 * AE[ai].n) + 'h a week back for selling.' : 'Hover a task to see what it costs ' + AE[ai].who + ' each week. Switch to \"With SuprGTM\" to see the week we hand back.');
      for (let k = 0; k < 5; k++) { v['sh' + k] = PER[k] * AE[ai].n; v['slt' + k] = AE[ai].who + ', ' + (PER[k] * AE[ai].n) + 'h a week today'; }
      v.aeUp = () => { const x = this.state.ae ?? 1; if (x < 3) this.setState({ ae: x + 1 }); };
      v.aeDn = () => { const x = this.state.ae ?? 1; if (x > 0) this.setState({ ae: x - 1 }); }; }
    { const rc = this.state.rc || 0; v.setRs = this.setRs;
      for (let k = 0; k < 5; k++) {
        const on = k === rc ? 'on' : '';
        v['rsa' + k] = on; v['rsp' + k] = on; v['rst' + k] = on; v['rsc' + k] = on;
        v['rsg' + k] = () => { this.rsPause = Date.now() + 9000; if ((this.state.rc || 0) !== k) this.setState({ rc: k }); };
      }
      v.rsIn = () => { this.rsHover = true; }; v.rsOut = () => { this.rsHover = false; this.rsPause = Date.now() + 2500; }; }
    { const wc = this.state.wc ?? 0; v.setWw = this.setWw;
      for (let k = 0; k < 4; k++) {
        const d = k - wc;
        v['wwc' + k] = d === 0 ? 'c0' : (d > 0 ? 'r' + d : 'l' + (-d));
        v['wwt' + k] = d === 0 ? 'on' : ''; v['bwa' + k] = d === 0 ? 'true' : 'false'; v['wwl' + k] = d === 0 ? 'on' : '';
        v['wwg' + k] = () => { this.wwPause = Date.now() + 9000; this.wwTick = 0; if ((this.state.wc ?? 0) !== k) this.setState({ wc: k }); };
      }
      v.wwIn = () => { this.wwHover = true; }; v.wwOut = () => { this.wwHover = false; this.wwPause = Date.now() + 2000; }; }
    const q = this.state.q ?? 1;
    v.setSo = this.setSo;
    const sg = (a, b) => (1 - Math.min(1, Math.max(0, (q - a) / (b - a)))).toFixed(4);
    v.w1 = sg(0.0, 0.2); v.w2 = sg(0.22, 0.45); v.w3 = sg(0.5, 0.6); v.w4 = sg(0.62, 0.92);
    const AC = [
      { name: 'Northstar Cloud', fit: 94, role: 'VP Sales', signal: 'Northstar raised a Series B', when: 'Thu, 3:00 PM' },
      { name: 'Brightwave Labs', fit: 91, role: 'Head of Revenue', signal: 'Brightwave hired a new Head of Revenue', when: 'Mon, 11:30 AM' },
      { name: 'Kestrel Systems', fit: 88, role: 'CRO', signal: 'Kestrel is hiring 6 account executives', when: 'Wed, 4:00 PM' }
    ];
    const rmv = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = rmv ? 6 : (this.state.st || 0);
    const ph = st % 7, ai = Math.floor(st / 7) % 3;
    const ac = AC[ai];
    const segOf = [0, 1, 2, 2, 2, 3, 4], cardOf = [0, 1, 2, 2, 2, 3, 3];
    const drawn = q >= 0.9;
    [0.2, 0.44, 0.46, 0.6].forEach((t, k) => { v['c' + k] = (q >= t ? 'on' : '') + (drawn && cardOf[ph] === k ? ' cur' : ''); });
    for (let k = 0; k < 5; k++) v['h' + k] = drawn && segOf[ph] === k ? 'on' : '';
    v.ac = ac; v.acn = ai + 1;
    v.accs = AC.map((_, k) => ({ c: k <= ai ? 'on' : '' }));
    v.k0 = ph >= 2 ? 'y' : ''; v.k1 = ph >= 3 ? 'y' : ''; v.k2 = ph >= 4 ? 'y' : '';
    v.booked = ph >= 5; v.waiting = ph < 5;
    const jump = (p) => () => { this.pauseUntil = Date.now() + 9000; this.setState({ st: ai * 7 + p }); };
    [0, 1, 2, 5].forEach((p, k) => { v['go' + k] = jump(p); });
    const SN = [['Research', 0, [0]], ['Signals', 1, [1]], ['Outreach', 2, [2, 3, 4]], ['Meeting', 5, [5, 6]]];
    const cur = SN.findIndex((x) => x[2].includes(ph));
    v.steps = SN.map((x, k) => ({ t: x[0], n: '0' + (k + 1), go: jump(x[1]), d: (x[2].length * 0.9) + 's', c: k === cur ? 'cur' : (k < cur ? 'done' : '') }));

    { const hs = this.state.hs || 0, t = this.state.ktT || 0;
      for (let k = 0; k < 5; k++) {
        v['ksn' + k] = k === hs ? 'on' : ''; v['ksb' + k] = k === hs ? 'on' : '';
        v['ksw' + k] = k === hs ? Math.min(100, t / 125 * 100).toFixed(1) : (k < hs ? 0 : 0);
        v['ksg' + k] = () => { if ((this.state.hs || 0) !== k) { this.ktT = 0; this.setState({ hs: k, ktT: 0 }); } };
      }
      v.ksSt = [[2, 'st1'], [12, 'st2'], [22, 'st3'], [64, 'st4'], [80, 'st5']].filter(([s]) => t >= s).map(([, c]) => c).join(' ');
    }
    // FAQ
    const FQ = [
      ['We tried an agency. It was bad.', 'Then bring the worst meeting they booked. We\'ll show you which of our four checks it fails, and why it would never have reached your calendar.'],
      ['Will you burn our name?', 'You see the message first. If you wouldn\'t send it, we won\'t either. Sending runs from separate, warmed domains with daily caps, never your main one.'],
      ['Why not just use Clay?', 'You can. Who on your team will run it on a busy Wednesday? We use tools like it every day, so you don\'t have to.'],
      ['How many meetings will I get?', 'We\'d be guessing before we\'ve seen your market. Ask us at the end of the first call, when we\'ve looked at your accounts.'],
      ['What if nobody replies?', 'We\'ll tell you, and show you what we\'re changing. You get the numbers every week, good or bad.'],
      ['Which channels do you use?', 'Email from Gmail or Outlook, LinkedIn connection requests and messages, browser calls in India, the US and the UAE, and two-way SMS in the US. We use the channel each buyer actually answers.'],
      ['Is this a tool or a service?', 'A service, run on our own platform. You get meetings, briefs and a weekly report, and you can look inside any time to see every email, message and call.']
    ];
    const fq = this.state.fq ?? 0;
    v.faqs = FQ.map(([q, a], k) => ({ q, a, c: fq === k ? 'on' : '', ex: fq === k ? 'true' : 'false', go: () => { this.fqPause = Date.now() + 12000; this.setState({ fq: fq === k ? -1 : k }); } }));
    // Booking
    const MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const DN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const isAv = (d) => d > today && d.getDay() > 0 && d.getDay() < 6;
    let base = new Date(today.getFullYear(), today.getMonth(), 1);
    { let left = 0; const last = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
      for (let i = today.getDate() + 1; i <= last; i++) if (isAv(new Date(base.getFullYear(), base.getMonth(), i))) left++;
      if (left < 6) base = new Date(base.getFullYear(), base.getMonth() + 1, 1); }
    const bm = this.state.bkM || 0;
    const mo = new Date(base.getFullYear(), base.getMonth() + bm, 1);
    v.bkMonth = MN[mo.getMonth()]; v.bkYear = mo.getFullYear();
    v.bkPrevC = bm <= 0 ? 'off' : ''; v.bkNextC = bm >= 2 ? 'off' : '';
    v.bkPrev = () => this.setState({ bkM: Math.max(0, bm - 1) });
    v.bkNext = () => this.setState({ bkM: Math.min(2, bm + 1) });
    const dim = new Date(mo.getFullYear(), mo.getMonth() + 1, 0).getDate();
    let firstAv = null;
    for (let i = 1; i <= dim; i++) { const d = new Date(mo.getFullYear(), mo.getMonth(), i); if (isAv(d)) { firstAv = i; break; } }
    const selKey = this.state.bkSel; const keyOf = (d) => d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
    let selD = null;
    if (selKey) { const [y, m, dd] = selKey.split('-').map(Number); if (y === mo.getFullYear() && m === mo.getMonth()) selD = dd; }
    if (selD == null && !selKey && firstAv) selD = firstAv;
    const bkCells = [];
    for (let i = 0; i < mo.getDay(); i++) bkCells.push({ d: '', c: 'empty', go: () => {}, l: '', ti: '-1', sel: false });
    for (let i = 1; i <= dim; i++) {
      const d = new Date(mo.getFullYear(), mo.getMonth(), i); const av = isAv(d); const s = av && i === selD;
      bkCells.push({ d: String(i), sel: s, ti: av ? '0' : '-1', l: DN[d.getDay()] + ' ' + MN[d.getMonth()] + ' ' + i + (av ? '' : ', unavailable'),
        c: (av ? 'av' : '') + (s ? ' sel' : '') + (d.getTime() === today.getTime() ? ' td' : ''),
        go: av ? () => { this.bkTouched = true; this.setState({ bkSel: keyOf(d), bkT: -1, bkDone: false }); } : () => {} });
    }
    v.bkDays = bkCells;
    const bstep = this.state.bkStep || 'pick';
    v.bkHasDay = selD != null; v.bkPick = bstep === 'pick'; v.bkForm = bstep === 'form'; v.bkFin = bstep === 'done';
    const SI = { pick: 0, form: 1, done: 2 }[bstep];
    for (let k = 0; k < 3; k++) v['bks' + k] = k === SI ? 'on' : (k < SI ? 'dn' : '');
    v.bkAt = this.state.bkDoneAt || '';
    v.bkBack = () => this.setState({ bkStep: 'pick', bkEN: '', bkEE: '' });
    v.bkGC = this.state.bkG ? 'on' : ''; v.bkGT = this.state.bkG ? 'Google Calendar connected' : 'Continue with Google';
    v.bkGoog = () => this.setState({ bkG: !this.state.bkG });
    const SZ = ['1-5', '6-20', '21-50', '50+']; const zs = this.state.bkZ ?? -1;
    v.bkSizes = SZ.map((t, k) => ({ t, c: zs === k ? 'on' : '', p: zs === k ? 'true' : 'false', go: () => this.setState({ bkZ: k }) }));
    v.bkEN = this.state.bkEN || ''; v.bkEE = this.state.bkEE || '';
    v.bkSubmit = (e) => {
      const el = (e && e.currentTarget && e.currentTarget.closest) ? e.currentTarget.closest('.bkform') : document.querySelector('.bkform'); const g = (n) => (el && el.querySelector('[name="' + n + '"]') ? el.querySelector('[name="' + n + '"]').value.trim() : '');
      const nm = g('name'), em = g('email');
      const eN = nm ? '' : 'Please add your name.';
      const eE = !em ? 'Please add your work email.' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) ? '' : 'That email doesn\'t look right.');
      if (eN || eE) { this.setState({ bkEN: eN, bkEE: eE }); return; }
      this.setState({ bkStep: 'done', bkName: nm, bkMailV: em, bkEN: '', bkEE: '' });
    };
    v.bkFirst = (this.state.bkName || '').split(' ')[0] || 'there'; v.bkMail = this.state.bkMailV || '';
    const h24 = !!this.state.bk24;
    v.bk12 = h24 ? '' : 'on'; v.bk24 = h24 ? 'on' : '';
    v.bkSet12 = () => this.setState({ bk24: false }); v.bkSet24 = () => this.setState({ bk24: true });
    const SL = [[10,0],[10,30],[11,0],[11,30],[14,0],[14,30],[15,0],[16,0],[16,30],[17,30]];
    const fmt = (hh, mm) => h24 ? String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') : ((hh % 12) || 12) + ':' + String(mm).padStart(2, '0') + (hh < 12 ? 'am' : 'pm');
    const bt = this.state.bkT ?? -1;
    if (selD != null) {
      const sd = new Date(mo.getFullYear(), mo.getMonth(), selD);
      v.bkDayLabel = DN[sd.getDay()] + ' ' + selD + (selD % 10 === 1 && selD !== 11 ? 'st' : selD % 10 === 2 && selD !== 12 ? 'nd' : selD % 10 === 3 && selD !== 13 ? 'rd' : 'th');
      const skip = (selD * 7) % SL.length;
      v.bkTimes = SL.filter((_, k) => k !== skip && k !== (skip + 4) % SL.length).map(([hh, mm], k) => ({ t: fmt(hh, mm), c: bt === k ? 'on' : '', ti: bt === k ? '0' : '-1',
        go: () => { this.bkTouched = true; this.setState({ bkT: bt === k ? -1 : k }); },
        ok: () => this.setState({ bkStep: 'form', bkDoneAt: DN[sd.getDay()] + ', ' + MN[sd.getMonth()].slice(0, 3) + ' ' + selD + ', ' + fmt(hh, mm) + ' IST' }) }));
    } else { v.bkDayLabel = ''; v.bkTimes = []; }
    v.bkDoneText = this.state.bkDoneAt || '';
    v.bkReset = () => this.setState({ bkStep: 'pick', bkT: -1 });
    // Footer clock
    try { v.ftTime = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).toLowerCase(); } catch (e) { v.ftTime = ''; }
    v0.ksSeen = this.state.ksSeen ? 'seen' : ''; v0.ftSeen = this.state.ftSeen ? 'seen' : ''; v0.setFt = this.setFt; v0.wySeen = this.state.wySeen ? 'seen' : ''; v0.sySeen = this.state.sySeen ? 'seen' : ''; v0.qySeen = this.state.qySeen ? 'seen' : '';
    v0.rsPc = 'p' + ((this.state.rc || 0) % 2) + (this.rsPause && Date.now() < this.rsPause ? ' hold' : '');
    { const CS = [
        ['Client Name 1', 'Cybersecurity SaaS, US, Series B', 'AEs spent half their week manually researching security accounts and CISOs.', 'Signal-led CISO targeting, verified enrichment, Social Intelligence outreach and pre-call briefs.', 'How a security SaaS team gave its AEs their research hours back'],
        ['Client Name 2', 'HR Software, Spain, Seed', 'The founder was the only one selling and had no time left to build pipeline.', "Founder-led outbound built from closed-won deals, with demos booked straight onto the founder's calendar.", 'How a seed-stage founder got out of prospecting and back to closing'],
        ['Client Name 3', 'EdTech, UK, Series A', 'An agency sent volume, but the meetings were with the wrong people.', 'Rebuilt the ICP around heads of L&D, signal-based timing and SDR-reviewed messaging.', 'From agency volume to meetings with the right buyers'],
        ['Client Name 4', 'CRM / SaaS, Germany, Series B', 'New AEs took a full quarter to ramp before they had any pipeline.', 'Booked meetings for new AEs from week one, each with a full account brief.', 'New AEs with booked meetings from their first week'],
        ['Client Name 5', 'IT Services, UAE, Growth', 'Cold outreach was burning domains and reply rates kept falling.', 'Domain warm-up and volume caps, personalised sequences and the 5-point meeting check.', 'Rebuilding outbound without burning another domain']];
      const ci = this.state.cs ?? -1, c = CS[Math.max(0, ci)];
      v0.csOn = ci >= 0 ? 'on' : ''; v0.csName = c[0]; v0.csSeg = c[1]; v0.csCh = c[2]; v0.csDid = c[3]; v0.csHead = c[4];
      for (let k = 0; k < 5; k++) v0['csO' + k] = () => { this.rsPause = Date.now() + 15000; this.setState({ cs: k }); };
      v0.csClose = () => this.setState({ cs: -1 });
      v0.csPrev = () => this.setState({ cs: (Math.max(0, ci) + 4) % 5 }); v0.csNext = () => this.setState({ cs: (Math.max(0, ci) + 1) % 5 });
      v0.csBook = () => { this.setState({ cs: -1 }); const b = document.getElementById('book'); if (b) b.scrollIntoView({ behavior: 'smooth' }); };
      // intro cursor / chat
      v0.icX = this.state.icX ?? -200; v0.icY = this.state.icY ?? -200;
      v0.icMode = (this.state.icChat ? 'chat' : (this.state.icX != null ? 'intro' : '')) + (this.state.chatOpen ? ' open' : '');
      v0.chatOn = this.state.chatOpen ? 'on' : '';
      v0.chatToggle = () => this.setState({ chatOpen: !this.state.chatOpen });
      const A = {
        'How does pricing work?': 'It depends on your target volume and markets. We scope it on a 30-minute call and you get a fixed monthly price, no long lock-in.',
        'How fast do we see meetings?': 'Onboarding takes about a week. Most teams see their first qualified meetings within two to three weeks.',
        'What do you need from us?': 'A 45-minute onboarding call, your best closed-won examples, calendar access for your AEs and someone to approve messaging.',
        'Book a call': 'Great. Taking you to the booking calendar now.'
      };
      const msgs = this.state.chatMsgs || [{ w: 'b', t: 'Hi, I am the SuprGTM assistant. What would you like to know?' }];
      v0.chatMsgs = msgs;
      v0.chatQs = Object.keys(A).map((t) => ({ t, go: () => { this.setState({ chatMsgs: [...msgs, { w: 'u', t }, { w: 'b', t: A[t] }] }); if (t === 'Book a call') setTimeout(() => { const b = document.getElementById('book'); if (b) b.scrollIntoView({ behavior: 'smooth' }); }, 600); } }));
      v0.fqIn = () => { this.fqHover = true; }; v0.fqOut = () => { this.fqHover = false; };
      ['Fq', 'Bk'].forEach((k) => { v0['cu' + k + 'X'] = this.state['cu' + k + 'X'] ?? 40; v0['cu' + k + 'Y'] = this.state['cu' + k + 'Y'] ?? 40; v0['cu' + k + 'C'] = this.state['cu' + k + 'C'] || ''; });
    }
    ['Pc','Hb','Ks','Ww','Rs','Fq','Bk','Wy'].forEach((k) => { v0['stop' + k] = () => this.stopDemo(k); });
    { const t = this.state.wyT || 0; for (let k = 0; k < 3; k++) { v0['wyp' + k] = k === t ? 'on' : ''; v0['wyt' + k] = k === t ? 'on' : ''; v0['wya' + k] = k === t ? 'true' : 'false'; v0['wyg' + k] = () => this.setState({ wyT: k }); } }
    v0.cuWyX = this.state.cuWyX ?? 40; v0.cuWyY = this.state.cuWyY ?? 20; v0.cuWyC = this.state.cuWyC || '';
    if (this.state.scr) Object.keys(v0).forEach((k) => { if (/^cu[A-Z][a-z]C$/.test(k) && v0[k]) v0[k] += ' scr'; });
    { const CAP = ['You\'ll need a salary, a list, a script and a manager. The manager is you.', 'Ask how many of those meetings you\'d take again.', 'The subscription is cheap. Your evenings aren\'t.', 'We do it every week, and you meet the ones worth meeting.']; v0.wwCap = CAP[(this.state.wc ?? 0) % 4]; }
    { const sd = !!this.state.smpDone; v0.smpForm = !sd; v0.smpDone = sd; v0.smpCo = this.state.smpCo || ''; v0.smpEm = this.state.smpEm || ''; v0.smpErr = this.state.smpErr || '';
      v0.smpGo = (e) => { const f = e.currentTarget.closest('.smpf'); if (!f) return; const co = (f.querySelector('[name=co]').value || '').trim(); const em = (f.querySelector('[name=em]').value || '').trim();
        if (co.length < 3) return this.setState({ smpErr: 'Add the company name or website.' });
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return this.setState({ smpErr: 'Add a work email we can send the sample to.' });
        this.setState({ smpDone: true, smpCo: co, smpEm: em, smpErr: '' }); }; }
    { const ra = this.state.rail ?? -1; v0.railOn = ra >= 0 ? 'on' : ''; v0.railItems = (this.CH || []).map(([id, t], i) => ({ href: '#' + id, t, on: i === ra ? 'on' : (i < ra ? 'past' : '') })); }
    Object.assign(v, v0); v.setBkF = this.setBkF;
    return v;
  }
  render() {
    return template.call(this, this.renderVals());
  }
}
