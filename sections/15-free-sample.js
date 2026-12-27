/* Try It on One Account First (#sample) */
import { html } from '../scripts/runtime.js';

export function renderFreeSampleSection($) {
  return html`<section id="sample" class="smp">
  <div class="smpbox">
    <div class="smpl">
      <h2>Try it on one account first.</h2>
      <p>Send us one company you'd love to sell to. Within 24 hours you get the brief and the first email we'd write to them. Free, and no call needed.</p>
      <ul class="smpt"><li>Who we'd contact, and why them</li><li>The buying signal we'd lead with</li><li>The exact first email, ready to read</li></ul>
    </div>
    ${($('smpForm')) ? html`<div class="smpf">
      <label>Company you want to sell to<input name="co" type="text" placeholder="halcyonpay.com" autocomplete="off" /></label>
      <label>Your work email<input name="em" type="email" placeholder="you@company.com" autocomplete="email" /></label>
      <button type="button" class="smpgo" onClick=${$('smpGo')}>Send me the sample</button>
      <p class="smperr">${$('smpErr')}</p>
      <p class="smpfine">One sample per company. We never contact the account you send.</p>
    </div>` : null}
    ${($('smpDone')) ? html`<div class="smpf smpok">
      <span class="smpck"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>
      <h3>Your sample for ${$('smpCo')} is on its way.</h3>
      <p>Check ${$('smpEm')} within 24 hours. If you like what you see, book a call and we'll start there.</p>
      <a class="smpgo" href="#book">Book a call</a>
    </div>` : null}
  </div>
</section>`;
}
