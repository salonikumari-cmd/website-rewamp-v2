/* Final Call-to-Action Banner (#final) */
import { html } from '../scripts/runtime.js';

export function renderFinalCtaSection($) {
  return html`<section id="final" class="fc">
  <div class="fcbox">
    <h2>You'll be busy next month, too.</h2>
    <p class="fcs">Tell us one company you'd love to sell to. Let's start there.</p>
    <div class="fcbtns"><a class="fcb1" href="#book">Book a call <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a><button type="button" class="fcb2" onClick=${$('chatToggle')}>Ask a question first</button></div>
  </div>
</section>`;
}
