/* Two Ways to Grow — How SuprGTM Works + Calm Calendar vs. Cluttered Old Way (#two-ways) */
import { html } from '../scripts/runtime.js';

const CAL_DAYS = [
  ['Mon 12', [
    { top: '8%', h: '38%', co: 'Halcyon Pay', who: 'VP Sales' },
    { top: '54%', h: '38%', co: 'Brightwave', who: 'CRO' }
  ]],
  ['Tue 13', [
    { top: '16%', h: '40%', co: 'Northstar', who: 'CISO · 11a', sel: true },
    { top: '64%', h: '30%', co: 'Kestrel', who: 'Demo' }
  ]],
  ['Wed 14', [
    { top: '12%', h: '36%', co: 'Lumen Grid', who: 'VP Eng' },
    { top: '54%', h: '38%', co: 'Orbit Health', who: 'COO' }
  ]],
  ['Thu 15', [
    { top: '18%', h: '36%', co: 'Veridian', who: 'CHRO' },
    { top: '62%', h: '32%', co: 'Crestline', who: 'Proposal' }
  ]],
  ['Fri 16', [
    { top: '8%', h: '38%', co: 'Solace AI', who: 'Founder' },
    { top: '52%', h: '38%', co: 'Meridian', who: 'Closing' }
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
              <p>You share your ICP once. Our AI agents and GTM operators score accounts, track buying signals, send 1:1 outreach, and handle every reply—putting vetted buyer calls straight onto your calendar.</p>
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
               NEW WAY: HOW SUPRGTM WORKS (TOP) -> CALM AE CALENDAR (BOTTOM)
               ============================================================ -->
          <div class="twstage st-new">
            <div class="tw-desk-clean">

              <!-- 1. How SuprGTM Works Behind the Scenes (Realistic Engine Card) -->
              <div class="tw-engwin">
                <div class="tw-engh">
                  <span class="tw-engbrand">
                    <i class="tw-engic" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>
                    </i>
                    <b>SuprGTM</b>
                    <span>AI agents + GTM operators</span>
                  </span>
                  <span class="tw-englive"><i></i>From your ICP brief</span>
                </div>

                <div class="tw-engsteps">
                  <div class="tw-estep">
                    <span class="tw-esic" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M8 11h6"/></svg>
                    </span>
                    <b>List & score</b>
                    <small>1,240 ICP accounts</small>
                  </div>

                  <i class="tw-earr" aria-hidden="true">→</i>

                  <div class="tw-estep">
                    <span class="tw-esic" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 4 8-8"/><path d="M16 8h4v4"/></svg>
                    </span>
                    <b>Live signals</b>
                    <small>Funding & hiring</small>
                  </div>

                  <i class="tw-earr" aria-hidden="true">→</i>

                  <div class="tw-estep">
                    <span class="tw-esic" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7z"/></svg>
                    </span>
                    <b>1:1 outreach</b>
                    <small>Email · LI · Phone</small>
                  </div>

                  <i class="tw-earr" aria-hidden="true">→</i>

                  <div class="tw-estep hi">
                    <span class="tw-esic" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m9 10 2 2 4-4"/></svg>
                    </span>
                    <b>Replies & vet</b>
                    <small>SDR + 5/5 check</small>
                  </div>
                </div>
              </div>

              <!-- Tactile Handoff Connector -->
              <div class="tw-pass">
                <i class="tw-pass-line" aria-hidden="true"></i>
                <span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F7A5A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>
                  Handed to your team's calendar — reps just close
                </span>
                <i class="tw-pass-line" aria-hidden="true"></i>
              </div>

              <!-- 2. What Your Team Sees: One Calm Calendar + Briefed Invite -->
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

                <!-- Attached Brief Footer Inside Calendar -->
                <div class="tw-calbrief">
                  <span class="tw-av sm">MC</span>
                  <div class="tw-invt">
                    <b>Maya Chen · CISO, Northstar</b>
                    <span>Tue 11:00 AM · $32M Series B · Brief attached</span>
                  </div>
                  <span class="tw-join">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
                    Join
                  </span>
                </div>
              </div>

            </div>
          </div>

          <!-- ============================================================
               OLD WAY: REALISTIC OVERWHELMED DESKTOP OF 4 LAYERED WINDOWS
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
