/* Chapter 05 ? What Keeps Quality High (#why) */
import { html } from '../scripts/runtime.js';

export function renderQualitySection($) {
  return html`<section id="why" class="wyx ${$('wySeen')}" ref=${$('setWy')}><div class="chap"><b>05</b><span>What keeps quality high</span><i></i></div>
  <div class="wyxh"><h2>AI does the reading. People do the deciding.</h2><p class="lead">Three things that make every meeting worth your time.</p>
    <div class="wyxtabs" role="tablist" onClick=${$('stopWy')}><i class="fcur ${$('cuWyC')}" style="left: ${$('cuWyX')}px; top: ${$('cuWyY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i><button type="button" role="tab" class="wyxt ${$('wyt0')}" onClick=${$('wyg0')} aria-selected=${$('wya0')}>AI-native outbound</button><button type="button" role="tab" class="wyxt ${$('wyt1')}" onClick=${$('wyg1')} aria-selected=${$('wya1')}>Live signals</button><button type="button" role="tab" class="wyxt ${$('wyt2')}" onClick=${$('wyg2')} aria-selected=${$('wya2')}>Meeting standard</button></div></div>
<div class="wy wyp ${$('wyp0')}">
  <div class="wywrap">
    <div class="wypanel ${$('wyPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('wyThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('wysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('wysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('wysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <p class="wyq"><span class="wyph ${$('wyPhd')}">Ask, research or take action</span>${$('wyText')}<span class="wycar"></span></p>
          <div class="wybar"><span class="wyic">+</span><svg class="wyic2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span class="wyauto">SuprGTM AI</span><span class="wysend ${$('wySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('wyShow')}">
        <div class="wyah"><i></i>${$('wyHead')}</div>
        ${($('wyA0')) ? html`<div class="wyrow"><b>Northstar Cloud</b><span>Series B, VP Sales</span><em>94</em></div><div class="wyrow"><b>Brightwave Labs</b><span>New Head of Revenue</span><em>91</em></div><div class="wyrow"><b>Kestrel Systems</b><span>Hiring 6 AEs, CRO</span><em>88</em></div>` : null}
        ${($('wyA1')) ? html`<div class="wymsg"><p>Hi Dana, congrats on the Series B. Teams scaling sales after a raise often hit the same wall: reps spending more time prospecting than closing. Worth a 20-minute call next week?</p><div class="wytags"><span>Personalized</span><span>SDR reviewed</span><span>Sends Tue 9:10 AM</span></div></div>` : null}
        ${($('wyA2')) ? html`<div class="wystat"><b>14</b><span>qualified meetings this week</span></div><div class="wych"><span>Email</span><i><u style="width: 57%"></u></i><em>8</em></div><div class="wych"><span>LinkedIn</span><i><u style="width: 29%"></u></i><em>4</em></div><div class="wych"><span>Calls</span><i><u style="width: 14%"></u></i><em>2</em></div>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">AI-native outbound that <em>understands</em> <em>your market</em></h2>
      <div class="rvw rvb"><i class="rcur" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></i><span class="rvh" aria-hidden="true"><i>+</i>Hover to see the details</span><div class="rv"><ul class="wyl">
        <li><i></i>Grounded in your ICP, your offer and your past wins</li>
        <li><i></i>Calibrated to the signals that show real buying intent</li>
        <li><i></i>AI doesn't get embarrassed. That's why a person checks every message.</li>
      </ul></div></div>
      <a class="wybtn" href="#ai">Learn more about how the native AI works <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    </div>
  </div>
</div>
<div class="wy wyrev wyp ${$('wyp1')}" ref=${$('setSy')}>
  <div class="wywrap">
    <div class="wypanel ${$('syPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('syThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('sysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('sysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('sysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <p class="wyq"><span class="wyph ${$('syPhd')}">Ask, research or take action</span>${$('syText')}<span class="wycar"></span></p>
          <div class="wybar"><span class="wyic">+</span><svg class="wyic2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span class="wyauto">SuprGTM AI</span><span class="wysend ${$('sySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('syShow')}">
        <div class="wyah"><i></i>${$('syHead')}</div>
        ${($('syA0')) ? html`<div class="wyrow"><b>ICP fit</b><span>Series B fintech, 180 people</span><em>86</em></div><div class="wyrow"><b>Why now</b><span>$32M raised, hiring 4 AEs</span><em>Hot</em></div><div class="wyrow"><b>Who to reach</b><span>Maya Chen, VP Sales</span><em>Go</em></div><div class="wyrow"><b>Angle</b><span>Ramp new AEs with booked meetings</span><em>✓</em></div>` : null}${($('syA1')) ? html`<div class="wyrow"><b>Brightwave Labs</b><span>New CRO started Monday</span><em>91</em></div><div class="wyrow"><b>Kestrel Systems</b><span>Hiring 6 account executives</span><em>88</em></div><div class="wyrow"><b>Lumen Grid</b><span>Expanding into the US</span><em>79</em></div><div class="wyrow"><b>Orbit Health</b><span>Contract with a competitor ends in May</span><em>74</em></div>` : null}${($('syA2')) ? html`<div class="wybrief"><p><small>Who</small>Maya Chen, VP Sales. Owns pipeline targets, reports to the CEO.</p><p><small>Why now</small>$32M Series B, 4 AE roles open, no SDR team today.</p><p><small>Open with</small>How they plan to ramp new AEs before Q2.</p><p><small>Watch for</small>Tried an agency in 2025; ask what went wrong.</p></div>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">Every buying signal becomes <em>a brief</em> <em>on your AE's desk</em></h2>
      <div class="rvw rvb"><i class="rcur" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></i><span class="rvh" aria-hidden="true"><i>+</i>Hover to see the details</span><div class="rv"><ul class="wyl">
        <li><i></i>Funding, hiring and leadership changes tracked across your accounts daily</li>
        <li><i></i>Each signal scored against your ICP before anyone reaches out</li>
        <li><i></i>Your AE gets the brief: who, why now, and what to open with</li>
      </ul></div></div>
      
    </div>
  </div>
</div>
<div class="wy wyp ${$('wyp2')}" ref=${$('setQy')}>
  <div class="wywrap">
    <div class="wypanel ${$('qyPh')}">
      <div class="wyglow"></div>
      <div class="wyflow"><i></i><i></i><i></i></div>
      <div class="wythink"><span class="wypill"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5"/></svg><b>${$('qyThink')}</b></span></div>
      <div class="wybranch"><svg class="wylines" viewBox="0 0 600 620" preserveAspectRatio="none" aria-hidden="true"><path d="M0 310 H150"/><path d="M150 310 C 230 310, 230 190, 330 190"/><path d="M150 310 H330"/><path d="M150 310 C 230 310, 230 430, 330 430"/><circle cx="150" cy="310" r="7" /></svg><span class="wysrc s0"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></i><b>${$('qysr0')}</b></span><span class="wysrc s1"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg></i><b>${$('qysr1')}</b></span><span class="wysrc s2"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg></i><b>${$('qysr2')}</b></span></div>
      <div class="wyask">
        <div class="wybox">
          <p class="wyq"><span class="wyph ${$('qyPhd')}">Ask, research or take action</span>${$('qyText')}<span class="wycar"></span></p>
          <div class="wybar"><span class="wyic">+</span><svg class="wyic2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span class="wyauto">SuprGTM AI</span><span class="wysend ${$('qySend')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
        </div>
      </div>
      <div class="wyans ${$('qyShow')}">
        <div class="wyah"><i></i>${$('qyHead')}</div>
        ${($('qyA0')) ? html`<div class="wychk ok"><i></i><b>ICP fit</b><span>86 / 100, Series B fintech</span></div><div class="wychk ok"><i></i><b>Decision-maker</b><span>VP Sales, owns the budget</span></div><div class="wychk ok"><i></i><b>Real need</b><span>Hiring 4 AEs, no SDR team</span></div><div class="wychk ok"><i></i><b>Timing</b><span>Wants outbound live this quarter</span></div><div class="wychk ok"><i></i><b>Confirmed interest</b><span>Replied and accepted the invite</span></div><p class="wyverd ok">Booked: Thu 3:00 PM on your AE's calendar</p>` : null}${($('qyA1')) ? html`<div class="wychk ok"><i></i><b>ICP fit</b><span>88 / 100, B2B SaaS</span></div><div class="wychk no"><i></i><b>Decision-maker</b><span>Individual contributor, no budget</span></div><div class="wychk ok"><i></i><b>Real need</b><span>Hiring 6 AEs</span></div><div class="wychk no"><i></i><b>Timing</b><span>Not looking until next year</span></div><div class="wychk ok"><i></i><b>Confirmed interest</b><span>Asked for more info</span></div><p class="wyverd no">Not booked. We keep nurturing instead of sending your AE a junk meeting.</p>` : null}${($('qyA2')) ? html`<div class="wychk ok"><i></i><b>Daily volume</b><span>Capped at 40 emails per inbox</span></div><div class="wychk ok"><i></i><b>Domain health</b><span>Warmed; SPF, DKIM and DMARC passing</span></div><div class="wychk ok"><i></i><b>Personalisation</b><span>Written for one person, not a list</span></div><div class="wychk ok"><i></i><b>Human review</b><span>Approved by your dedicated SDR</span></div><div class="wychk ok"><i></i><b>Opt-outs</b><span>Honoured within the hour</span></div><p class="wyverd ok">Ready to send from your domain</p>` : null}
      </div>
    </div>
    <div class="wyright">
      <h2 class="wyh">We've all had the call <em>with someone who couldn't buy.</em></h2>
      <div class="rvw rvb"><i class="rcur" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></i><span class="rvh" aria-hidden="true"><i>+</i>Hover to see the details</span><div class="rv"><ul class="wyl">
        <li><i></i>Is this a company you'd want as a customer?</li>
        <li><i></i>Can this person say yes, or bring in someone who can?</li>
        <li><i></i>Do they know why they're meeting you?</li>
        <li><i></i>Have they confirmed the time?</li>
      </ul></div></div>
      <p class="wynote">"Sounds interesting" doesn't get on your calendar.</p>
    </div>
  </div>
</div>
</section>`;
}
