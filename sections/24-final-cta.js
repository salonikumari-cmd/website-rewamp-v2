/* Final Low-Friction Proof Banner (#final) */
import { html } from '../scripts/runtime.js';

export function renderFinalCtaSection($) {
  return html`<section id="final" class="fc">
  <div class="fcbox">
    <h2>Not ready for a 30-minute call yet?</h2>
    <p class="fcs">Send us one dream target company. Within 24 hours, we'll send you the verified decision-maker dossier and exact first message we'd write—free.</p>
    <div class="fcbtns"><a class="fcb1" href="#sample">Test us on 1 target account <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a><button type="button" class="fcb2" onClick=${$('chatToggle')}>Ask a quick question first</button></div>
  </div>
</section>`;
}
