/* Chapter 06 — Try It on One Account First (#sample) */
import { html } from '../scripts/runtime.js';

export function renderFreeSampleSection($) {
  return html`<section id="sample" class="smp"><div class="chap"><b>06</b><span>Zero-risk 24h proof</span><i></i></div>
  <div class="smpbox">
    <div class="smpl">
      <h2>Try us on one dream account first.</h2>
      <p>Send us one target company you want a meeting with. Within 24 hours, our multi-agent research engine and GTM strategists send you the verified decision-maker dossier and exact first message—free, no call required.</p>
      <ul class="smpt"><li>Verified budget-owner map &amp; why them</li><li>Live buying &amp; social signal we'd anchor on</li><li>The exact 1-to-1 outreach message, ready to inspect</li></ul>
    </div>
    ${($('smpForm')) ? html`<div class="smpf">
      <label>Target company you want to break into<input name="co" type="text" placeholder="e.g., vanguardsecurity.com" autocomplete="off" /></label>
      <label>Your work email<input name="em" type="email" placeholder="you@yourcompany.com" autocomplete="email" /></label>
      <button type="button" class="smpgo" onClick=${$('smpGo')}>Send My Free 1-Account Brief →</button>
      <p class="smperr">${$('smpErr')}</p>
      <p class="smpfine">100% confidential. We never contact the target account you submit.</p>
    </div>` : null}
    ${($('smpDone')) ? html`<div class="smpf smpok">
      <span class="smpck"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>
      <h3>Your dossier for ${$('smpCo')} is in motion.</h3>
      <p>Check ${$('smpEm')} within 24 hours. Want to walk through your wider market sooner? Grab a 30-minute slot below.</p>
      <a class="smpgo" href="#book">Book a strategy call</a>
    </div>` : null}
  </div>
</section>`;
}
