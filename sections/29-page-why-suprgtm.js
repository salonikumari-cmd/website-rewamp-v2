/* Page 4: Why SuprGTM — Executive Comparison Matrix */
import { html } from '../scripts/runtime.js';

const ROWS = [
  ['Time to first meeting', '~3 weeks', '3–4 months ramp', '4–6 weeks (low fit)', 'Weeks of internal setup'],
  ['Who runs daily work', 'SuprGTM AI + Operators', 'You hire, train & manage', 'Junior account reps', 'Your founders / AEs'],
  ['Domain & brand safety', 'Isolated warmed domains + human QA', 'Varies by rep habits', 'High blast-volume risk', 'Easy to burn main domain'],
  ['Meeting quality bar', '5-point check + Pre-Call Brief', 'Depends on SDR tenure', 'Paid on raw volume', 'Unfiltered replies'],
  ['Cost structure', 'Flat monthly, zero tool credits', 'Salary + tools + overhead', 'Retainer + wasted AE hours', 'Stack licences + your nights']
];

export function renderWhySuprGtmPageIntro() {
  return html`<section class="sp-hero">
  <div class="sp-in">
    <div class="sp-crumb"><a href="index.html">Home</a><span>/</span><b>Why SuprGTM</b></div>
    <p class="wkk">Why teams switch to SuprGTM</p>
    <h1 class="sp-h1">We sell outcomes, not software. <em>Here is what that saves you.</em></h1>
    <p class="sp-sub">Another subscription still leaves your team doing the work. Another volume agency puts your name on blasts you'd never send yourself. SuprGTM combines an internal AI agent workforce with experienced GTM operators who own the outcome.</p>
    <div class="sp-ctas">
      <a class="btn" href="#book">Book a call <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
      <a class="pcmore" href="#faq">Read buyer FAQs <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></a>
    </div>

    <div class="sp-block">
      <div class="chap"><b>COMPARE</b><span>Four options, side by side</span><i></i></div>
      <div class="sp-tbl-wrap">
        <table class="sp-tbl">
          <thead>
            <tr>
              <th>What matters</th>
              <th class="me">With SuprGTM</th>
              <th>Hire an In-House SDR</th>
              <th>Volume Agency</th>
              <th>Buy DIY Outbound Tools</th>
            </tr>
          </thead>
          <tbody>
            ${ROWS.map(([crit, us, sdr, ag, diy]) => html`
              <tr>
                <td class="crit">${crit}</td>
                <td class="me"><b>${us}</b></td>
                <td>${sdr}</td>
                <td>${ag}</td>
                <td>${diy}</td>
              </tr>
            `)}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>`;
}
