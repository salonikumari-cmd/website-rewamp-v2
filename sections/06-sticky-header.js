/* Sticky Floating Header (.uxhd) */
import { html } from '../scripts/runtime.js';

export function renderStickyHeader($) {
  return html`<header class="uxhd ${$('uxOn')}">
  <a href="#top" aria-label="SuprGTM home"><img src="assets/logo.png" alt="SuprGTM" /></a>
  <nav class="hdr-links" aria-label="Primary">
    <a class="hdr-link" href="#solution">What we do</a>
    <a class="hdr-link" href="#how">How it works</a>
    <a class="hdr-link" href="#how">Services</a>
    <a class="hdr-link" href="#fit">Industries</a>
    <a class="hdr-link" href="#results">Customers</a>
    <a class="hdr-link" href="#results">Results</a>
    <a class="hdr-link" href="#compare">Why SuprGTM</a>
    <a class="hdr-link" href="#faq">FAQ</a>
    <div class="nav-dd">
      <a class="hdr-link nav-dd-trig" href="#founders">Company</a>
      <div class="nav-dd-menu">
        <a href="#solution">About Us</a>
        <a href="#founders">Founders</a>
        <a href="#founders">Founding Team</a>
      </div>
    </div>
  </nav>
  <button type="button" class="nav-burger" onClick=${$('mobOpen')} aria-label="Open menu"><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <a class="uxbtn" href="#book">Book a call</a>
</header>`;
}
