/* Chapter 07 — What Keeps Quality High (#why) */
import { html } from '../scripts/runtime.js';

export function renderQualitySection($) {
  return html`<section id="why" class="wyx ${$('wySeen')}" ref=${$('setWy')}><div class="chap"><b>07</b><span>What keeps quality high</span><i></i></div>
  <div class="wyxh"><h2>Multi-agent intelligence under the hood. <em>Senior GTM judgment in command.</em></h2><p class="lead">A live look at our proprietary internal engine—operated exclusively by our GTM strategists so you never touch a single setting.</p>
    <div class="wyxtabs" role="tablist" onClick=${$('stopWy')}><i class="fcur ${$('cuWyC')}" style="left: ${$('cuWyX')}px; top: ${$('cuWyY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i><button type="button" role="tab" class="wyxt ${$('wyt0')}" onClick=${$('wyg0')} aria-selected=${$('wya0')}>14-Agent Orchestrator</button><button type="button" role="tab" class="wyxt ${$('wyt1')}" onClick=${$('wyg1')} aria-selected=${$('wya1')}>Live Signal Synthesis</button><button type="button" role="tab" class="wyxt ${$('wyt2')}" onClick=${$('wyg2')} aria-selected=${$('wya2')}>5-Point Quality Gate</button></div></div>
<div class="wy wyp ${$('wyp0')}">
  <div class="wywrap">
    <div class="wypanel ${$('wyPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('wyThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('wysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('wysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('wysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <div class="wy-lockbar"><span class="wy-lockdot"></span><b>SUPRGTM CORE · 14-AGENT GRAPH</b><span class="kblur" style="margin-left:auto;font-size:11px;color:#5C7268">cfg:0x94A·w=0.91</span></div>
          <p class="wyq"><span class="wyph ${$('wyPhd')}">Executing autonomous agent directive…</span>${$('wyText')}<span class="wycar"></span></p>
          <div class="wybar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span style="font-size:12.5px;font-weight:600;color:#5C7268">INTERNAL OPERATOR ENGINE</span><span class="wyauto">Proprietary v4.2</span><span class="wysend ${$('wySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('wyShow')}">
        <div class="wyah"><i></i>${$('wyHead')}</div>
        ${($('wyA0')) ? html`<div class="wyrow"><b>Vanguard Security</b><span>SOC 2 trigger · CISO verified</span><em>95</em></div><div class="wyrow"><b>MedCore Group (28 clinics)</b><span>4 new UAE branches · Founder</span><em>92</em></div><div class="wyrow"><b>Aegis FinTech</b><span>Series B + 6 AE roles · VP Sales</span><em>90</em></div>` : null}
        ${($('wyA1')) ? html`<div class="wymsg"><p>Hi Vikram — saw your note on Q1 vendor security bottlenecks while scaling the AWS security team. We help Series B security teams cut third-party review cycles without adding headcount. Worth 20 minutes next week?</p><div class="wytags"><span>1:1 Signal-Anchored</span><span>Strategist QA'd</span><span>Isolated Domain</span></div></div>` : null}
        ${($('wyA2')) ? html`<div class="wystat"><b>16</b><span>5/5 vetted meetings delivered</span></div><div class="wych"><span>Email</span><i><u style="width: 56%"></u></i><em>9</em></div><div class="wych"><span>LinkedIn</span><i><u style="width: 31%"></u></i><em>5</em></div><div class="wych"><span>Phone</span><i><u style="width: 13%"></u></i><em>2</em></div>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">Proprietary multi-agent depth <em>impossible to</em> <em>stitch together DIY</em></h2>
      <div class="rvw rvb"><div class="rv"><ul class="wyl">
        <li><i></i>14 specialized sub-agents cross-verifying off-database signals, social activity &amp; authority</li>
        <li><i></i>Compounding campaign memory calibrated to your ICP and past closed-won deals</li>
        <li><i></i>Operated behind closed doors by senior GTM strategists—never exposed as a DIY tool</li>
      </ul></div></div>
      <a class="wybtn" href="#sample">Test our engine on 1 target account <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    </div>
  </div>
</div>
<div class="wy wyrev wyp ${$('wyp1')}" ref=${$('setSy')}>
  <div class="wywrap">
    <div class="wypanel ${$('syPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('syThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('sysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('sysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('sysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <div class="wy-lockbar"><span class="wy-lockdot"></span><b>SIGNAL SYNTHESIS TENSOR</b><span class="kblur" style="margin-left:auto;font-size:11px;color:#5C7268">sig:48d·θ=0.89</span></div>
          <p class="wyq"><span class="wyph ${$('syPhd')}">Synthesizing multi-source buying signals…</span>${$('syText')}<span class="wycar"></span></p>
          <div class="wybar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span style="font-size:12.5px;font-weight:600;color:#5C7268">SOCIAL + MARKET GRAPH</span><span class="wyauto">Proprietary v4.2</span><span class="wysend ${$('sySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('syShow')}">
        <div class="wyah"><i></i>${$('syHead')}</div>
        ${($('syA0')) ? html`<div class="wyrow"><b>ICP Fit</b><span>Series B FinTech · 240 employees</span><em>95</em></div><div class="wyrow"><b>Live Trigger</b><span>$32M raise + 6 open AE roles</span><em>Hot</em></div><div class="wyrow"><b>Budget Owner</b><span>Elena Rostova, VP Sales</span><em>Verified</em></div><div class="wyrow"><b>Outreach Angle</b><span>Week-1 pipeline for incoming AEs</span><em>✓</em></div>` : null}${($('syA1')) ? html`<div class="wyrow"><b>Vanguard Security</b><span>New CISO appointed + SOC 2 push</span><em>95</em></div><div class="wyrow"><b>MedCore Clinics</b><span>4 new Dubai &amp; India branches</span><em>92</em></div><div class="wyrow"><b>Strata Cloud</b><span>UK hub launch + ERP migration</span><em>89</em></div><div class="wyrow"><b>Cortex People</b><span>38 simultaneous frontline roles</span><em>86</em></div>` : null}${($('syA2')) ? html`<div class="wybrief"><p><small>Decision-Maker</small>Elena Rostova, VP Sales · Direct pipeline budget owner, reports to CEO.</p><p><small>Why Right Now</small>$32M Series B + 6 enterprise AE roles open with zero outbound coverage.</p><p><small>Suggested AE Opener</small>"How are you planning to fill new AE calendars during their first 60 days?"</p><p><small>Operator Note</small>Replaced a volume agency last year — emphasize 5-point qualification rigor.</p></div>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">Every buying signal becomes <em>a brief</em> <em>on your closer's desk</em></h2>
      <div class="rvw rvb"><div class="rv"><ul class="wyl">
        <li><i></i>Live social posts, hiring surges, leadership shifts &amp; expansion triggers fused daily</li>
        <li><i></i>Cross-checked against authority &amp; timing before a single message is drafted</li>
        <li><i></i>Every calendar invite arrives with a structured 5-Point AE Pre-Call Brief</li>
      </ul></div></div>
    </div>
  </div>
</div>
<div class="wy wyp ${$('wyp2')}" ref=${$('setQy')}>
  <div class="wywrap">
    <div class="wypanel ${$('qyPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('qyThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('qysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('qysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('qysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <div class="wy-lockbar"><span class="wy-lockdot"></span><b>5-GATE QUALIFICATION VERIFIER</b><span class="kblur" style="margin-left:auto;font-size:11px;color:#5C7268">gate:5/5·qa#41</span></div>
          <p class="wyq"><span class="wyph ${$('qyPhd')}">Running 5-point qualification &amp; authority audit…</span>${$('qyText')}<span class="wycar"></span></p>
          <div class="wybar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span style="font-size:12.5px;font-weight:600;color:#5C7268">HUMAN + AGENT GATEKEEPER</span><span class="wyauto">Proprietary v4.2</span><span class="wysend ${$('qySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('qyShow')}">
        <div class="wyah"><i></i>${$('qyHead')}</div>
        ${($('qyA0')) ? html`<div class="wychk ok"><i></i><b>ICP fit</b><span>95 / 100 · Series B FinTech</span></div><div class="wychk ok"><i></i><b>Decision-maker</b><span>VP Sales · Confirmed budget owner</span></div><div class="wychk ok"><i></i><b>Verified pain</b><span>Hiring 6 AEs with no outbound pod</span></div><div class="wychk ok"><i></i><b>Active timing</b><span>Needs pipeline live this quarter</span></div><div class="wychk ok"><i></i><b>Confirmed slot</b><span>Accepted calendar invite</span></div><p class="wyverd ok">Booked: Thu 3:00 PM on your AE's calendar + Brief attached</p>` : null}${($('qyA1')) ? html`<div class="wychk ok"><i></i><b>ICP fit</b><span>89 / 100 · B2B SaaS</span></div><div class="wychk no"><i></i><b>Decision-maker</b><span>Junior analyst · No buying authority</span></div><div class="wychk ok"><i></i><b>Verified pain</b><span>Scaling sales team</span></div><div class="wychk no"><i></i><b>Active timing</b><span>No budget window until next year</span></div><div class="wychk ok"><i></i><b>Confirmed slot</b><span>Requested intro deck</span></div><p class="wyverd no">Blocked from AE calendar — kept in nurture, zero junk calls.</p>` : null}${($('qyA2')) ? html`<div class="wychk ok"><i></i><b>Domain isolation</b><span>Secondary warm domain · Primary untouched</span></div><div class="wychk ok"><i></i><b>Authentication</b><span>SPF, DKIM &amp; DMARC verified</span></div><div class="wychk ok"><i></i><b>1:1 Signal hook</b><span>Anchored to verified buyer activity</span></div><div class="wychk ok"><i></i><b>Operator QA</b><span>Approved by Senior GTM Strategist</span></div><div class="wychk ok"><i></i><b>Compliance</b><span>Suppression &amp; opt-out guardrails active</span></div><p class="wyverd ok">Cleared for brand-safe dispatch</p>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">We've all had the call <em>with someone who couldn't buy.</em></h2>
      <div class="rvw rvb"><div class="rv"><ul class="wyl">
        <li><i></i>Matches your agreed ICP industry, scale &amp; geography</li>
        <li><i></i>Confirmed decision-maker with authority to move a deal forward</li>
        <li><i></i>Verified buying trigger and clear context on why they agreed to meet</li>
        <li><i></i>Explicit calendar confirmation + 5-Point Pre-Call Brief attached</li>
      </ul></div></div>
      <p class="wynote">"Sounds interesting, send info" never counts as a booked meeting.</p>
    </div>
  </div>
</div>
</section>`;
}
