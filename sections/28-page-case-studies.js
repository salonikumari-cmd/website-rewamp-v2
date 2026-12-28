/* Page 3: Case Studies — Customers, Outcomes & Qualification Standard */
import { html } from '../scripts/runtime.js';

const CHECKS = [
  ['01', 'ICP Fit', 'Matches your approved firmographic, tech, and revenue profile.'],
  ['02', 'Decision Authority', 'VP, C-suite, or confirmed budget/evaluation owner.'],
  ['03', 'Active Trigger', 'Tied to a live operational need or verified buying signal.'],
  ['04', 'Informed Intent', 'Knows what you do and agreed to a real discovery conversation.'],
  ['05', 'Brief Attached', 'Delivered with account context, signal notes, and full reply thread.']
];

export function renderCaseStudiesPageIntro() {
  return html`<section class="sp-hero sp-hero-tight">
  <div class="sp-in">
    <div class="sp-crumb"><a href="index.html">Home</a><span>/</span><b>Case Studies</b></div>
    <p class="wkk">Customers &amp; results</p>
    <h1 class="sp-h1">Measured in held meetings and pipeline, <em>never emails sent.</em></h1>
    <p class="sp-sub">Explore how B2B teams across the US, UK, Europe, UAE, and India replaced manual prospecting and noisy volume agencies with steady, 5-point qualified decision-maker conversations.</p>
    <div class="sp-ctas">
      <a class="btn" href="#book">Book a call <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
      <a class="pcmore" href="#results">Explore client map <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></a>
    </div>

    <div class="sp-block">
      <div class="chap"><b>5 CHECKS</b><span>What counts as a qualified meeting</span><i></i></div>
      <div class="sp-5col">
        ${CHECKS.map(([num, title, desc]) => html`
          <article class="sp-chk">
            <span>CHECK ${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>
        `)}
      </div>
    </div>
  </div>
</section>`;
}
