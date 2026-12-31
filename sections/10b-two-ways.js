/* Two Ways to Grow — Realistic Cluttered Desktop vs. One Calm Calendar (#two-ways) */
import { html } from '../scripts/runtime.js';

const CAL_DAYS = [
  ['Mon 12', [
    { top: '10%', h: '34%', co: 'Halcyon Pay', who: 'VP Sales · 10a' },
    { top: '56%', h: '32%', co: 'Brightwave', who: 'CRO · 2p' }
  ]],
  ['Tue 13', [
    { top: '20%', h: '36%', co: 'Northstar', who: 'CISO · 11a', sel: true },
    { top: '66%', h: '28%', co: 'Kestrel', who: 'Demo · 3p' }
  ]],
  ['Wed 14', [
    { top: '14%', h: '32%', co: 'Lumen Grid', who: 'VP Eng · 10:30a' },
    { top: '54%', h: '34%', co: 'Orbit Health', who: 'COO · 2p' }
  ]],
  ['Thu 15', [
    { top: '22%', h: '32%', co: 'Veridian', who: 'CHRO · 11a' },
    { top: '64%', h: '30%', co: 'Crestline', who: 'Proposal · 3:30p' }
  ]],
  ['Fri 16', [
    { top: '10%', h: '34%', co: 'Solace AI', who: 'Founder · 10a' },
    { top: '52%', h: '34%', co: 'Meridian', who: 'Closing · 1:30p' }
  ]]
];

