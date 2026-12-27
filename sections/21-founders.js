/* Chapter 11 — Who You'll Work With (#founders) */
import { html } from '../scripts/runtime.js';

export function renderFoundersSection($) {
  return html`
<section id="founders" class="fd"><div class="chap"><b>11</b><span>Who you'll work with</span><i></i></div>
  <div class="fdbox">
    <div class="fdleft">
      <h2>Direct founder accountability on every pipeline we run.</h2>
      <p>Small enough that the founders architect your ICP and inspect campaign quality personally. Accountable enough that unvetted curiosity calls never count toward your number.</p>
      <div class="fdbtns"><a class="fdmain" href="#book">Book a call with a founder <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a><a class="fdghost" href="https://x.com/suprgtm" target="_blank" rel="noopener">Follow @suprgtm on X</a></div>
    </div>
    <div class="fdcards">
      <div class="fdcard"><div class="fdphoto fd-monogram"><span>SG</span><small>GTM &amp; Outcomes</small></div><div class="fdmeta"><b>Co-Founder</b><span>GTM Strategy &amp; Client Delivery</span></div></div>
      <div class="fdcard"><div class="fdphoto fd-monogram alt"><span>AI</span><small>Multi-Agent Core</small></div><div class="fdmeta"><b>Co-Founder</b><span>AI Workforce &amp; Systems</span></div></div>
    </div>
  </div>
</section>`;
}
