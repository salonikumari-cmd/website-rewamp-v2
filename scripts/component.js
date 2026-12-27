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
    { q: '[AGENT-04] Cross-index 48-signal intent tensor across ICP universe; rank verified C-suite triggers.', a: 'Top verified accounts queued', t: ['48-Signal Intent Tensor', 'Off-DB Footprint Graph', 'Closed-Won Memory Matrix'], k: 'Executing 14-agent market graph' },
    { q: '[AGENT-09] Synthesize 1:1 CISO hook from live SOC 2 post + AWS hiring surge; route to Strategist QA.', a: '1:1 draft cleared by Strategist', t: ['Executive Social Graph', 'Waterfall Authority Check', 'Brand-Voice Guardrail'], k: 'Synthesizing signal-led hook' },
    { q: '[AGENT-14] Audit 7-day qualified calendar handoffs across isolated domains, LinkedIn & phone pods.', a: '7-day verified pipeline audit', t: ['Calendar & CRM Sync', '5-Point Gate Logs', 'Deliverability Shield'], k: 'Aggregating verified outcomes' }
  ];
  SYQ = [
    { q: '[SIGNAL-02] Aegis FinTech ($32M Series B + 6 open AE roles). Compute convergence & authority score.', a: 'Convergence 95/100 · High urgency', t: ['Capital & Growth Graph', 'AE Hiring Velocity', 'ICP Memory Weights'], k: 'Scoring multi-signal convergence' },
    { q: '[SIGNAL-07] Poll live executive & operational shifts across 1,240 locked target accounts (24h delta).', a: '4 high-urgency triggers isolated', t: ['Leadership & C-Suite Moves', 'Branch & Geo Expansion', 'Hiring Surge Telemetry'], k: 'Polling 48-signal account graph' },
    { q: '[BRIEF-11] Compile 5-Point AE Pre-Call Intelligence Brief for Thursday 3:00 PM Aegis FinTech call.', a: '5-Point AE Brief synced to Calendar', t: ['Deep Account Dossier', 'Multi-Touch Thread Log', 'Closer Opening Strategy'], k: 'Compiling AE Pre-Call Brief' }
  ];
  QYQ = [
    { q: '[GATE-05] Audit Elena Rostova (VP Sales, Aegis FinTech) reply against 5-point qualification matrix.', a: '5 of 5 gates cleared — Booked', t: ['Authority & Budget Graph', 'Trigger & Timing Audit', 'Calendar Confirmation'], k: 'Running 5-gate qualification audit' },
    { q: '[GATE-05] Audit inbound reply from junior analyst (no budget authority, Q4 next year timeline).', a: '3 of 5 gates — Blocked from AE calendar', t: ['Role & Sign-Off Check', 'Budget Window Verify', 'Anti-Junk Filter'], k: 'Filtering non-buyer curiosity call' },
    { q: '[SHIELD-03] Run pre-dispatch domain isolation, reputation circuit-breaker & strategist sign-off check.', a: 'Brand-safety shield: 100% clear', t: ['Isolated Secondary Domain', 'Reputation Circuit-Breaker', 'Senior Strategist Sign-Off'], k: 'Verifying domain-safety guardrails' }
  ];
  KTY = ["Your best closed-won deals came from Series A-C SaaS companies with a sales team of 5-40. We weighted funding and hiring signals higher, and excluded agencies and companies under 50 people.", "Ramp the 4 new AEs with booked meetings from week one, instead of a quarter of cold prospecting.", "We run outbound for teams like yours and put qualified meetings on new reps\' calendars from day one. Open to a 20-minute call next week?", "Maya is asking about cost after opening the case study twice. We share the pilot structure without a number and propose a short call, since pricing depends on target volume.", "Budget owner confirmed. Hiring 4 AEs this quarter and wants outbound running before they start. Current process is manual, with no SDR team in place."];
  componentDidMount() {
    this.lastScroll = 0; this.idle = () => Date.now() - this.lastScroll > 700;
    this.stopD = {}; this.seenD = {}; this.hintTimers = {};
    const HINT_KEYS = ['Pc', 'Ww', 'Hb', 'Ks', 'Wy', 'Rs', 'Fq', 'Bk'];
    const getHintTarget = (key, vh) => {
      const M = {
        Pc: () => [this.pb && this.pb.querySelector('.pcrow'), '.pccard', 1],
        Ww: () => [this.ww && this.ww.querySelector('.wwstage'), '.wwtab', 1],
        Hb: () => [this.so && this.so.querySelector('.hbgrid'), '.hbcard', 0],
        Ks: () => [this.hw && this.hw.querySelector('.ksgrid'), '.ksn', 1],
        Wy: () => [document.querySelector('.wyxtabs'), '.wyxt', 1],
        Rs: () => [this.rs, '.rspin', 1],
        Fq: () => [document.querySelector('.fqlist'), '.fqq', 1],
        Bk: () => [document.querySelector('.bkpick'), '.bkd.av', 1]
      };
      const [cont, sel, idx] = M[key]();
      if (!cont) return [null, null];
      const list = Array.from(cont.querySelectorAll(sel));
      if (!list.length) return [null, null];
      const inView = (el) => {
        if (!el) return false;
        const tr = el.getBoundingClientRect();
        if (!tr.width || !tr.height) return false;
        const cy = tr.top + Math.min(tr.height * 0.58, tr.height - 10);
        return cy >= 60 && cy <= vh * 0.9;
      };
      const pref = list[idx] || list[0];
      if (inView(pref)) return [cont, pref];
      const vis = list.find(inView);
      return [cont, vis || null];
    };
    this.clearHintTimers = (k) => {
      (this.hintTimers[k] || []).forEach((id) => clearTimeout(id));
      this.hintTimers[k] = [];
    };
    this.stopDemo = (k) => {
      this.clearHintTimers(k);
      if (this.stopD[k] && this.state['cu' + k + 'C'] === 'off') return;
      this.stopD[k] = true;
      this.setState({ ['cu' + k + 'C']: 'off' });
    };
    this.showOnceHint = (key, cont, el) => {
      if (!cont || !el || this.stopD[key]) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const c = cont.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (!r.width) return;
      const tx = Math.round(r.left - c.left + Math.min(r.width * 0.62, r.width - 18));
      const ty = Math.round(r.top - c.top + Math.min(r.height * 0.58, r.height - 10));
      this.setState({
        ['cu' + key + 'X']: tx + 22,
        ['cu' + key + 'Y']: ty + 18,
        ['cu' + key + 'C']: 'on snap'
      });
      const t1 = setTimeout(() => {
        if (this.stopD[key]) return;
        this.setState({
          ['cu' + key + 'X']: tx,
          ['cu' + key + 'Y']: ty,
          ['cu' + key + 'C']: 'on move'
        });
      }, 35);
      const t2 = setTimeout(() => {
        if (this.stopD[key]) return;
        this.setState({ ['cu' + key + 'C']: 'on move c1' });
      }, 360);
      const t3 = setTimeout(() => {
        this.stopDemo(key);
      }, 1500);
      this.hintTimers[key] = [t1, t2, t3];
    };
    this.checkHints = () => {
      const vh = window.innerHeight;
      HINT_KEYS.forEach((k) => {
        if (this.seenD[k] || this.stopD[k]) return;
        const [cont, el] = getHintTarget(k, vh);
        if (!cont || !el) return;
        this.seenD[k] = true;
        this.showOnceHint(k, cont, el);
      });
    };
    this.tm9 = setInterval(() => this.setState({ clk: Date.now() }), 20000);
    this.onS = () => {
      this.lastScroll = Date.now();
      { const de = document.documentElement; const sy = window.scrollY || de.scrollTop || 0; const mx = Math.max(1, de.scrollHeight - window.innerHeight);
        const uxP = Math.round(sy / mx * 1000) / 10, uxOn = sy > 700;
        if (Math.abs(uxP - (this.state.uxP || 0)) > 0.4 || uxOn !== !!this.state.uxOn) this.setState({ uxP, uxOn }); }
      this.checkHints();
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
      const hold = this.ksTouched || !this.idle();
      if (hold && this.ktT >= 100) return;
      this.ktT++;
      if (this.ktT >= END) { this.ktT = 0; this.setState({ hs: (hs + 1) % 5, ktT: 0 }); return; }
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
    this.icPos = () => { const b = document.querySelector('nav.up .btn'); if (b) { const r = b.getBoundingClientRect(); this.setState({ icX: Math.round(r.left + r.width * 0.32 - 12), icY: Math.round(r.bottom - 14 - 8) }); } };
    this.onIc = () => { const y = window.scrollY || document.documentElement.scrollTop || 0; const c = y > 160; if (c !== !!this.state.icChat) this.setState({ icChat: c }); };
    this.onKey = (e) => { if (e.key === 'Escape' && this.state.mobOpen) this.setState({ mobOpen: false }); };
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('scroll', this.onIc, { passive: true });
    window.addEventListener('scroll', this.onS, { passive: true });
    window.addEventListener('resize', this.onS);
    this.onS();
  }
  componentWillUnmount() {
    window.removeEventListener('keydown', this.onKey);
    clearTimeout(this.icT); window.removeEventListener('scroll', this.onIc);
    ['Pc', 'Ww', 'Hb', 'Ks', 'Wy', 'Rs', 'Fq', 'Bk'].forEach((k) => this.clearHintTimers && this.clearHintTimers(k));
    clearInterval(this.tm9);
    clearInterval(this.tm2);
    clearInterval(this.tm4);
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
      { name: 'Vanguard Security', fit: 95, role: 'CISO', signal: 'Vanguard posted SOC 2 audit push', when: 'Thu, 3:00 PM' },
      { name: 'MedCore Clinics', fit: 92, role: 'Founder & MD', signal: 'MedCore opened 4 new UAE branches', when: 'Mon, 11:30 AM' },
      { name: 'Aegis FinTech', fit: 90, role: 'VP Sales', signal: 'Aegis is hiring 6 enterprise AEs', when: 'Wed, 4:00 PM' }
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
        v['ksg' + k] = () => { this.ksTouched = true; if ((this.state.hs || 0) !== k) { this.ktT = 0; this.setState({ hs: k, ktT: 0 }); } };
      }
      v.ksSt = [[2, 'st1'], [12, 'st2'], [22, 'st3'], [64, 'st4'], [80, 'st5']].filter(([s]) => t >= s).map(([, c]) => c).join(' ');
    }
    // FAQ
    const FQ = [
      ['We tried an agency. It was bad.', 'Bring the worst meeting they booked. We\'ll show you which of our 5 qualification checks it fails, and why our gatekeeper blocks non-buyers before they ever touch your calendar.'],
      ['Will you burn our domain or brand name?', 'Never. You approve the brand voice first, and all outreach runs on isolated, warmed secondary domains with strict pacing guardrails—your primary corporate domain is never touched.'],
      ['Why not just buy Clay or an AI SDR tool?', 'Software still needs a GTM engineer to architect, prompt, clean lists, and manage replies every Wednesday. SuprGTM sells outcomes, not software—our operators and internal multi-agent engine run the whole loop for you.'],
      ['How many meetings will we get?', 'We don\'t guess before inspecting your TAM. On our 30-minute call, we pull live signal density in your market and give you an honest monthly forecast.'],
      ['What if a segment underperforms?', 'You see real numbers every week—never vanity open rates—along with the exact signal and angle adjustments our GTM strategists are deploying next.'],
      ['Which channels do you use to reach buyers?', 'Coordinated 1-to-1 Email, executive LinkedIn engagement, and direct phone outreach across global B2B markets—meeting each decision-maker on the channel they actually answer.'],
      ['Is SuprGTM a software tool or a managed service?', '100% managed service. Our proprietary multi-agent AI workforce and senior GTM operators run everything behind the scenes; you receive confirmed decision-maker meetings, 5-point Pre-Call Briefs, and CRM updates.']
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
    v0.rsPc = 'hold';
    { const CS = [
        { code: 'CS', name: 'Enterprise Cybersecurity Platform', seg: 'InfoSec SaaS · US · Series B (400+ team)', buyers: 'CISOs, CTOs & VPs of InfoSec', m1: '16', m2: '6 days', ch: 'Senior Account Executives spent 18+ hours a week manually researching security accounts and hunting CISO contact details instead of closing active evaluations.', did: 'Deployed SOC 2 & cloud-security hiring signal detection, multi-source waterfall verification, 1:1 Social Intelligence outreach, and 5-point AE Pre-Call Briefs.', head: 'How a Series B security platform gave its closers 18 selling hours back every week', quote: 'Our AEs stopped building spreadsheets and started walking into briefed CISO discovery calls within two weeks of kickoff.', role: 'VP of Enterprise Sales' },
        { code: 'HC', name: 'Multi-Location Healthcare SaaS', seg: 'Clinic Operations Platform · UAE & India', buyers: '20+ Location Clinic Founders & COOs', m1: '19', m2: '5 days', ch: 'Standard B2B databases completely missed multi-branch dental, aesthetics, and clinic groups expanding across Dubai, Abu Dhabi, and Tier-1 Indian cities.', did: 'Custom off-database branch-footprint agents mapped 100+ verified 20-location clinic chains and booked founder-level calls straight onto the CEO\'s calendar.', head: 'Mapping off-database 20+ location healthcare groups standard tools missed', quote: 'SuprGTM found and booked multi-branch clinic founders we couldn\'t even locate on Apollo—with zero software for our team to run.', role: 'Founder & CEO' },
        { code: 'ET', name: 'Institutional EdTech Platform', seg: 'Curriculum & Campus Tech · UK · Series A', buyers: 'Multi-Campus Principals & Academic Heads', m1: '14', m2: '7 days', ch: 'A previous volume agency blasted thousands of generic templates that booked junior staff with zero purchasing authority.', did: 'Rebuilt ICP architecture around multi-campus school groups, timed outreach to academic rollout windows, and enforced strict 5-point authority checks.', head: 'Replacing agency email volume with confirmed multi-campus decision-makers', quote: 'Every call SuprGTM put on our calendar was an actual campus decision-maker who knew why we were meeting.', role: 'Co-Founder & CEO' },
        { code: 'RS', name: 'B2B Revenue & CRM Platform', seg: 'Enterprise SaaS · Europe · Series B', buyers: 'CROs, VPs of Sales & Heads of RevOps', m1: '21', m2: '6 days', ch: 'Newly hired enterprise AEs took a full quarter of cold prospecting before building meaningful pipeline coverage.', did: 'Plugged managed signal-led outbound directly into new AE calendars from week two, handing off every meeting with a complete 5-Point Pre-Call Brief.', head: 'Ramping new enterprise AEs with briefed VP & CRO demos from week two', quote: 'New reps walked into qualified revenue-leader conversations in their second week instead of spending Q1 cold-prospecting.', role: 'Chief Revenue Officer' },
        { code: 'IT', name: 'Cloud & Enterprise IT Consultancy', seg: 'Cloud Modernization · UAE & UK · 300+ team', buyers: 'CIOs, VPs of Engineering & Managing Directors', m1: '15', m2: '7 days', ch: 'In-house DIY AI outreach experiments risked domain deliverability and entered enterprise deals too late after public RFPs were already locked.', did: 'Provisioned isolated warm domains, tracked regional hub launches & legacy ERP migration signals, and booked pre-RFP CIO discovery calls.', head: 'Entering enterprise CIO calendars weeks before crowded public RFPs open', quote: 'Our primary domain stayed 100% protected while our practice leads met CIOs weeks ahead of formal RFP cycles.', role: 'Managing Director' }
      ];
      const ci = this.state.cs ?? -1, c = CS[Math.max(0, ci)];
      v0.csOn = ci >= 0 ? 'on' : ''; v0.csCode = c.code; v0.csName = c.name; v0.csSeg = c.seg; v0.csBuyers = c.buyers; v0.csM1 = c.m1; v0.csM2 = c.m2; v0.csCh = c.ch; v0.csDid = c.did; v0.csHead = c.head; v0.csQuote = c.quote; v0.csRole = c.role;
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
    v0.cuWyX = this.state.cuWyX ?? 40; v0.cuWyY = this.state.cuWyY ?? 20; v0.cuWyC = this.state.cuWyC || 'off';
    ['Pc', 'Hb', 'Ks', 'Ww', 'Rs', 'Fq', 'Bk'].forEach((k) => { if (!v0['cu' + k + 'C']) v0['cu' + k + 'C'] = 'off'; });
    { const CAP = ['You\'ll need a salary, a list, a script and a manager. The manager is you.', 'Ask how many of those meetings you\'d take again.', 'The subscription is cheap. Your evenings aren\'t.', 'We do it every week, and you meet the ones worth meeting.']; v0.wwCap = CAP[(this.state.wc ?? 0) % 4]; }
    { const sd = !!this.state.smpDone; v0.smpForm = !sd; v0.smpDone = sd; v0.smpCo = this.state.smpCo || ''; v0.smpEm = this.state.smpEm || ''; v0.smpErr = this.state.smpErr || '';
      v0.smpGo = (e) => { const f = e.currentTarget.closest('.smpf'); if (!f) return; const co = (f.querySelector('[name=co]').value || '').trim(); const em = (f.querySelector('[name=em]').value || '').trim();
        if (co.length < 3) return this.setState({ smpErr: 'Add the company name or website.' });
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return this.setState({ smpErr: 'Add a work email we can send the sample to.' });
        this.setState({ smpDone: true, smpCo: co, smpEm: em, smpErr: '' }); }; }
    v0.mobOn = this.state.mobOpen ? 'open' : '';
    v0.mobOpen = () => this.setState({ mobOpen: true });
    v0.mobClose = () => this.setState({ mobOpen: false });
    v0.mobBgClick = (e) => { if (e.target === e.currentTarget) this.setState({ mobOpen: false }); };
    Object.assign(v, v0); v.setBkF = this.setBkF;
    return v;
  }
  render() {
    return template.call(this, this.renderVals());
  }
}
