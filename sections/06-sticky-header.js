/* Sticky Floating Header (.uxhd) */
import { html } from '../scripts/runtime.js';

export function renderStickyHeader($) {
  return html`<header class="uxhd ${$('uxOn')}">
  <a href="index.html" aria-label="SuprGTM home"><img src="assets/logo.png" alt="SuprGTM" /></a>
  <nav class="hdr-links" aria-label="Primary">
    <a class="hdr-link ${$('navHww')}" href="what-and-how.html">What &amp; How</a>
    <a class="hdr-link ${$('navSol')}" href="services-and-industries.html">Services &amp; Industries</a>
    <a class="hdr-link ${$('navCs')}" href="case-studies.html">Case Studies</a>
    <a class="hdr-link ${$('navWhy')}" href="why-suprgtm.html">Why SuprGTM</a>
    <a class="hdr-link ${$('navAbt')}" href="about-us.html">About Us</a>
  </nav>
  <button type="button" class="nav-burger" onClick=${$('mobOpen')} aria-label="Open menu"><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <a class="uxbtn" href="#book">Book a call</a>
</header>`;
}
