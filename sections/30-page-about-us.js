/* Page 5: About Us — Company Story, Mission & Operating Principles */
import { html } from '../scripts/runtime.js';

const PRINCIPLES = [
  ['01', 'Outcomes over logins', 'Clients do not want another dashboard to babysit on a busy Wednesday. They want Tuesday at 3 PM on the calendar with a qualified decision-maker.'],
  ['02', 'Assembly & human judgment', 'The modern GTM stack has never been more powerful, yet average cold outreach has never been worse. Tools aren\'t the bottleneck—judgment and operators are.'],
  ['03', 'Guard your brand like our own', 'Isolated warmed domains, strict daily send caps, and human review on every sequence before it reaches your market.']
];

export function renderAboutUsPageIntro() {
  return html`<section class="sp-hero">
  <div class="sp-in">
    <div class="sp-crumb"><a href="index.html">Home</a><span>/</span><b>About Us</b></div>
    <p class="wkk">About SuprGTM · Founders &amp; Team</p>
    <h1 class="sp-h1">Built so your best closers stop losing half the week <em>to chasing.</em></h1>
    <p class="sp-sub">SuprGTM is an AI-powered B2B Sales Development Service Company headquartered in Bengaluru and serving B2B revenue teams globally. We built an internal multi-agent AI platform—and staffed it with sharp GTM operators—so founders and sales teams get qualified pipeline without managing tools or headcount.</p>
    <div class="sp-ctas">
      <a class="btn" href="#founders">Meet the founders <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
      <a class="pcmore" href="#team">Founding team <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></a>
    </div>

    <div class="sp-block">
      <div class="chap"><b>THESIS</b><span>What we believe</span><i></i></div>
      <div class="sp-3col">
        ${PRINCIPLES.map(([num, title, desc]) => html`
          <article class="sp-card">
            <span class="ombadge">PRINCIPLE ${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>
        `)}
      </div>
    </div>
  </div>
</section>`;
}
