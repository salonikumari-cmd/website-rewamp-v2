/* Chapter 10 — Plans (#engage) */
import { html } from '../scripts/runtime.js';

export function renderPlansSection($) {
  return html`<section id="engage" class="tk"><div class="chap"><b>10</b><span>Plans</span><i></i></div>
  <div class="tkin"><h2>Pick where you start</h2><p class="tksub">Less than hiring one SDR. Far less than losing another quarter to cold legwork.</p>
    <a class="tkt" href="#book"><div class="tks"><span class="tkl">Pilot</span><b>60</b><span class="tku">days</span></div><div class="tkm"><h3>Prove it on one core segment</h3><p>One vertical ICP, dedicated GTM strategist + multi-agent pod, weekly reporting. No lock-in.</p></div><span class="tkgo">Start a 60-day pilot <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    <a class="tkt on" href="#book"><div class="tks"><span class="tkl">Managed</span><b class="sm">Monthly</b><span class="tku">full TAM</span></div><div class="tkm"><h3>Your entire outbound motion, run for you</h3><p>Multi-segment coverage, senior GTM operator pod, 5-point AE briefs and CRM sync. Zero software credits.</p></div><span class="tkgo">Book a strategy call <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    <p class="tknote">Scoped around your target ACV, markets, and monthly meeting goal on our 30-minute call.</p>
  </div>
</section>`;
}
