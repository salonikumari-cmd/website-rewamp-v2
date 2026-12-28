/* Mobile Navigation Drawer (.mob-drawer) */
import { html } from '../scripts/runtime.js';

export function renderMobileDrawer($) {
  return html`<div class="mob-drawer ${$('mobOn')}" onClick=${$('mobBgClick')} role="dialog" aria-modal="true" aria-label="Navigation menu">
  <div class="mob-panel">
    <div class="mob-head">
      <a href="index.html" onClick=${$('mobClose')} aria-label="SuprGTM home" style="display:inline-flex;align-items:center"><img src="assets/logo.png" alt="SuprGTM" style="height:32px;width:auto;display:block" /></a>
      <button type="button" class="nav-burger is-close" onClick=${$('mobClose')} aria-label="Close menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <a class=${$('navHww')} href="what-and-how.html" onClick=${$('mobClose')}>What &amp; How</a>
    <a class=${$('navSol')} href="services-and-industries.html" onClick=${$('mobClose')}>Services &amp; Industries</a>
    <a class=${$('navCs')} href="case-studies.html" onClick=${$('mobClose')}>Case Studies</a>
    <a class=${$('navWhy')} href="why-suprgtm.html" onClick=${$('mobClose')}>Why SuprGTM</a>
    <a class=${$('navAbt')} href="about-us.html" onClick=${$('mobClose')}>About Us</a>
    <a class="btn mob-cta" href="#book" onClick=${$('mobClose')}>Book a call</a>
  </div>
</div>`;
}
