/* Case Study Modal Overlay (.csp) */
import { html } from '../scripts/runtime.js';

export function renderCaseStudyModal($) {
  return html`<div class="csp ${$('csOn')}" role="dialog" aria-modal="true" aria-label="Case study">
  <div class="cspbar"><button type="button" class="cspback" onClick=${$('csClose')}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back to results</button><span class="cspcrumb">Customers / ${$('csName')}</span><span class="cspnav"><button type="button" onClick=${$('csPrev')} aria-label="Previous case study">‹</button><button type="button" onClick=${$('csNext')} aria-label="Next case study">›</button></span></div>
  <div class="cspin">
    <header class="csphero"><div class="csplogo rsbadge">${$('csCode')}</div><p class="cspseg">${$('csSeg')}</p><h2>${$('csHead')}</h2>
      <div class="cspmet"><div><b>${$('csM1')}</b><span>5/5 vetted meetings (first 90d)</span></div><div><b>${$('csM2')}</b><span>Kickoff to live launch</span></div><div><b>5 / 5</b><span>Qualification checks passed</span></div><div><b>0</b><span>Software seats managed by client</span></div></div></header>
    <div class="cspgrid">
      <aside class="cspfacts"><div><span>Client Profile</span><b>${$('csName')}</b></div><div><span>Vertical &amp; Region</span><b>${$('csSeg')}</b></div><div><span>Buyers Booked</span><b>${$('csBuyers')}</b></div><div><span>Delivery Model</span><b>100% Managed Outcomes</b></div><button type="button" class="cspcta" onClick=${$('csBook')}>Book a strategy call</button></aside>
      <article class="csptext">
        <h3>The challenge</h3><p>${$('csCh')}</p>
        <h3>What SuprGTM ran</h3><p>${$('csDid')}</p>
        <h3>How it rolled out</h3>
        <ol class="csptl"><li><b>Days 1–5</b><span>30-min ICP kickoff, isolated secondary domains warmed, and initial verified decision-maker universe approved.</span></li><li><b>Weeks 2–3</b><span>Signal-anchored Email &amp; LinkedIn outreach live with senior GTM strategist QA; first qualified calls on calendar.</span></li><li><b>Month 2</b><span>Campaign memory doubled down on highest-converting buying triggers and social commentary hooks.</span></li><li><b>Month 3+</b><span>Predictable weekly decision-maker pipeline—every invite synced to CRM with a 5-Point Pre-Call Brief.</span></li></ol>
        <blockquote class="cspq"><p>"${$('csQuote')}"</p><footer>${$('csRole')} · ${$('csName')}</footer></blockquote>
      </article>
    </div>
  </div>
</div>`;
}
