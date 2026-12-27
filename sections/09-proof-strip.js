/* Proof Stats & Client Logo Strip (.psec) */
import { html } from '../scripts/runtime.js';

export function renderProofStripSection($) {
  return html`<section class="psec">
  <div class="pstats"><div><b>[X]</b><span>Meetings held last month</span></div><div><b>[Y]</b><span>Led to a second call</span></div><div><b>[N]</b><span>Clients. Ask any of them.</span></div></div>
  <p class="plabel">Trusted by B2B sales teams</p>
  <div class="pband"><div class="pline" style="top: 0"></div><div class="pline" style="bottom: 0"></div>
    <div class="pwrap"><div class="pmq"><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div><div data-picture-slot="contain" class="plogo">Client logo</div></div></div>
  </div>
</section>`;
}
