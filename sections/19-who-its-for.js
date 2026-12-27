/* Chapter 09 — Industries & Who It's For (#fit) */
import { html } from '../scripts/runtime.js';

export function renderWhoItsForSection($) {
  return html`<section id="fit" class="fitx"><div class="chap"><b>09</b><span>Industries &amp; who it's for</span><i></i></div>
  <div class="fitin">
    <h2 class="fith">Built for B2B teams selling high-value deals</h2>
    <div class="fitrow">
      <p>You win when you get in the room. <em>You're just not in enough rooms.</em></p>
      <p>Your best customers came from warm intros, <em>and referrals don't scale on command.</em></p>
      <p>Your closers spend more time hunting buyers <em>than closing active revenue.</em></p>
    </div>

    <div class="ind-grid">
      <div class="ind-card"><span class="ind-tag">Cybersecurity &amp; InfoSec</span><b>We book CISOs, CTOs &amp; VPs of Security</b><small>SOC 2 / ISO triggers · Cloud security hiring · Zero fear-mongering templates</small></div>
      <div class="ind-card"><span class="ind-tag">Healthcare &amp; Clinic SaaS</span><b>We book 20+ Location Clinic Founders &amp; COOs</b><small>Off-database multi-branch discovery across US, UK, UAE &amp; India</small></div>
      <div class="ind-card"><span class="ind-tag">B2B SaaS &amp; Revenue Tech</span><b>We book CROs, VPs of Sales &amp; RevOps Heads</b><small>New leadership windows · AE scaling surges · Peer-level ROI hooks</small></div>
      <div class="ind-card"><span class="ind-tag">HR Software &amp; People Tech</span><b>We book CHROs, VPs of People &amp; HR Directors</b><small>Multi-role hiring spikes · Distributed expansion · HRIS renewal windows</small></div>
      <div class="ind-card"><span class="ind-tag">EdTech &amp; Curriculum</span><b>We book Principals &amp; Multi-Campus Directors</b><small>Academic planning cycles · STEM/AI rollouts · Respectful institutional tone</small></div>
      <div class="ind-card"><span class="ind-tag">Cloud &amp; IT Consulting</span><b>We book CIOs, VPs of Engineering &amp; MDs</b><small>ERP &amp; cloud modernization · New regional hubs · Pre-RFP executive entry</small></div>
    </div>
  </div>
</section>`;
}
