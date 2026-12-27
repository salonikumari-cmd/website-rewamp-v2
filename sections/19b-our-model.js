/* How We Work With You & Outcome Model (#model) */
import { html } from '../scripts/runtime.js';

export function renderOurModelSection() {
  return html`<section id="model" class="om">
  <div class="omin">
    <div class="omhead">
      <p class="wkk">How we work with you</p>
      <h2>We don't sell tools. <em>We use them to get you outcomes.</em></h2>
    </div>
    <div class="omgrid">
      <article class="omcard">
        <div class="omtop">
          <span class="omic" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="6" y="12" width="26" height="40" rx="8" fill="#BFE0CF" />
              <rect x="32" y="12" width="26" height="40" rx="8" fill="#0B3D2E" />
              <circle cx="32" cy="32" r="9" fill="#FB4F14" />
              <path d="M29 32h6M33 29l3 3-3 3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="ombadge">Option 1</span>
        </div>
        <h3>Partner with your team</h3>
        <p>We plug in as an extension of your sales team, feeding your reps a steady flow of ready-to-work opportunities so they stay on closing.</p>
        <div class="omtrack"><span>SuprGTM runs the legwork</span><i>→</i><b>Your reps close</b></div>
      </article>
      <article class="omcard alt">
        <div class="omtop">
          <span class="omic" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="8" y="14" width="48" height="36" rx="10" fill="#DCEFE5" />
              <circle cx="24" cy="29" r="6" fill="#1F7A5A" />
              <path d="M15 43c0-5 4-8 9-8s9 3 9 8" fill="#1F7A5A" />
              <circle cx="42" cy="27" r="5" fill="#0B3D2E" />
              <path d="M34 43c.5-4.2 3.8-7 8-7 4.4 0 8 3 8 7" fill="#0B3D2E" />
              <circle cx="49" cy="18" r="5" fill="#FB4F14" />
            </svg>
          </span>
          <span class="ombadge">Option 2</span>
        </div>
        <h3>Build the team</h3>
        <p>No sales team yet? We help you hire and build one that can run the engine, then hand them a motion that already works.</p>
        <div class="omtrack"><span>Engine live first</span><i>→</i><b>Working motion handed over</b></div>
      </article>
    </div>
    <div class="omthesis">
      <div class="omth-main">
        <b>The problem was never the tools. It's assembly and judgment.</b>
        <span>We own the motion; you see it in your calendar.</span>
      </div>
      <div class="rvw omth-more">
        <span class="rvh"><i>+</i>Read why tools alone don't fix pipeline</span>
        <span class="rv">The GTM stack has never been more powerful, yet the average lead list has never been worse. We source the right parts, tune them into an engine for your market, and put experienced operators in the driver's seat.</span>
      </div>
    </div>
  </div>
</section>`;
}
