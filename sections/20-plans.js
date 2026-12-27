/* Chapter 08 ? Plans (#engage) */
import { html } from '../scripts/runtime.js';

export function renderPlansSection($) {
  return html`<section id="engage" class="tk"><div class="chap"><b>08</b><span>Plans</span><i></i></div>
  <div class="tkin"><h2>Pick where you start</h2><p class="tksub">Less than an SDR. Far less than another quarter without one.</p>
    <a class="tkt" href="#book"><div class="tks"><span class="tkl">Pilot</span><b>60</b><span class="tku">days</span></div><div class="tkm"><h3>Prove it on one segment</h3><p>One ICP, a dedicated SDR, a weekly report. No lock-in.</p></div><span class="tkgo">Start a pilot <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    <a class="tkt on" href="#book"><div class="tks"><span class="tkl">Managed</span><b class="sm">Monthly</b><span class="tku">every segment</span></div><div class="tkm"><h3>Your full outbound, run for you</h3><p>Every segment, an SDR pod, briefs and CRM updates. One price, no credits.</p></div><span class="tkgo">Book a call <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    <p class="tknote">Pricing depends on your markets and volume. We share it on the first call.</p>
  </div>
</section>`;
}
