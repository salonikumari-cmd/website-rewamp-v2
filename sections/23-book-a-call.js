/* Strategy Call Booking Calendar (#book) */
import { html } from '../scripts/runtime.js';

export function renderBookACallSection($) {
  return html`<section id="book" class="bk">
  <div class="bkhead"><h2>Pick a time. Bring your hardest market.</h2><p>30 minutes with a SuprGTM founder. Zero slide decks—just your ICP and live buying signals.</p></div>
  <ol class="bksteps"><li class=${$('bks0')}><b>1</b>Pick a time</li><li class=${$('bks1')}><b>2</b>Your details</li><li class=${$('bks2')}><b>3</b>Confirmed</li></ol>
  <div class="bkwin">
    <div class="bkinfo">
      <span class="bkav bk-monogram">SG</span>
      <span class="bkwho">SuprGTM Founding Team</span>
      <h3>30 min strategy call</h3>
      <ul><li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2"/></svg>30 min</li><li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3"/></svg>Google Meet</li><li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>Asia/Kolkata (IST)</li></ul>
      <p class="bknote">We'll review your ICP, inspect live buying triggers in your market, and map what your first 30 days with SuprGTM will deliver.</p>
    </div>
    <div class="bkmain">${($('bkPick')) ? html`<div class="bkpick" onClick=${$('stopBk')}><i class="fcur ${$('cuBkC')}" style="left: ${$('cuBkX')}px; top: ${$('cuBkY')}px" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b></b></i><div class="bkcal">
      <div class="bkmh"><b>${$('bkMonth')} <span>${$('bkYear')}</span></b><span class="bknav"><button aria-label="Previous month" class=${$('bkPrevC')} onClick=${$('bkPrev')}>‹</button><button aria-label="Next month" class=${$('bkNextC')} onClick=${$('bkNext')}>›</button></span></div>
      <div class="bkgrid bkdow"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      <div class="bkgrid">
        ${($('bkDays') || []).map((d) => html`<button class="bkd ${d.c}" onClick=${d.go} aria-label=${d.l} tabindex=${d.ti}><span>${d.d}</span></button>`)}
      </div>
    </div>
    <div class="bkslots">
      ${($('bkHasDay')) ? html`
        <div class="bksh"><b>${$('bkDayLabel')}</b><span class="bkfmt"><button class=${$('bk12')} onClick=${$('bkSet12')}>12h</button><button class=${$('bk24')} onClick=${$('bkSet24')}>24h</button></span></div>
        <div class="bklist">
          ${($('bkTimes') || []).map((t) => html`<div class="bkt ${t.c}"><button class="bktb" onClick=${t.go}>${t.t}</button><button class="bkok" onClick=${t.ok} tabindex=${t.ti}>Confirm</button></div>`)}
        </div>
      ` : null}
    </div></div>` : null}${($('bkForm')) ? html`<div class="bkform">
        <button type="button" class="bkback" onClick=${$('bkBack')}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Change time</button>
        <h3>Enter your details</h3>
        <p class="bkwhen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4"/></svg>${$('bkAt')}</p>
        <label class="bkfl"><span>Full name <em>*</em></span><input name="name" type="text" autocomplete="name" placeholder="Alex Rivera" /><small class="bkerr">${$('bkEN')}</small></label>
        <label class="bkfl"><span>Work email <em>*</em></span><input name="email" type="email" autocomplete="email" placeholder="alex@yourcompany.com" /><small class="bkerr">${$('bkEE')}</small></label>
        <label class="bkfl"><span>Company website</span><input name="site" type="text" placeholder="yourcompany.com" /></label>
        <div class="bkfl"><span>Sales team size</span><div class="bkchips">${($('bkSizes') || []).map((z) => html`<button type="button" class=${z.c} onClick=${z.go} aria-pressed=${z.p}>${z.t}</button>`)}</div></div>
        <label class="bkfl"><span>Add guests</span><input name="guests" type="text" placeholder="co-founder@yourcompany.com" /><small class="bkhint">Optional — separate emails with a comma.</small></label>
        <label class="bkfl"><span>Who's the decision-maker you want ten more of?</span><textarea name="notes" rows="3" placeholder="e.g., CISOs at US Series B SaaS, or Founders of 20+ location healthcare chains"></textarea></label>
        <div class="bkact"><button type="button" class="bkcta" onClick=${$('bkSubmit')}>Confirm strategy call</button><span>Reschedule anytime from the invite.</span></div>
      </div>` : null}${($('bkFin')) ? html`<div class="bkdone2">
        <span class="bkchk"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>
        <h3>Locked in, ${$('bkFirst')}. That's one meeting booked without a cold email.</h3>
        <p>${$('bkAt')}</p>
        <div class="bksum"><div><span>Invite sent to</span><b>${$('bkMail')}</b></div><div><span>Where</span><b>Google Meet · Link in calendar invite</b></div><div><span>What to bring</span><b>Just your website URL &amp; target buyer profile</b></div></div>
        <div class="bkcal2"><span>Add to calendar</span><a href="#book">Google</a><a href="#book">Outlook</a><a href="#book">Apple</a></div>
        <button type="button" class="bkagain" onClick=${$('bkReset')}>Book another time</button>
      </div>` : null}</div>
  </div>
</section>`;
}
