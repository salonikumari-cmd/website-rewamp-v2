/* Two Ways to Grow — Split Editorial & Engine Flow Diagram (#two-ways) */
import { html } from '../scripts/runtime.js';

const OLD_DAYS = [
  ['MON', ['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']],
  ['TUE', ['Legwork', 'l'], ['Demo', 'd'], ['Legwork', 'l']],
  ['WED', ['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']],
  ['THU', ['Legwork', 'l'], ['Legwork', 'l'], ['Call', 'd']],
  ['FRI', ['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']]
];

const NEW_DAYS = [
  ['MON', ['Selling', 's'], ['Selling', 's'], ['Handoff', 'h']],
  ['TUE', ['Selling', 's'], ['Selling', 's'], ['Selling', 's']],
  ['WED', ['Selling', 's'], ['Selling', 's'], ['Selling', 's']],
  ['THU', ['Handoff', 'h'], ['Selling', 's'], ['Selling', 's']],
  ['FRI', ['Selling', 's'], ['Selling', 's'], ['Selling', 's']]
];

const MATRIX_ROWS = [
  '1 1 1 0 1 1 0 1 1 1 0 1',
  '1 0 1 1 0 1 1 0 1 1 1 0',
  '0 1 1 1 1 0 1 1 0 1 0 1',
  '1 1 0 1 0 1 1 1 1 0 1 1',
  '1 0 1 0 1 1 0 1 0 1 1 0',
  '0 1 1 0 1 0 1 1 1 0 0 1',
  '1 1 0 1 1 1 0 0 1 1 0 1'
];

export function renderTwoWaysSection($) {
  const isNew = $('twIsNew');
  const days = isNew ? NEW_DAYS : OLD_DAYS;
  const tasks = isNew
    ? ['List & Research', 'Find Buyers', 'Personalize', 'Outreach']
    : ['Build Lists', 'Account Prep', 'Chase Replies', 'Admin'];

  return html`<section id="two-ways" class="tw">
  <div class="twin">
    <div class="twsplit ${$('twMode')}">
      <div class="twleft">
        <div class="twl-top">
          <p class="wkk">Two ways to grow</p>
          <h2>Only one of them ends in <em>more closed deals.</em></h2>
          <p class="twlead">You can keep piling more work onto more people. Or let an engine carry it, so the team you have closes more with the hours it already has.</p>
          <div class="twswitch" role="tablist" aria-label="Two ways to grow">
            <button type="button" role="tab" class="twsw me ${$('tw1')}" aria-selected=${$('twa1')} onClick=${$('twg1')}>
              <span class="twdot"></span>The new way
            </button>
            <button type="button" role="tab" class="twsw ${$('tw0')}" aria-selected=${$('twa0')} onClick=${$('twg0')}>
              <span class="twdot"></span>The old way
            </button>
          </div>
          <div class="twmode-copy">
            ${isNew
              ? html`<h3>Grow by freeing your team</h3><p>The engine finds and readies your prospects. Reps stay on conversations and closing.</p>`
              : html`<h3>Grow by adding more work</h3><p>The team hunts, researches, and preps. Reps split every week between legwork and closing.</p>`}
          </div>
        </div>
        <div class="twl-foot">
          <p>Adding people to the legwork doesn't scale. <b>An engine does, with your team steering.</b></p>
        </div>
      </div>

      <div class="twright">
        <span class="twmesh m1" aria-hidden="true"></span>
        <span class="twmesh m2" aria-hidden="true"></span>
        <span class="twmesh m3" aria-hidden="true"></span>
        <div class="twbits top" aria-hidden="true">${MATRIX_ROWS.map((r) => html`<span>${r}</span>`)}</div>
        <div class="twbits bot" aria-hidden="true">${MATRIX_ROWS.map((r) => html`<span>${r}</span>`)}</div>

        <div class="twflow-wrap">
          <!-- Left return feedback loop (matches ElevenLabs return path) -->
          <svg class="twloop" viewBox="0 0 120 300" fill="none" aria-hidden="true">
            <path d="M116 254 H26 Q14 254 14 242 V30 Q14 18 26 18 H114" stroke="rgba(255,255,255,.45)" stroke-width="1.35" />
            <path d="M109 14 L116 18 L109 22" stroke="rgba(255,255,255,.65)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="twloop-pill">${isNew ? 'Every win sharpens' : 'New hire resets'}</span>

          <!-- Top Pill Node -->
          <div class="twnode-pill">More targets</div>
          <span class="twarr" aria-hidden="true"></span>

          <!-- Mid Card Node -->
          <div class="twnode-rect">${isNew ? 'Pipeline legwork' : 'Manual hunting & prep'}</div>
          <span class="twarr" aria-hidden="true"></span>

          <!-- Dark Hero Agent Pill -->
          <div class="twnode-agent ${isNew ? 'me' : 'old'}">
            <span class="twag-ic" aria-hidden="true">
              ${isNew
                ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>`
                : html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>`}
            </span>
            <b>${isNew ? 'SuprGTM Engine' : 'Your Sales Team'}</b>
          </div>

          <!-- 4-Way Orthogonal Branching Lines -->
          <svg class="twbranches" viewBox="0 0 440 42" preserveAspectRatio="none" aria-hidden="true">
            <path d="M220 0 V16 M220 16 H52 Q44 16 44 24 V40 M220 16 H164 V40 M220 16 H276 V40 M220 16 H388 Q396 16 396 24 V40" stroke="rgba(255,255,255,.55)" stroke-width="1.35" fill="none" />
            <path d="M40 35 L44 41 L48 35 M160 35 L164 41 L168 35 M272 35 L276 41 L280 35 M392 35 L396 41 L400 35" stroke="rgba(255,255,255,.7)" stroke-width="1.35" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          </svg>

          <!-- Frosted Tray With 4 Task Nodes -->
          <div class="twtray">
            <span class="twtray-lbl">${isNew ? 'HANDLED BY SUPRGTM' : 'PILED ONTO YOUR REPS'}</span>
            <div class="twtray-grid">
              ${tasks.map((t) => html`<span class="twtool">${t}</span>`)}
            </div>
          </div>

          <!-- Connector Into Frosted Glass Rep's Week Widget -->
          <div class="twhandoff">
            <span class="twarr sm" aria-hidden="true"></span>
            <span class="twho-pill">${isNew ? 'Vetted handoff to calendar' : 'Whatever hours remain'}</span>
            <span class="twarr sm" aria-hidden="true"></span>
          </div>

          <!-- Frosted Glass Widget (Image 2 Style): A Rep's Week -->
          <div class="twglass">
            <div class="twgh">
              <span class="twgt">
                <i class="twgdot"></i>
                <b>A rep's week</b>
              </span>
              <span class="twgstat">${isNew ? '13 selling · 2 handoffs' : '2 selling · 13 legwork'}</span>
            </div>
            <div class="twgdays">
              ${days.map(([day, s0, s1, s2]) => html`
                <div class="twgcol">
                  <em>${day}</em>
                  <span class="twgs ${s0[1]}">${s0[0]}</span>
                  <span class="twgs ${s1[1]}">${s1[0]}</span>
                  <span class="twgs ${s2[1]}">${s2[0]}</span>
                </div>
              `)}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
