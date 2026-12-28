/* Page 2: Solutions — Services & B2B Industries We Serve */
import { html } from '../scripts/runtime.js';

const INDUSTRIES = [
  ['B2B SaaS & AI Platforms', 'CRO, VP Sales, VP Engineering, Head of RevOps', 'Series A–C funding, AE/SDR hiring spikes, CRM or GTM stack shifts'],
  ['Cybersecurity & InfoSec', 'CISO, VP Security, Head of Cloud Infrastructure', 'SOC2/ISO mandates, security engineering hires, cloud migration initiatives'],
  ['Multi-Location Healthcare', 'Chief Medical Officer, VP Operations, Practice Director', 'New clinic openings, EHR rollouts, patient-ops staffing expansion'],
  ['HR Tech & People Platforms', 'CHRO, VP People, Head of Talent Acquisition', 'Rapid headcount growth, distributed hiring pushes, L&D rollouts'],
  ['EdTech & Workforce Learning', 'VP Learning & Development, Chief Academic Officer, Dean', 'Enterprise upskilling budgets, curriculum refreshes, seasonal enrollment'],
  ['Cloud, Data & IT Services', 'CTO, VP IT, Head of Digital Transformation', 'Legacy modernization RFPs, leadership changes, ERP/cloud migrations']
];

export function renderSolutionsPageIntro() {
  return html`<section class="sp-hero">
  <div class="sp-in">
    <div class="sp-crumb"><a href="index.html">Home</a><span>/</span><b>Services &amp; Industries</b></div>
    <p class="wkk">Services &amp; industries</p>
    <h1 class="sp-h1">Tuned to your market, your buyer, <em>and your team stage.</em></h1>
    <p class="sp-sub">Whether you need qualified pipeline fed straight to ten Account Executives or need us to stand up your very first outbound motion from scratch, we tailor targeting, signals, and channels to how your vertical actually buys.</p>
    <div class="sp-ctas">
      <a class="btn" href="#book">Book a call <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
      <a class="pcmore" href="#engage">Compare plans <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></a>
    </div>

    <div class="sp-block">
      <div class="chap"><b>VERTICALS</b><span>Industries &amp; decision-makers we book</span><i></i></div>
      <div class="sp-3col">
        ${INDUSTRIES.map(([sector, buyers, signals], i) => html`
          <article class="sp-vcard">
            <span class="sp-vnum">0${i + 1} · INDUSTRY</span>
            <h3>${sector}</h3>
            <div class="sp-vmeta">
              <div><span>Decision-makers</span><b>${buyers}</b></div>
              <div><span>Signals tracked</span><p>${signals}</p></div>
            </div>
          </article>
        `)}
      </div>
    </div>
  </div>
</section>`;
}
