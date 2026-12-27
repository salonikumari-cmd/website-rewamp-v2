/* Case Study Modal Overlay (.csp) */
import { html } from '../scripts/runtime.js';

export function renderCaseStudyModal($) {
  return html`<div class="csp ${$('csOn')}" role="dialog" aria-modal="true" aria-label="Case study">
  <div class="cspbar"><button type="button" class="cspback" onClick=${$('csClose')}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back to results</button><span class="cspcrumb">Customers / ${$('csName')}</span><span class="cspnav"><button type="button" onClick=${$('csPrev')} aria-label="Previous case study">‹</button><button type="button" onClick=${$('csNext')} aria-label="Next case study">›</button></span></div>
  <div class="cspin">
    <header class="csphero"><div data-picture-slot="contain" class="csplogo">Logo</div><p class="cspseg">${$('csSeg')}</p><h2>${$('csHead')}</h2>
      <div class="cspmet"><div><b>[00]</b><span>Qualified meetings in 90 days</span></div><div><b>[00%]</b><span>Reply rate</span></div><div><b>[00]</b><span>Days to first meeting</span></div><div><b>[$0.0M]</b><span>Pipeline created</span></div></div></header>
    <div class="cspgrid">
      <aside class="cspfacts"><div><span>Company</span><b>${$('csName')}</b></div><div><span>Segment</span><b>${$('csSeg')}</b></div><div><span>Started</span><b>[Month, Year]</b></div><div><span>Engagement</span><b>Fully managed outbound</b></div><button type="button" class="cspcta" onClick=${$('csBook')}>Book a call</button></aside>
      <article class="csptext">
        <h3>The challenge</h3><p>${$('csCh')}</p>
        <h3>What we did</h3><p>${$('csDid')}</p>
        <h3>How it rolled out</h3>
        <ol class="csptl"><li><b>Week 1</b><span>ICP workshop, target list of [0,000] accounts approved, domains set up and warmed.</span></li><li><b>Weeks 2 to 3</b><span>First sequences live, SDR-reviewed. First qualified meetings on the calendar.</span></li><li><b>Month 2</b><span>Signals added to timing. Volume raised on the segments that replied best.</span></li><li><b>Month 3</b><span>Steady weekly meetings, each with a pre-call brief and a CRM record.</span></li></ol>
        <blockquote class="cspq"><p>"[Client quote about the result, in their own words.]"</p><footer>[Name], [Title], ${$('csName')}</footer></blockquote>
      </article>
    </div>
  </div>
</div>`;
}
