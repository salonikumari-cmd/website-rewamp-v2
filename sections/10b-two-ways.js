/* Two Ways to Grow — Clean SuprGTM Tree vs. Multi-Branching Old-Way Tree (#two-ways) */
import { html } from '../scripts/runtime.js';

const WEEK = [
  ['MON', 0, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Handoff', 'h'], ['Legwork', 'l']]],
  ['TUE', 1, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Demo', 'd']],    [['Selling', 's'], ['Legwork', 'l']]],
  ['WED', 2, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]],
  ['THU', 3, [['Handoff', 'h'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Call', 'd']]],
  ['FRI', 4, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]]
];

const NEW_TASKS = ['List & Score', 'Find Buyers', 'Personalize', 'Outreach'];
const OLD_SETUP = ['Hire & ramp SDR', 'Buy 6+ tools', 'Domains & DNS'];
const OLD_TIER1 = ['Scrape CSVs', 'Scrub bounces', '23 tabs / acct', 'Guess buyer'];
const OLD_TIER2 = ['Cold copy', '5x bumps', 'LinkedIn DMs', 'Fix spam', 'Manual CRM'];

export function renderTwoWaysSection($) {
  return html`<section id="two-ways" class="tw">
  <div class="twin">
    <div class="twsplit ${$('twMode')}" onMouseEnter=${$('twIn')} onMouseLeave=${$('twOut')}>
      <!-- Fin.ai-style subtle 4-corner architectural registration marks -->
      <div class="twdots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>

      <!-- Full-sheet luminous high-key watercolor paper washes (crossfade smoothly) -->
      <span class="twbg bg-new" aria-hidden="true"></span>
      <span class="twbg bg-old" aria-hidden="true"></span>
      <span class="twgrain" aria-hidden="true"></span>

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
              <p>Reps hunt, research, and chase across tools and handoffs—leaving deals to whatever hours remain.</p>
            </div>
          </div>
          <p class="twfoot-line">Piling legwork on people doesn't scale. <b>An engine does, with you steering.</b></p>
        </div>
      </div>

      <div class="twright">
        <div class="twflow-wrap">

          <!-- ==========================================================
               UPPER TREE COMPARISON: SIMPLE TREE vs. MULTI-BRANCH TREE
               ========================================================== -->
          <div class="twtrees">

            <!-- 1. THE NEW WAY: CLEAN, SIMPLE SINGLE-BRANCH TREE -->
            <div class="twtree tr-new">
              <svg class="twloop" viewBox="0 0 196 230" fill="none" aria-hidden="true">
                <path d="M18 212 H12 Q2 212 2 202 V26 Q2 16 12 16 H185" stroke="rgba(11,61,46,.22)" stroke-width="1.25" />
                <path class="twpulse p-loop" d="M18 212 H12 Q2 212 2 202 V26 Q2 16 12 16 H185" stroke="#1F7A5A" stroke-width="1.75" stroke-linecap="round" />
                <path d="M179 12 L186 16 L179 20" stroke="rgba(11,61,46,.5)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span class="twloop-pill">Wins sharpen</span>

              <div class="twnode-pill">More targets</div>
              <span class="twstem" aria-hidden="true"><i></i></span>

              <div class="twnode-rect">Outbound legwork</div>
              <span class="twstem" aria-hidden="true"><i style="animation-delay:.35s"></i></span>

              <div class="twnode-agent">
                <span class="twag-ic" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>
                </span>
                <b>SuprGTM Engine</b>
              </div>

              <svg class="twbranches" viewBox="0 0 440 38" preserveAspectRatio="none" aria-hidden="true">
                <path d="M220 0 V14 M220 14 H52 Q44 14 44 22 V36 M220 14 H164 V36 M220 14 H276 V36 M220 14 H388 Q396 14 396 22 V36" stroke="rgba(11,61,46,.24)" stroke-width="1.25" fill="none" />
                <path class="twpulse p-b" d="M220 0 V14 H52 Q44 14 44 22 V36" stroke="#1F7A5A" stroke-width="1.8" fill="none" stroke-linecap="round" />
                <path class="twpulse p-b d1" d="M220 0 V14 H164 V36" stroke="#1F7A5A" stroke-width="1.8" fill="none" stroke-linecap="round" />
                <path class="twpulse p-b d2" d="M220 0 V14 H276 V36" stroke="#1F7A5A" stroke-width="1.8" fill="none" stroke-linecap="round" />
                <path class="twpulse p-b d3" d="M220 0 V14 H388 Q396 14 396 22 V36" stroke="#1F7A5A" stroke-width="1.8" fill="none" stroke-linecap="round" />
                <path d="M40 31 L44 37 L48 31 M160 31 L164 37 L168 31 M272 31 L276 37 L280 31 M392 31 L396 37 L400 31" stroke="rgba(11,61,46,.48)" stroke-width="1.25" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <div class="twtray">
                <div class="twtray-lbl">ENGINE RUNS</div>
                <div class="twtray-grid">
                  ${NEW_TASKS.map((t) => html`<div class="twtool">${t}</div>`)}
                </div>
              </div>

              <div class="twhandoff">
                <span class="twstem sm" aria-hidden="true"><i style="animation-delay:.7s"></i></span>
                <div class="twho-pill">Booked on calendar</div>
                <span class="twstem sm" aria-hidden="true"><i style="animation-delay:.9s"></i></span>
              </div>
            </div>

            <!-- 2. THE OLD WAY: MULTI-TIER, MULTI-BRANCHING TREE WITH SUB-BRANCHES & LOOP ARROWS -->
            <div class="twtree tr-old">
              <!-- Left & Right Loop-Back Return Arrows -->
              <svg class="twold-loops" viewBox="0 0 510 300" preserveAspectRatio="none" aria-hidden="true">
                <!-- Left return loop: Hire resets -> More targets -->
                <path d="M22 238 H8 Q2 238 2 230 V20 Q2 12 10 12 H188" stroke="rgba(143,50,11,.3)" stroke-width="1.2" fill="none" stroke-dasharray="3 2.5" />
                <path class="twpulse old-p" d="M22 238 H8 Q2 238 2 230 V20 Q2 12 10 12 H188" stroke="#D95B26" stroke-width="1.65" fill="none" />
                <path d="M183 8.5 L189 12 L183 15.5" stroke="rgba(143,50,11,.6)" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />

                <!-- Right return loop: Spam drop -> Domains & DNS -->
                <path d="M488 242 H502 Q508 242 508 234 V68 Q508 60 500 60 H456" stroke="rgba(143,50,11,.3)" stroke-width="1.2" fill="none" stroke-dasharray="3 2.5" />
                <path class="twpulse old-p d2" d="M488 242 H502 Q508 242 508 234 V68 Q508 60 500 60 H456" stroke="#D95B26" stroke-width="1.65" fill="none" />
                <path d="M461 56.5 L455 60 L461 63.5" stroke="rgba(143,50,11,.6)" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span class="twloop-pill old-l">Hire resets (90d)</span>
              <span class="twloop-pill old-r">Spam loop</span>

              <!-- Root Node -->
              <div class="twnode-pill sm">More targets</div>

              <!-- Branch Split 1: 1 -> 3 Setup Branches -->
              <svg class="twbr-svg s1" viewBox="0 0 440 22" preserveAspectRatio="none" aria-hidden="true">
                <path d="M220 0 V9 M220 9 H72 Q66 9 66 15 V21 M220 9 V21 M220 9 H368 Q374 9 374 15 V21" stroke="rgba(143,50,11,.32)" stroke-width="1.2" fill="none" />
                <path d="M62.5 17 L66 21.5 L69.5 17 M216.5 17 L220 21.5 L223.5 17 M370.5 17 L374 21.5 L377.5 17" stroke="rgba(143,50,11,.55)" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <div class="twold-row r3">
                ${OLD_SETUP.map((s) => html`<div class="twnode-rect sm">${s}</div>`)}
              </div>

              <!-- Converge 3 -> 1 Into Your Sales Team -->
              <svg class="twbr-svg s1" viewBox="0 0 440 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M66 0 V8 Q66 12 72 12 H220 M374 0 V8 Q374 12 368 12 H220 M220 0 V19" stroke="rgba(143,50,11,.32)" stroke-width="1.2" fill="none" />
                <path d="M216.5 15 L220 19.5 L223.5 15" stroke="rgba(143,50,11,.55)" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <div class="twnode-agent old-ag">
                <span class="twag-ic old-ic" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>
                </span>
                <b>Your Sales Team</b>
              </div>

              <!-- Branch Split 2: 1 -> 4 Research & List Branches -->
              <svg class="twbr-svg s2" viewBox="0 0 440 22" preserveAspectRatio="none" aria-hidden="true">
                <path d="M220 0 V9 M220 9 H54 Q48 9 48 15 V21 M220 9 H162 V21 M220 9 H278 V21 M220 9 H386 Q392 9 392 15 V21" stroke="rgba(143,50,11,.34)" stroke-width="1.2" fill="none" />
                <path d="M44.5 17 L48 21.5 L51.5 17 M158.5 17 L162 21.5 L165.5 17 M274.5 17 L278 21.5 L281.5 17 M388.5 17 L392 21.5 L395.5 17" stroke="rgba(143,50,11,.58)" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <!-- Frosted Multi-Tier Tray With Cross-Branching Sub-Tree -->
              <div class="twtray old-tray">
                <div class="twtray-lbl old-lbl">PILED ONTO YOUR REPS</div>
                <div class="twtray-grid g4">
                  ${OLD_TIER1.map((t) => html`<div class="twtool sm">${t}</div>`)}
                </div>

                <!-- Sub-Tree Cross-Branches: 4 Nodes Splitting & Crossing Into 5 Sub-Nodes -->
                <svg class="twsub-br" viewBox="0 0 420 26" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M48 0 V11 H36 V24 M48 11 H124 V24 M156 0 V11 H124 M156 11 H210 V24 M264 0 V11 H210 M264 11 H296 V24 M372 0 V11 H296 M372 11 H384 V24" stroke="rgba(143,50,11,.35)" stroke-width="1.15" fill="none" />
                  <path d="M48 4 L124 20 M156 4 L296 20 M264 4 L124 20 M372 4 L296 20" stroke="rgba(217,91,38,.26)" stroke-width="1" fill="none" stroke-dasharray="2.5 2.5" />
                  <path d="M32.5 20 L36 24.5 L39.5 20 M120.5 20 L124 24.5 L127.5 20 M206.5 20 L210 24.5 L213.5 20 M292.5 20 L296 24.5 L299.5 20 M380.5 20 L384 24.5 L387.5 20" stroke="rgba(143,50,11,.6)" stroke-width="1.15" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

                <div class="twtray-grid g5">
                  ${OLD_TIER2.map((t) => html`<div class="twtool sm sub">${t}</div>`)}
                </div>
              </div>

              <!-- Converging 5 -> 1 Bottleneck Funnel Into Hours Left Over -->
              <svg class="twbr-svg s3" viewBox="0 0 440 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M44 0 V7 Q44 11 50 11 H220 M132 0 V11 M220 0 V17 M308 0 V11 M396 0 V7 Q396 11 390 11 H220" stroke="rgba(143,50,11,.32)" stroke-width="1.15" fill="none" />
                <path d="M216.5 13 L220 17.5 L223.5 13" stroke="rgba(143,50,11,.55)" stroke-width="1.15" fill="none" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <div class="twho-pill old-ho">Hours left over</div>
              <span class="twstem xs old-st" aria-hidden="true"></span>
            </div>

          </div>

          <!-- Shared Bottom Frosted Paper Widget: A Rep's Week (Staggered Mon -> Fri Wave) -->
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
