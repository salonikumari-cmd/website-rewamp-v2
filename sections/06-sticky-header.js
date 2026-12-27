/* Sticky Floating Header (.uxhd) */
import { html } from '../scripts/runtime.js';

export function renderStickyHeader($) {
  return html`<header class="uxhd ${$('uxOn')}"><a href="#top" aria-label="SuprGTM home"><img src="assets/logo.png" alt="SuprGTM" /></a><nav aria-label="Sections"><a href="#solution">What we do</a><a href="#how">How it works</a><a href="#results">Results</a><a href="#faq">FAQ</a></nav><a class="uxbtn" href="#book">Book a call</a></header>`;
}
