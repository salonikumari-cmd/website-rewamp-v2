/* Founding Team Pods Section (#team) */
import { html } from '../scripts/runtime.js';

const TEAM_PODS = [
  ['GTM Engineering & AI Agents', 'Founding Engineering Pod', 'Builds and tunes our multi-agent research, waterfall enrichment, signal scoring, and CRM sync infrastructure.'],
  ['Outbound Strategy & Copy', 'Founding GTM Pod', 'Translates your closed-won deals into sharp positioning, 1:1 messaging angles, and vertical playbooks buyers answer.'],
  ['SDR Operations & Qualification', 'Founding Operator Pod', 'Reviews daily sends, handles live buyer replies and calls within hours, and runs the 5-point qualification check + Pre-Call Briefs.'],
  ['Deliverability & Brand Safety', 'Infrastructure Pod', 'Manages isolated sending domains, DNS authentication, inbox warm-up, and daily spam-threshold monitoring below 0.3%.']
];

export function renderFoundingTeamSection() {
  return html`<section id="team" class="sp-team">
  <div class="sp-in">
    <div class="chap"><b>TEAM</b><span>The founding team behind your pod</span><i></i></div>
    <div class="sp-thead">
      <h2>Engineers and GTM operators <em>in the same room.</em></h2>
      <p>Every client account is backed by four specialist functions working together—so targeting, infrastructure, copy, and live conversations stay tight.</p>
    </div>
    <div class="sp-2col">
      ${TEAM_PODS.map(([role, tag, desc]) => html`
        <article class="sp-tcard">
          <div class="sp-ttop">
            <span data-picture-slot="cover" class="sp-tav">Team</span>
            <div>
              <span class="ombadge">${tag}</span>
              <h3>${role}</h3>
            </div>
          </div>
          <p>${desc}</p>
        </article>
      `)}
    </div>
  </div>
</section>`;
}
