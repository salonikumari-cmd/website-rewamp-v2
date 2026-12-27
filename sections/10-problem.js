/* Chapter 01 ? The Problem (#problem) */
import { html } from '../scripts/runtime.js';

export function renderProblemSection($) {
  return html`<section id="problem" class="pc" ref=${$('setPb')}><div class="chap"><b>01</b><span>The problem</span><i></i></div>
  <div class="pcwrap">
    <div class="pchead">
      <div>
        <h2 class="pch">You hired an SDR.<br /><em>Now you manage an SDR.</em></h2><p class="pcsub">Your SDRs spend mornings building lists and afternoons chasing replies. You spend Friday explaining why the number is short.</p>
      </div>
      <a class="pcmore" href="#book">Book a call <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>
    </div>
    <div class="pcrow" onMouseEnter=${$('pcIn')} onMouseLeave=${$('pcOut')} onClick=${$('stopPc')}><i class="fcur ${$('cuPcC')}" style="left: ${$('cuPcX')}px; top: ${$('cuPcY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i>
      ${($('pcards') || []).map((c) => html`
        <div class="pccard ${c.on}" role="button" tabindex="0" aria-expanded=${c.ex} onMouseEnter=${c.go} onFocus=${c.go} onClick=${c.go}>
          <div class="pcmini"><span class="pcn">${c.n}</span><span class="pcvt">${c.t}</span><span class="pcbtn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>
          <div class="pcfull">
            <div class="pctext">
              <span class="pcn">Problem ${c.n}</span>
              <h3>${c.t}</h3>
              <p>${c.d}</p>
              <span class="pcread">Why it happens <span class="pcbtn o"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span>
            </div>
            <div class="pcvis">
              ${(c.v0) ? html`<div class="v v0"><div class="vh"><b>Target accounts.xlsx</b><span>Draft</span></div><div class="vg"><i>Company</i><i>Contact</i><i>Email</i><i>Vanguard Sec</i><i>?</i><i>-</i><i>MedCore Grp</i><i>?</i><i>-</i><i>Strata Cloud</i><i>?</i><i>-</i><i>Aegis Fin</i><i class="cur"></i><i></i><i></i><i></i><i></i></div><div class="vf">Row 4 of 500, built by hand</div></div>` : null}
              ${(c.v1) ? html`<div class="v v1"><div class="vtab t1">Company website</div><div class="vtab t2">Funding news</div><div class="vtab t3">LinkedIn profile</div><div class="vtab t4">Job postings</div><div class="vtab t5"><b>Account notes</b><span></span><span></span><span class="s"></span></div><div class="vf">23 tabs open, 1 account</div></div>` : null}
              ${(c.v2) ? html`<div class="v v2"><div class="vm"><b>Intro</b><span>No reply</span></div><div class="vm"><b>Follow-up 2</b><span>No reply</span></div><div class="vm"><b>Follow-up 3</b><span>No reply</span></div><div class="vm on"><b>Follow-up 4</b><span>Sending…</span></div><div class="vf">Still waiting on the decision-maker</div></div>` : null}
              ${(c.v3) ? html`<div class="v v3"><div class="vh"><b>Your week</b><span>Founder</span></div><div class="vcal"><i class="a">Deal call</i><i class="a">Demo</i><i class="a">Pricing call</i><i class="a">Deal review</i><i class="a">Demo</i><i class="b">Pipeline work?</i></div><div class="vf">0 hours left to fix the pipeline</div></div>` : null}
              ${(c.v4) ? html`<div class="v v4"><div class="vh"><b>New SDR ramp</b><span>Day 12 / 90</span></div><div class="vbar"><i style="width: 14%"></i></div><div class="vrow"><span>Hire #1</span><em>Left</em></div><div class="vrow"><span>Hire #2</span><em>Ramping</em></div><div class="vrow"><span>Hire #3</span><em>Interviewing</em></div><div class="vf">The clock resets with every hire</div></div>` : null}
              ${(c.v5) ? html`<div class="v v5"><div class="vh"><b>Sales stack</b><span>Usage</span></div><div class="vu"><span>Data platform</span><i><b style="width: 18%"></b></i></div><div class="vu"><span>Sequencer</span><i><b style="width: 9%"></b></i></div><div class="vu"><span>Intent signals</span><i><b style="width: 6%"></b></i></div><div class="vu"><span>Dialer</span><i><b style="width: 12%"></b></i></div><div class="vf">Paid for. Barely used.</div></div>` : null}
            </div>
          </div>
        </div>
      `)}
    </div>
  </div>
</section>`;
}
