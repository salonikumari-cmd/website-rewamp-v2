/* Chapter 09 ? Who You'll Work With (#founders) */
import { html } from '../scripts/runtime.js';

export function renderFoundersSection($) {
  return html`
<section id="founders" class="fd"><div class="chap"><b>09</b><span>Who you'll work with</span><i></i></div>
  <div class="fdbox">
    <div class="fdleft">
      <h2>These are the people writing to your buyers.</h2>
      <p>Small enough that you'll know who's writing to your buyers. We've been ignored by better people than your prospects.</p>
      <div class="fdbtns"><a class="fdmain" href=${$('fdHref')}>Meet the founders <span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a><a class="fdghost" href=${$('tmHref')}>Founding Team</a></div>
    </div>
    <div class="fdcards"><div class="fdcard"><div data-picture-slot="cover" class="fdphoto">Photo</div><div class="fdmeta"><b>Founder Name</b><span>Co-Founder</span></div></div><div class="fdcard"><div data-picture-slot="cover" class="fdphoto">Photo</div><div class="fdmeta"><b>Founder Name</b><span>Co-Founder</span></div></div></div>
  </div>
</section>`;
}
