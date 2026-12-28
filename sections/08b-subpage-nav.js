/* Shared Top Navbar for Dedicated Subpages */
import { html } from '../scripts/runtime.js';

export function renderSubpageNav($) {
  return html`<header id="top" class="sp-top">
  <nav class="up sp-nav">
    <a href="index.html" aria-label="SuprGTM home" style="display: flex"><img src="assets/logo.png" alt="SuprGTM" style="height: 38px; width: auto; display: block" /></a>
    <div style="display: flex; align-items: center; gap: 18px">
      <div class="links hdr-links">
        <a class="hdr-link ${$('navHww')}" href="what-and-how.html">What &amp; How</a>
        <a class="hdr-link ${$('navSol')}" href="services-and-industries.html">Services &amp; Industries</a>
        <a class="hdr-link ${$('navCs')}" href="case-studies.html">Case Studies</a>
        <a class="hdr-link ${$('navWhy')}" href="why-suprgtm.html">Why SuprGTM</a>
        <a class="hdr-link ${$('navAbt')}" href="about-us.html">About Us</a>
      </div>
      <button type="button" class="nav-burger" onClick=${$('mobOpen')} aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <a class="btn" href="#book">Book a call <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
    </div>
  </nav>
</header>`;
}
