/* Mobile Navigation Drawer (.mob-drawer) */
import { html } from '../scripts/runtime.js';

export function renderMobileDrawer($) {
  return html`<div class="mob-drawer ${$('mobOn')}" onClick=${$('mobBgClick')} role="dialog" aria-modal="true" aria-label="Navigation menu">
  <div class="mob-panel">
    <div class="mob-head">
      <a href="#top" onClick=${$('mobClose')} aria-label="SuprGTM home" style="display:inline-flex;align-items:center"><img src="assets/logo.png" alt="SuprGTM" style="height:32px;width:auto;display:block" /></a>
      <button type="button" class="nav-burger is-close" onClick=${$('mobClose')} aria-label="Close menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <a href="#solution" onClick=${$('mobClose')}>What we do</a>
    <a href="#how" onClick=${$('mobClose')}>How it works</a>
    <a href="#how" onClick=${$('mobClose')}>Services</a>
    <a href="#fit" onClick=${$('mobClose')}>Industries</a>
    <a href="#results" onClick=${$('mobClose')}>Customers</a>
    <a href="#results" onClick=${$('mobClose')}>Results</a>
    <a href="#compare" onClick=${$('mobClose')}>Why SuprGTM</a>
    <a href="#faq" onClick=${$('mobClose')}>FAQ</a>
    <div class="mob-group">
      <span class="mob-group-label">Company</span>
      <a href="#solution" onClick=${$('mobClose')}>About Us</a>
      <a href="#founders" onClick=${$('mobClose')}>Founders</a>
      <a href="#founders" onClick=${$('mobClose')}>Founding Team</a>
    </div>
    <a class="btn mob-cta" href="#book" onClick=${$('mobClose')}>Book a call</a>
  </div>
</div>`;
}
