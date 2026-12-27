/* Chapter 10 ? FAQ (#faq) */
import { html } from '../scripts/runtime.js';

export function renderFaqSection($) {
  return html`<section id="faq" class="fq"><div class="chap"><b>10</b><span>FAQ</span><i></i></div>
  <h2 class="fqtitle">Things people ask us once they trust us a bit</h2>
  <div class="fqgrid">
    <div class="fqcard">
      <h3>Go on,<br />ask the awkward one</h3>
      <p>If it would stop you from booking, we'd rather answer it now.</p>
      <a class="gbtn" href="#book">Book a call <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
      <div class="fqimg"><div class="fqglow"></div><div class="fqinv"><div class="fqih"><span class="fqcal"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4"/></svg></span><div><b>Free discovery call</b><span>30 min, Google Meet</span></div><span class="fqlive"><i></i>Open this week</span></div><div class="fqslots"><span>Tue 10:30</span><span class="on">Wed 2:00</span><span>Thu 4:30</span></div><div class="fqwho"><span class="fqavs"><i>S</i><i>G</i><i class="y">You</i></span><span>With a SuprGTM founder</span></div></div></div>
    </div>
    <div class="fqlist" onMouseEnter=${$('fqIn')} onMouseLeave=${$('fqOut')} onClick=${$('stopFq')}><i class="fcur ${$('cuFqC')}" style="left: ${$('cuFqX')}px; top: ${$('cuFqY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i>
      ${($('faqs') || []).map((f) => html`
        <div class="fqitem ${f.c}">
          <button class="fqq" aria-expanded=${f.ex} onClick=${f.go}><span>${f.q}</span><i aria-hidden="true"></i></button>
          <div class="fqa"><div><p>${f.a}</p></div></div>
        </div>
      `)}
    </div>
  </div>
</section>`;
}