export function renderTwoWaysSection($) {
  return html`<section id="two-ways" class="tw">
  <div class="twin">
    <div class="twsplit ${$('twMode')}" onMouseEnter=${$('twIn')} onMouseLeave=${$('twOut')}>
      <div class="twdots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <span class="twbg bg-new" aria-hidden="true"></span>
      <span class="twbg bg-old" aria-hidden="true"></span>
      <span class="twgrain" aria-hidden="true"></span>

      <!-- Left Editorial Column -->
      <div class="twleft">
        <div class="twl-top">
          <p class="wkk">Two ways to grow</p>
          <h2>Only one ends in <em>more closed deals.</em></h2>
          <div class="twswitch" role="tablist" aria-label="Two ways to grow">
            <button type="button" role="tab" class="twsw me ${$('tw1')}" aria-selected=${$('twa1')} onClick=${$('twg1')}>
              <span class="twdot"></span><span>With SuprGTM</span><i class="twprog" aria-hidden="true"></i>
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
              <p>Your reps open one calm calendar of vetted buyer calls, each with a brief attached. Everything before the invite already happened.</p>
            </div>
            <div class="twlayer l-old">
              <h3>Grow by piling on legwork</h3>
              <p>Nineteen open tabs, half-built spreadsheets, spam drops, and unanswered bumps—squeezing actual selling into whatever Friday hours remain.</p>
            </div>
          </div>
          <p class="twfoot-line">Adding people to legwork doesn't scale. <b>An engine does, with your team steering.</b></p>
        </div>
      </div>

      <!-- Right Visual Workspace Stage -->
      <div class="twright">
        <div class="twstages">

          <!-- ============================================================
               NEW WAY: ONE CALM, REALISTIC AE CALENDAR + PRE-CALL BRIEF
               ============================================================ -->
          <div class="twstage st-new">
            <div class="tw-desk-clean">
              <div class="tw-calwin">
                <div class="tw-winbar">
                  <span class="tw-wdots"><i></i><i></i><i></i></span>
                  <span class="tw-wtab">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1F7A5A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                    <b>Calendar</b>
                    <span>Jan 12 – 16</span>
                  </span>
                  <span class="tw-wbadge ok">10 buyer calls</span>
                </div>

                <div class="tw-calgrid">
                  <div class="tw-times" aria-hidden="true">
                    <span>10a</span><span>12p</span><span>2p</span><span>4p</span>
                  </div>
                  ${CAL_DAYS.map(([dName, evs]) => html`
                    <div class="tw-cday">
                      <em>${dName}</em>
                      <div class="tw-cslot">
                        ${evs.map((ev) => html`
                          <div class="tw-cev ${ev.sel ? 'sel' : ''}" style="top:${ev.top};height:${ev.h}">
                            <b>${ev.co}</b>
                            <span>${ev.who}</span>
                          </div>
                        `)}
                      </div>
                    </div>
                  `)}
                </div>
              </div>

              <!-- Realistic Calendar Invite Popover Card -->
              <div class="tw-invite">
                <div class="tw-invh">
                  <span class="tw-av">MC</span>
                  <div class="tw-invt">
                    <b>Maya Chen · CISO, Northstar</b>
                    <span>Tue 11:00 – 11:30 AM · Google Meet</span>
                  </div>
                  <span class="tw-join">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
                    Join
                  </span>
                </div>
                <div class="tw-invtags">
                  <span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F7A5A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>
                    5/5 fit verified
                  </span>
                  <span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F7A5A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>
                    $32M Series B
                  </span>
                  <span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F7A5A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>
                    Brief attached
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- ============================================================
               OLD WAY: REALISTIC OVERWHELMED DESKTOP OF 5 LAYERED WINDOWS
               ============================================================ -->
          <div class="twstage st-old">
            <div class="tw-desk-mess">

              <!-- Window 1: Browser crammed with 19 tabs + half-broken CSV spreadsheet -->
              <div class="tw-mwin w-csv">
                <div class="tw-mtabs" aria-hidden="true">
                  <span class="on"><i class="f-csv"></i>leads_v4_final.csv</span>
                  <span><i class="f-in">in</i>Sales Nav (23)</span>
                  <span><i class="f-ml"></i>Bounces (14)</span>
                  <span><i class="f-dn"></i>SPF / DKIM</span>
                  <span><i class="f-cr"></i>CRM</span>
                  <em class="tw-mplus">+14</em>
                </div>
                <div class="tw-csv">
                  <div class="tw-csvh"><span>Account</span><span>Buyer</span><span>Email</span><span>Status</span></div>
                  <div class="tw-csvr"><span>Northstar</span><span>—</span><em>?</em><b class="b-err">Bounced</b></div>
                  <div class="tw-csvr"><span>Kestrel</span><span>Wrong VP</span><em>—</em><b class="b-warn">No reply</b></div>
                  <div class="tw-csvr"><span>Halcyon</span><span class="tw-cell-cur">typing…</span><em>?</em><b class="b-mute">Row 4 / 500</b></div>
                </div>
              </div>

              <!-- Middle 2-up overlapping mini-windows: Domain Spam Drop + Unanswered Bump Draft -->
              <div class="tw-mrow">
                <!-- Window 2: Domain Deliverability Warning -->
                <div class="tw-mwin w-spam">
                  <div class="tw-mwh">
                    <span class="tw-rdot"></span>
                    <b>Deliverability</b>
                    <em>38% spam</em>
                  </div>
                  <svg class="tw-spark" viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 12 H160 M0 28 H160" stroke="#F1ECE8" stroke-width="1"/>
                    <polyline points="2,8 28,10 54,13 80,19 106,25 132,31 158,36" fill="none" stroke="#D94E28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <polygon points="2,40 2,8 28,10 54,13 80,19 106,25 132,31 158,36 158,40" fill="rgba(217,78,40,.12)"/>
                  </svg>
                  <div class="tw-mwf"><span>2 domains paused</span><b>Fix DNS</b></div>
                </div>

                <!-- Window 3: Unanswered Sequence & SDR Turnover -->
                <div class="tw-mwin w-seq">
                  <div class="tw-mwh">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7A6A60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                    <b>Follow-up #4</b>
                    <em>0.4% reply</em>
                  </div>
                  <p class="tw-draft">"Hi <code class="tw-tok">{{first_name}}</code>, just bumping this to the top of your inbox…"</p>
                  <div class="tw-ramp">
                    <span class="tw-av sm off">JR</span>
                    <div class="tw-rampt">
                      <span>SDR #1 quit · New hire Day 12/90</span>
                      <i><u style="width:15%"></u></i>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Window 4: Their Actual Choked Mon-Fri Calendar Strip -->
              <div class="tw-mwin w-week">
                <div class="tw-mwh">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7A6A60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/></svg>
                  <b>Rep's calendar this week</b>
                  <span class="tw-wbadge bad">Only 2 calls</span>
                </div>
                <div class="tw-oldweek">
                  <div class="tw-owd"><em>Mon</em><span class="ow-l"><i class="ic-tbl"></i>Lists</span><span class="ow-l"><i class="ic-sr"></i>23 tabs</span></div>
                  <div class="tw-owd"><em>Tue</em><span class="ow-l"><i class="ic-ml"></i>Bumps</span><span class="ow-g">2p Demo</span></div>
                  <div class="tw-owd"><em>Wed</em><span class="ow-l"><i class="ic-tbl"></i>Scrub</span><span class="ow-l"><i class="ic-ge"></i>CRM</span></div>
                  <div class="tw-owd"><em>Thu</em><span class="ow-l"><i class="ic-ml"></i>Chasing</span><span class="ow-g">4p Intro</span></div>
                  <div class="tw-owd"><em>Fri</em><span class="ow-l"><i class="ic-ge"></i>Spam fix</span><span class="ow-l"><i class="ic-sr"></i>Review</span></div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>`;
}
