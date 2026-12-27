/* Two Ways to Grow — A Rep's Week (#two-ways) */
import { html } from '../scripts/runtime.js';

const OLD_WEEK = [
  ['MON', [['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']]],
  ['TUE', [['Legwork', 'l'], ['Demo', 'd'], ['Legwork', 'l']]],
  ['WED', [['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']]],
  ['THU', [['Legwork', 'l'], ['Legwork', 'l'], ['Call', 'd']]],
  ['FRI', [['Legwork', 'l'], ['Legwork', 'l'], ['Legwork', 'l']]]
];

const NEW_WEEK = [
  ['MON', [['Selling', 's'], ['Selling', 's'], ['Handoff', 'h']]],
  ['TUE', [['Selling', 's'], ['Selling', 's'], ['Selling', 's']]],
  ['WED', [['Selling', 's'], ['Selling', 's'], ['Selling', 's']]],
  ['THU', [['Handoff', 'h'], ['Selling', 's'], ['Selling', 's']]],
  ['FRI', [['Selling', 's'], ['Selling', 's'], ['Selling', 's']]]
];

export function renderTwoWaysSection($) {
  return html`<section id="two-ways" class="tw">
  <div class="twin">
    <div class="twhead">
      <p class="wkk">Two ways to grow</p>
      <h2>Only one of them ends in <em>more closed deals.</em></h2>
      <p class="twsub">You can keep piling more work onto more people. Or let an engine carry it, so the team you have closes more with the hours it already has.</p>
    </div>
    <div class="twtabs" role="tablist" aria-label="Compare a rep's week">
      <button type="button" role="tab" class="twtab ${$('tw0')}" aria-selected=${$('twa0')} onClick=${$('twg0')}>The old way</button>
      <button type="button" role="tab" class="twtab me ${$('tw1')}" aria-selected=${$('twa1')} onClick=${$('twg1')}><i></i>The new way</button>
    </div>
    <div class="twgrid">
      <article class="twcard old ${$('tw0')}">
        <div class="twtop">
          <span class="twtag">The old way</span>
          <h3>Grow by adding more work</h3>
          <div class="twflow">
            <span>More targets</span><i>→</i><span>The team hunts, researches, preps</span><i>→</i><span>Reps split between legwork and closing</span>
          </div>
        </div>
        <div class="twcal">
          <div class="twcalh"><b>A rep's week</b><span>2 selling slots</span></div>
          ${OLD_WEEK.map(([day, slots]) => html`
            <div class="twrow">
              <span class="twday">${day}</span>
              ${slots.map(([lbl, kind]) => html`<span class="twslot ${kind}">${lbl}</span>`)}
            </div>
          `)}
        </div>
      </article>
      <article class="twcard new ${$('tw1')}">
        <div class="twtop">
          <span class="twtag me"><i></i>The new way</span>
          <h3>Grow by freeing your team</h3>
          <div class="twflow">
            <span>More targets</span><i>→</i><span>The engine finds and readies your prospects</span><i>→</i><span>Reps stay on conversations and closing</span>
          </div>
        </div>
        <div class="twcal">
          <div class="twcalh"><b>A rep's week</b><span class="g">13 selling + 2 handoffs</span></div>
          ${NEW_WEEK.map(([day, slots]) => html`
            <div class="twrow">
              <span class="twday">${day}</span>
              ${slots.map(([lbl, kind]) => html`<span class="twslot ${kind}">${lbl}</span>`)}
            </div>
          `)}
        </div>
      </article>
    </div>
    <p class="twfoot">Adding people to the legwork doesn't scale. <b>An engine does, with your team steering.</b></p>
  </div>
</section>`;
}
