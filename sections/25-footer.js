/* Footer & Bengaluru Live Clock (#company) */
import { html } from '../scripts/runtime.js';

export function renderFooterSection($) {
  return html`<footer id="company" class="ft ${$('ftSeen')}" ref=${$('setFt')}>
  <div class="ftbox">
    <div class="fttop">
      <div class="ftl">
        <p class="ftabout">SuprGTM books vetted sales meetings for B2B teams. Made by people who also hate bad cold emails.</p>
        <div class="ftctas">
          <a class="ftcta o" href="#book"><span class="ftct">Book a call <i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></i></span><span class="ftcs">Talk to our team</span></a>
          <a class="ftcta g" href="about-us.html#founders"><span class="ftct">Meet the founders <i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></i></span><span class="ftcs">The people behind SuprGTM</span></a>
        </div>
      </div>
      <nav class="ftcol" aria-label="Explore"><b>Explore</b><a href="what-and-how.html">What &amp; How</a><a href="services-and-industries.html">Services &amp; Industries</a><a href="case-studies.html">Case Studies</a><a href="why-suprgtm.html">Why SuprGTM</a></nav>
      <nav class="ftcol" aria-label="Company"><b>Company</b><a href="about-us.html">About Us</a><a href="about-us.html#founders">Founders</a><a href="about-us.html#team">Founding Team</a><a href="#book">Book a Call</a></nav>
      <div class="ftcol"><b>Follow us</b><a class="ftsoc" href="#company"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>@suprgtm</a><a class="ftsoc" href="#company"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z"/></svg>SuprGTM</a></div>
    </div>
    <div class="ftword" aria-hidden="true"><span>SuprGTM</span></div>
  </div>
  <div class="ftbar"><span>SuprGTM ©2026</span><a href="#company">Privacy Policy</a><a href="#company">Terms</a><span class="ftsp"></span><span>Bengaluru</span><span>${$('ftTime')} IST</span></div>
</footer>`;
}
