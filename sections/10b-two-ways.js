/* Two Ways to Grow — Animated Split Editorial & Live Signal Flow (#two-ways) */
import { html } from '../scripts/runtime.js';

const WEEK = [
  ['MON', 0, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Handoff', 'h'], ['Legwork', 'l']]],
  ['TUE', 1, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Demo', 'd']],    [['Selling', 's'], ['Legwork', 'l']]],
  ['WED', 2, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]],
  ['THU', 3, [['Handoff', 'h'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Call', 'd']]],
  ['FRI', 4, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]]
];

const TASKS = [
  ['List & Score', 'Build Lists', 0],
  ['Find Buyers', 'Research', 1],
  ['Personalize', 'Chase', 2],
  ['Outreach', 'Admin', 3]
];

const MATRIX_ROWS = [
  '1 1 1 0 1 1 0 1 1 1 0 1',
  '1 0 1 1 0 1 1 0 1 1 1 0',
  '0 1 1 1 1 0 1 1 0 1 0 1',
  '1 1 0 1 0 1 1 1 1 0 1 1',
  '1 0 1 0 1 1 0 1 0 1 1 0',
  '0 1 1 0 1 0 1 1 1 0 0 1'
];

export function renderTwoWaysSection($) {
  return html`<section id="two-ways" class="tw">
  <div class="twin">
    <div class="twsplit ${$('twMode')}" onMouseEnter=${$('twIn')} onMouseLeave=${$('twOut')}>
      <div class="twleft">
        <div class="twl-top">
          <p class="wkk">Two ways to grow</p>
          <h2>Only one ends in <em>more closed deals.</em></h2>
          <div class="twswitch" role="tablist" aria-label="Two ways to grow">
            <button type="button" role="tab" class="twsw me ${$('tw1')}" aria-selected=${$('twa1')} onClick=${$('twg1')}>
              <span class="twdot"></span><span>The new way</span><i class="twprog" aria-hidden="true"></i>
            </button>
            <button type="button" role="tab" class="twsw old ${$('tw0')}" aria-selected=${$('twa0')} onClick=${$('twg0')}>
              <span class="twdot"></span><span>The old way</span><i class="twprog" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div class="twl-bot">
          <div class="twstack twcopy-stack">
            <div class="twlayer l-new">
              <h3>Grow by freeing your team</h3>
              <p>The engine carries the legwork, so the team you have closes more with the hours it already has.</p>
            </div>
            <div class="twlayer l-old">
              <h3>Grow by adding more work</h3>
              <p>Reps hunt, research, and chase—leaving deals to whatever hours remain.</p>
            </div>
          </div>
          <p class="twfoot-line">Piling legwork on people doesn't scale. <b>An engine does, with you steering.</b></p>
        </div>
      </div>

      <div class="twright">
        <span class="twbg bg-new" aria-hidden="true"></span>
        <span class="twbg bg-old" aria-hidden="true"></span>
        <span class="twmesh m1" aria-hidden="true"></span>
        <span class="twmesh m2" aria-hidden="true"></span>
        <span class="twmesh m3" aria-hidden="true"></span>
        <div class="twbits top" aria-hidden="true">${MATRIX_ROWS.map((r) => html`<span>${r}</span>`)}</div>
        <div class="twbits bot" aria-hidden="true">${MATRIX_ROWS.map((r) => html`<span>${r}</span>`)}</div>

        <div class="twflow-wrap">
          <!-- Left return feedback loop + animated signal pulse -->
          <svg class="twloop" viewBox="0 0 196 230" fill="none" aria-hidden="true">
            <path d="M18 221 H12 Q2 221 2 211 V26 Q2 16 12 16 H191" stroke="rgba(255,255,255,.38)" stroke-width="1.35" />
            <path class="twpulse p-loop" d="M18 221 H12 Q2 221 2 211 V26 Q2 16 12 16 H191" stroke="rgba(255,255,255,.95)" stroke-width="1.8" stroke-linecap="round" />
            <path d="M185 12 L192 16 L185 20" stroke="rgba(255,255,255,.75)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="twloop-pill twstack">
            <span class="twlayer l-new">Wins sharpen</span>
            <span class="twlayer l-old">Hire resets</span>
          </div>

          <!-- Top Pill Node -->
          <div class="twnode-pill">More targets</div>
          <span class="twstem" aria-hidden="true"><i></i></span>

          <!-- Mid Card Node -->
          <div class="twnode-rect twstack">
            <span class="twlayer l-new">Outbound legwork</span>
            <span class="twlayer l-old">Manual hunting</span>
          </div>
          <span class="twstem" aria-hidden="true"><i style="animation-delay:.35s"></i></span>

          <!-- Dark Hero Agent Pill -->
          <div class="twnode-agent">
            <span class="twag-ic" aria-hidden="true">
              <span class="twstack">
                <span class="twlayer l-new"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg></span>
                <span class="twlayer l-old"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg></span>
              </span>
            </span>
            <div class="twstack twag-txt">
              <b class="twlayer l-new">SuprGTM Engine</b>
              <b class="twlayer l-old">Your Sales Team</b>
            </div>
          </div>

          <!-- 4-Way Orthogonal Branching Lines + Flowing Signal Pulses -->
          <svg class="twbranches" viewBox="0 0 440 42" preserveAspectRatio="none" aria-hidden="true">
            <path d="M220 0 V16 M220 16 H52 Q44 16 44 24 V40 M220 16 H164 V40 M220 16 H276 V40 M220 16 H388 Q396 16 396 24 V40" stroke="rgba(255,255,255,.42)" stroke-width="1.35" fill="none" />
            <path class="twpulse p-b" d="M220 0 V16 H52 Q44 16 44 24 V40" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" />
            <path class="twpulse p-b d1" d="M220 0 V16 H164 V40" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" />
            <path class="twpulse p-b d2" d="M220 0 V16 H276 V40" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" />
            <path class="twpulse p-b d3" d="M220 0 V16 H388 Q396 16 396 24 V40" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" />
            <path d="M40 35 L44 41 L48 35 M160 35 L164 41 L168 35 M272 35 L276 41 L280 35 M392 35 L396 41 L400 35" stroke="rgba(255,255,255,.72)" stroke-width="1.35" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          </svg>

          <!-- Frosted Tray With 4 Crossfading Task Nodes -->
          <div class="twtray">
            <div class="twtray-lbl twstack">
              <span class="twlayer l-new">ENGINE RUNS</span>
              <span class="twlayer l-old">REPS CARRY</span>
            </div>
            <div class="twtray-grid">
              ${TASKS.map(([tNew, tOld, idx]) => html`
                <div class="twtool twstack" style="--td:${idx * 45}ms">
                  <span class="twlayer l-new">${tNew}</span>
                  <span class="twlayer l-old">${tOld}</span>
                </div>
              `)}
            </div>
          </div>

          <!-- Connector Into Frosted Glass Rep's Week Widget -->
          <div class="twhandoff">
            <span class="twstem sm" aria-hidden="true"><i style="animation-delay:.7s"></i></span>
            <div class="twho-pill twstack">
              <span class="twlayer l-new">Booked on calendar</span>
              <span class="twlayer l-old">Hours left over</span>
            </div>
            <span class="twstem sm" aria-hidden="true"><i style="animation-delay:.9s"></i></span>
          </div>

          <!-- Frosted Glass Widget: A Rep's Week (Staggered Mon -> Fri Wave) -->
          <div class="twglass">
            <div class="twgh">
              <span class="twgt">
                <i class="twgdot"></i>
                <b>A rep's week</b>
              </span>
              <div class="twgstat twstack">
                <span class="twlayer l-new">13 selling · 2 handoffs</span>
                <span class="twlayer l-old">2 selling · 13 legwork</span>
              </div>
            </div>
            <div class="twgdays">
              ${WEEK.map(([day, dIdx, r0, r1, r2]) => html`
                <div class="twgcol" style="--wd:${dIdx * 55}ms">
                  <em>${day}</em>
                  ${[r0, r1, r2].map(([nSlot, oSlot]) => html`
                    <div class="twgs-wrap">
                      <span class="twgs new-f ${nSlot[1]}">${nSlot[0]}</span>
                      <span class="twgs old-f ${oSlot[1]}">${oSlot[0]}</span>
                    </div>
                  `)}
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
