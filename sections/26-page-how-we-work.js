/* Page 1: How We Work — Hero, Division of Labor, AI x Operators & First 30 Days */
import { html } from '../scripts/runtime.js';

const TIMELINE = [
  ['WEEK 01', 'Setup & Domain Warm-Up', '45-min ICP workshop, secondary domains authenticated and warmed, scored target account list delivered for your approval.'],
  ['WEEK 02', 'Signal Rules & Voice Sign-Off', 'Daily buying signal monitors go live; sample 1:1 email, LinkedIn, and phone scripts reviewed and locked in your voice.'],
  ['WEEK 03', 'Multi-Channel Launch', 'Outreach launches under strict daily safety caps. Replies handled by dedicated operators; first qualified calls land on calendars.'],
  ['WEEK 04+', 'Compounding Weekly Cadence', 'Steady vetted meetings with 1-page Pre-Call Briefs, CRM auto-sync, and weekly targeting calibration from AE feedback.']
];

export function renderHowWeWorkPageIntro() {
  return html`<section class="sp-hero">
  <div class="sp-in">
    <div class="sp-crumb"><a href="index.html">Home</a><span>/</span><b>How We Work</b></div>
    <p class="wkk">What we do &amp; how it works</p>
    <h1 class="sp-h1">You take the meeting and close the deal. <em>We run everything before it.</em></h1>
    <p class="sp-sub">SuprGTM is a managed AI-powered B2B sales development service—not another tool for your team to log into. Our internal multi-agent AI workforce and human GTM operators run the legwork end to end.</p>
    <div class="sp-ctas">
      <a class="btn" href="#book">Book a call <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
      <a class="pcmore" href="#sample">Try 1 free account <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></a>
    </div>

    <!-- Clean Handoff Boundary Strip -->
    <div class="sp-split">
      <div class="sp-zone ours">
        <span class="sp-ztag">SuprGTM runs this · End to end</span>
        <h3>From cold market to vetted invite</h3>
        <div class="sp-chips">
          <span>01 · Account List</span><span>02 · Live Signals</span><span>03 · Buyer Verification</span><span>04 · 1:1 Outreach</span><span>05 · Reply Handling</span><span class="hi">Vetted Calendar Invite + Brief</span>
        </div>
      </div>
      <div class="sp-zone yours">
        <span class="sp-ztag alt">You do this · The last mile</span>
        <h3>Show up prepared and win</h3>
        <p>Every invite arrives with a 1-page Pre-Call Brief. Your reps run discovery, demo, and closing—then rate the call in two clicks to sharpen next week's list.</p>
      </div>
    </div>

    <!-- AI Agents x Human GTM Operators + First 30 Days -->
    <div class="sp-block">
      <div class="chap"><b>AI × OPS</b><span>Inside the workforce</span><i></i></div>
      <div class="sp-2col">
        <article class="sp-card">
          <span class="ombadge">Multi-Agent AI Layer</span>
          <h3>Speed &amp; coverage at scale</h3>
          <p>Maps your total addressable market, cross-verifies contact data across waterfall sources, monitors funding/hiring/leadership signals daily, and synthesizes account research.</p>
        </article>
        <article class="sp-card alt">
          <span class="ombadge dark">Human GTM Operators</span>
          <h3>Nuance, judgment &amp; conversations</h3>
          <p>Validates ICP edge cases, reviews every 1:1 message for brand voice before it leaves, handles live objections and phone calls, and enforces our 5-point meeting check.</p>
        </article>
      </div>
    </div>

    <div class="sp-block">
      <div class="chap"><b>30 DAYS</b><span>Onboarding to steady pipeline</span><i></i></div>
      <div class="sp-tl">
        ${TIMELINE.map(([wk, title, desc]) => html`
          <article class="sp-tlc">
            <span class="sp-wk">${wk}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>
        `)}
      </div>
    </div>
  </div>
</section>`;
}
