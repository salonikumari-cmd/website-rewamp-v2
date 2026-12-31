/* Two Ways to Grow — Simple SuprGTM Flow vs. Tangled 22-Step Old Way (#two-ways) */
import { html } from '../scripts/runtime.js';

const WEEK = [
  ['MON', 0, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Handoff', 'h'], ['Legwork', 'l']]],
  ['TUE', 1, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Demo', 'd']],    [['Selling', 's'], ['Legwork', 'l']]],
  ['WED', 2, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]],
  ['THU', 3, [['Handoff', 'h'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Call', 'd']]],
  ['FRI', 4, [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']], [['Selling', 's'], ['Legwork', 'l']]]
];

const OLD_TIERS = [
  ['SETUP, HIRING & TOOL SPRAWL', [
    ['01', 'Write JD & interview'],
    ['02', '90-day SDR onboarding'],
    ['03', 'Buy 6+ data & send tools'],
    ['04', 'Buy secondary domains'],
    ['05', 'Configure SPF / DKIM / DMARC'],
    ['06', '21-day inbox warm-up']
  ]],
  ['DAILY HUNTING, SCRAPING & TAB-JUMPING', [
    ['07', 'Export raw CSV lists'],
    ['08', 'Dedupe against CRM'],
    ['09', 'Scrub bounced emails'],
    ['10', '23 browser tabs / account'],
    ['11', 'Read funding & job posts'],
    ['12', 'Guess decision-maker'],
    ['13', 'Hunt direct dial #s']
  ]],
  ['MANUAL WRITING, CHASING & CRM BABYSITTING', [
    ['14', 'Rewrite cold intros'],
    ['15', 'Stitch 5-step email bumps'],
    ['16', 'Manual LinkedIn requests'],
    ['17', 'Cold call blocks'],
    ['18', 'Chase ghosted replies'],
    ['19', 'Fix spam placement drops'],
    ['20', 'Log CRM stages by hand']
  ]],
  ['MANAGER OVERHEAD & PIPELINE LEAKAGE', [
    ['21', 'Sit on unqualified calls'],
    ['22', 'Reschedule no-shows'],
    ['23', 'Rewrite failing scripts'],
    ['24', 'Friday pipeline post-mortem']
  ]]
];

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
              <span class="twcount ok">2 simple steps for your team</span>
              <h3>Grow by freeing your team</h3>
              <p>Share your ICP once. SuprGTM runs the entire engine behind the scenes, and your reps spend their week closing.</p>
            </div>
            <div class="twlayer l-old">
              <span class="twcount bad">24 manual steps & reset loops</span>
              <h3>Grow by adding more work</h3>
              <p>Hiring, 6+ tools, DNS setup, 23 tabs per account, spam fires, and CRM admin—leaving deals to whatever hours remain.</p>
            </div>
          </div>
          <p class="twfoot-line">Piling legwork on people doesn't scale. <b>An engine does, with you steering.</b></p>
        </div>
      </div>

      <div class="twright">
        <div class="twflow-wrap">
          <!-- Dual-Stage Upper Comparison: Effortless 2-Node SuprGTM Line vs. Tangled 24-Step Old Way Maze -->
          <div class="twstages">

            <!-- STAGE A: THE NEW WAY (Ultra-Simple, Calm, Spacious Straight Line) -->
            <div class="twstage st-new">
              <div class="twsimple-card">
                <svg class="twsimple-loop" viewBox="0 0 180 188" fill="none" aria-hidden="true">
                  <path d="M56 172 H18 Q8 172 8 162 V24 Q8 14 18 14 H168" stroke="rgba(11,61,46,.22)" stroke-width="1.25" />
                  <path class="twpulse" d="M56 172 H18 Q8 172 8 162 V24 Q8 14 18 14 H168" stroke="#1F7A5A" stroke-width="1.8" stroke-linecap="round" />
                  <path d="M163 10 L170 14 L163 18" stroke="rgba(11,61,46,.5)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span class="twsimple-tag">Wins sharpen targeting</span>

                <div class="twnode-pill lg">
                  <span class="twstep-n">01</span>
                  <span>You share your ICP brief</span>
                </div>

                <span class="twstem tall" aria-hidden="true"><i></i></span>

                <div class="twnode-agent hero">
                  <span class="twag-ic" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>
                  </span>
                  <div class="twag-hero-txt">
                    <b>SuprGTM runs everything</b>
                    <small>AI agents + GTM operators handle all research, signals, outreach & replies</small>
                  </div>
                </div>

                <span class="twstem tall" aria-hidden="true"><i style="animation-delay:.45s"></i></span>

                <div class="twho-pill ok">02 · Vetted invite + brief lands on your calendar</div>
                <span class="twstem sm" aria-hidden="true"><i style="animation-delay:.8s"></i></span>
              </div>
            </div>

            <!-- STAGE B: THE OLD WAY (Dense 24-Step Tangled Operational Web & Failure Loops) -->
            <div class="twstage st-old">
              <div class="twmaze">
                <!-- Crisscrossing tangled dependency web & loop-back wires -->
                <svg class="twmaze-wires" viewBox="0 0 500 320" preserveAspectRatio="none" aria-hidden="true">
                  <g stroke="rgba(143,50,11,.24)" stroke-width="1.15" fill="none">
                    <path d="M55 24 C140 62, 30 92, 120 124 S260 88, 340 132 S160 198, 250 226" />
                    <path d="M435 28 C330 74, 465 104, 370 136 S205 166, 115 204 S310 258, 250 298" />
                    <path d="M185 26 V294 M315 26 V294" stroke-dasharray="3 3" />
                    <path d="M18 196 H6 V22 H92" />
                    <path d="M482 246 H494 V76 H418" />
                    <path d="M74 84 L412 152 M418 84 L82 156 M96 164 L396 238 M398 164 L104 238" stroke-opacity=".55" />
                  </g>
                  <path class="twmaze-pulse" d="M55 24 C140 62, 30 92, 120 124 S260 88, 340 132 S160 198, 250 298" stroke="#D95B26" stroke-width="1.6" fill="none" />
                  <path class="twmaze-pulse d2" d="M482 246 H494 V76 H418 L82 156 L396 238" stroke="#D95B26" stroke-width="1.5" fill="none" />
                </svg>

                <!-- Failure & Reset Loop Alerts -->
                <div class="twmaze-loops">
                  <span>↻ Rep quits — reset 90d</span>
                  <span>⚠ Domain spam >38%</span>
                  <span>↻ Stale CSVs & bounces</span>
                </div>

                ${OLD_TIERS.map(([lbl, items]) => html`
                  <div class="twm-tier">
                    <em class="twm-lbl">${lbl}</em>
                    <div class="twm-chips">
                      ${items.map(([n, txt]) => html`<span class="twm-chip"><i>${n}</i>${txt}</span>`)}
                    </div>
                  </div>
                `)}

                <div class="twm-choke">
                  <span class="twho-pill bad">Whatever hours remain at 4:30 PM Friday</span>
                </div>
              </div>
            </div>

          </div>

          <!-- Shared Bottom Outcome: Frosted Paper A Rep's Week (Staggered Mon -> Fri Wave) -->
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
