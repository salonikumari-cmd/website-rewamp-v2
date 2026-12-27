/* Chapter 04 — How It Works (#how) */
import { html } from '../scripts/runtime.js';

export function renderHowItWorksSection($) {
  return html`<section id="how" class="ks ${$('ksSeen')}" ref=${$('setHw')}><div class="chap"><b>04</b><span>How it works</span><i></i></div>
  <div class="kshead"><h2>You do the first step and the last one. <em>We run everything in between.</em></h2><p class="lead">Five stages executed by our 14-agent orchestration engine and senior GTM strategists. Click any stage to inspect.</p></div>
  <div class="ksgrid" onMouseEnter=${$('hwIn')} onMouseLeave=${$('hwOut')} onClick=${$('stopKs')}><i class="fcur ${$('cuKsC')}" style="left: ${$('cuKsX')}px; top: ${$('cuKsY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i>
    <div class="ksnav" role="tablist"><button type="button" role="tab" class="ksn ${$('ksn0')}" onClick=${$('ksg0')}><span>Account targeting</span><i><b style="width:${$('ksw0')}%"></b></i></button><button type="button" role="tab" class="ksn ${$('ksn1')}" onClick=${$('ksg1')}><span>Buying signals</span><i><b style="width:${$('ksw1')}%"></b></i></button><button type="button" role="tab" class="ksn ${$('ksn2')}" onClick=${$('ksg2')}><span>Personal outreach</span><i><b style="width:${$('ksw2')}%"></b></i></button><button type="button" role="tab" class="ksn ${$('ksn3')}" onClick=${$('ksg3')}><span>Follow-ups</span><i><b style="width:${$('ksw3')}%"></b></i></button><button type="button" role="tab" class="ksn ${$('ksn4')}" onClick=${$('ksg4')}><span>Booked meetings</span><i><b style="width:${$('ksw4')}%"></b></i></button></div>
    <div class="ksbody ${$('ksSt')}">
      <div class="ksblk ${$('ksb0')}">
        <h3>Account targeting</h3>
        <p class="kssub">Tell us about the customer you wish you had ten of.</p>
        <p class="ksdesc"><span class="rvw"><span class="rv">Our multi-agent graph cross-indexes your closed-won patterns against multi-source firmographics and off-database footprints. You sign off on the list before anyone is contacted.</span></span></p>
        <div class="ksdia k0">
          <div class="kschips"><span style="--d:0.0s">Win-Pattern Graph</span><span style="--d:0.08s">Off-DB Footprints</span><span style="--d:0.16s">Waterfall Verification</span><span style="--d:0.24s">Stack Telemetry</span></div>
          <svg class="kslines" viewBox="0 0 500 60" preserveAspectRatio="none" aria-hidden="true"><path d="M62.5 0V30H250V60" pathLength="1"/><path d="M187.5 0V30H250V60" pathLength="1"/><path d="M312.5 0V30H250V60" pathLength="1"/><path d="M437.5 0V30H250V60" pathLength="1"/></svg>
          <div class="kshub"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FB4F14" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M12 6l6 6-6 6"/></svg></div>
          <i class="ksstem"></i>
          <div class="kscard">
            <div class="kscardh"><b>Scored Target Universe</b><span class="kspill">Core Graph · <em class="kblur" style="font-style:normal">w:0.94</em></span></div>
            <div class="kstbl">
              <div class="ksth"><span>Account</span><span>Vertical &amp; Scale</span><span>Fit</span></div>
              <div class="kstr ksf" style="--d:0.0s"><span><i class="ksav a1">A</i>Aegis FinTech</span><span>Regulated FinTech, 240</span><span class="ksfit">95</span></div>
              <div class="kstr ksf" style="--d:0.32s"><span><i class="ksav a2">V</i>Vanguard Security</span><span>Cloud InfoSec, 380</span><span class="ksfit">92</span></div>
              <div class="kstr ksf" style="--d:0.64s"><span><i class="ksav a3">M</i>MedCore Clinics</span><span>28-Clinic Group, UAE</span><span class="ksfit">89</span></div>
              <div class="kstr ksf ksx" style="--d:0.96s"><span><i class="ksav a4">R</i>Relay Studio</span><span>SMB Agency, 35</span><span class="ksfit lo">Filtered</span></div>
            </div>
            <div class="kscta"><span>1,240 verified decision-makers mapped</span><b class="ksbtn">Client Sign-Off</b></div>
          </div>
          <div class="kstoast"><span class="ksok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span><div><b>Universe locked</b><span>1,240 verified accounts queued for signal monitoring</span></div></div>
        </div>
      </div>

      <div class="ksblk ${$('ksb1')}">
        <h3>Buying signals</h3>
        <p class="kssub">We reach buyers the week the pain becomes urgent.</p>
        <p class="ksdesc"><span class="rvw"><span class="rv">Specialized sub-agents continuously monitor executive posts, compliance milestones, regional expansions, and hiring spikes—scoring live timing before a single touch goes out.</span></span></p>
        <div class="ksdia k1">
          <div class="kstype"><span class="kstl">Signal Layer:</span><span class="kst on">Expansion &amp; Funding</span><span class="kst">Hiring Spikes</span><span class="kst">Social Commentary</span><span class="kst">Exec Moves</span></div>
          <p class="kslab">SuprGTM Signal Tensor · <span class="kblur">vec#884-α</span></p>
          <div class="kscard kssig"><span class="ksscore">95</span><div class="kssh"><i class="ksav a1">A</i><div><b>Aegis FinTech closed $32M Series B + 6 AE roles live</b><span>Multi-signal match · 2 hours ago</span></div></div>
            <p class="ksf" style="--d:0.0s">Aegis opened 6 enterprise AE roles and appointed a new VP of Sales last month—revenue headcount is scaling faster than outbound pipeline coverage.</p>
            <p class="ksnext ksf" style="--d:0.32s"><b>Operator Directive</b>Engage Elena Rostova, VP Sales, this week—anchor on Day-1 calendar coverage for incoming AEs.</p>
          </div>
          <p class="kslab">Internal Operator Pod</p>
          <div class="kscard ksslack"><span class="ksslogo"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FB4F14" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M12 6l6 6-6 6"/></svg></span><div><b>SuprGTM Orchestrator <em>INTERNAL</em> <span>9:14 AM</span></b><p>High-intent convergence on <strong>Aegis FinTech</strong> (score 95 · <span class="kblur">τ=0.91</span>). 1:1 draft queued for GTM Strategist sign-off.</p></div></div>
          <div class="kstoast"><span class="ksok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span><div><b>Timing verified</b><span>Routed to GTM Strategist for human QA</span></div></div>
        </div>
      </div>

      <div class="ksblk ${$('ksb2')}">
        <h3>Personal outreach</h3>
        <p class="kssub">You approve the voice before your market ever reads a word.</p>
        <p class="ksdesc"><span class="rvw"><span class="rv">Every email and LinkedIn touch is written 1-to-1 around a verified trigger in your brand voice, then inspected by a senior GTM strategist before dispatch.</span></span></p>
        <div class="ksdia k2">
          <div class="kschips"><span style="--d:0.0s">Live Signal Context</span><span style="--d:0.08s">Social Footprint</span><span style="--d:0.16s">Vertical Proof</span><span style="--d:0.24s">Brand Voice Guard</span></div>
          <svg class="kslines" viewBox="0 0 500 60" preserveAspectRatio="none" aria-hidden="true"><path d="M62.5 0V30H250V60" pathLength="1"/><path d="M187.5 0V30H250V60" pathLength="1"/><path d="M312.5 0V30H250V60" pathLength="1"/><path d="M437.5 0V30H250V60" pathLength="1"/></svg>
          <div class="kshub"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FB4F14" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M12 6l6 6-6 6"/></svg></div>
          <i class="ksstem"></i>
          <div class="kscard ksmail">
            <div class="kschan"><span class="on">Email</span><span>LinkedIn</span><span>Phone</span></div>
            <div class="ksmh"><span>To</span><b>Elena Rostova · VP Sales, Aegis FinTech</b></div>
            <div class="ksmh"><span>Subject</span><b>Pipeline coverage for the 6 incoming AEs</b></div>
            <div class="ksmb"><p class="ksf" style="--d:0.0s">Hi Elena — congrats on the Series B.</p><p class="ksf" style="--d:0.32s">Bringing on six enterprise AEs usually means a quarter of cold list-building before they close revenue. We put 5-point vetted buyer calls straight onto new reps' calendars from week one.</p><p class="ksf" style="--d:0.64s">Worth 20 minutes next week?</p></div>
            <div class="kscta"><span class="ksrev">✓ QA Approved by Senior GTM Strategist</span><b class="ksbtn">Dispatch</b></div>
          </div>
          <div class="kstoast"><span class="ksok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span><div><b>Dispatched via isolated warm domain</b><span>Dynamic deliverability guardrails active</span></div></div>
        </div>
      </div>

      <div class="ksblk ${$('ksb3')}">
        <h3>Follow-ups</h3>
        <p class="kssub">Experienced GTM operators handle every reply and objection.</p>
        <p class="ksdesc"><span class="rvw"><span class="rv">Replies across email, LinkedIn, and phone converge in one operator console. Nuanced questions, timing deferrals, and referrals get a thoughtful human response within hours.</span></span></p>
        <div class="ksdia k3">
          <div class="kscard ksthr"><div class="kssh"><i class="ksav a1">ER</i><div><b>Elena Rostova · VP Sales</b><span>Replied on LinkedIn · 9:42 AM</span></div></div><p>Relevant timing. How do you structure engagements, and how quickly can campaigns go live?</p></div>
          <div class="ksdrop"><i></i></div>
          <div class="kscard kssug"><p class="kssugl">Operator Response <span>Multi-Agent Context + Human QA</span></p><p class="ksf" style="--d:0.0s">We scope monthly volume around your target ACV on a 20-minute working session—and campaigns launch within 5 to 7 days on dedicated domains.</p><p class="ksf" style="--d:0.32s">Does Thursday at 3:00 PM work for a quick walkthrough?</p><div class="kscta"><span>Authority: Budget Owner · Intent: High</span><b class="ksbtn">Confirm &amp; Send</b></div></div>
          <div class="kstoast"><span class="ksok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span><div><b>Human-verified reply sent</b><span> Calendar slot locked within 90 minutes</span></div></div>
        </div>
      </div>

      <div class="ksblk ${$('ksb4')}">
        <h3>Booked meetings</h3>
        <p class="kssub">Confirmed on your calendar—with a 5-point Pre-Call Brief attached.</p>
        <p class="ksdesc"><span class="rvw"><span class="rv">Your closer walks in knowing the exact signal, authority, and pain point—and your post-call feedback continuously sharpens our campaign memory.</span></span></p>
        <div class="ksdia k4">
          <div class="kschips"><span style="--d:0.0s">Thread Context</span><span style="--d:0.08s">Deep Account Dossier</span><span style="--d:0.16s">5-Point Gate</span><span style="--d:0.24s">Calendar + CRM Sync</span></div>
          <svg class="kslines" viewBox="0 0 500 60" preserveAspectRatio="none" aria-hidden="true"><path d="M62.5 0V30H250V60" pathLength="1"/><path d="M187.5 0V30H250V60" pathLength="1"/><path d="M312.5 0V30H250V60" pathLength="1"/><path d="M437.5 0V30H250V60" pathLength="1"/></svg>
          <div class="kshub"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FB4F14" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M12 6l6 6-6 6"/></svg></div>
          <i class="ksstem"></i>
          <div class="kscard ksrec">
            <div class="kscardh"><div class="kssh"><i class="ksav a1">A</i><div><span>Calendar Handoff</span><b>Aegis FinTech · Discovery Call</b></div></div></div>
            <div class="ksstage"><span class="d">✓</span><span class="c">5/5 Vetted</span><span>Discovery</span><span>Closing</span></div>
            <div class="ksfld ksf" style="--d:0.0s"><span>Decision-Maker</span><b>Elena Rostova, VP Sales (Budget Owner)</b></div>
            <div class="ksfld ksf" style="--d:0.32s"><span>Scheduled</span><b>Thu, 3:00 PM · Google Meet (Confirmed)</b></div>
            <div class="ksfld ksf" style="--d:0.64s"><span>Quality Gate</span><b class="g">5 of 5 checks passed</b></div>
            <div class="ksfld ksf" style="--d:0.96s"><span>AE Brief</span><b>Scaling 6 enterprise AEs post-Series B; wants managed pipeline live before reps finish onboarding.</b></div>
          </div>
          <div class="kstoast"><span class="ksok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span><div><b>On your AE's calendar</b><span>5-Point Pre-Call Brief synced to Calendar &amp; CRM</span></div></div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
