/* SuprGTM Live Assistant Dialog (.chat) */
import { html } from '../scripts/runtime.js';

export function renderChatAssistant($) {
  return html`<div class="chat ${$('chatOn')}" role="dialog" aria-label="SuprGTM assistant">
  <div class="chath"><span class="chatav">S</span><div><b>SuprGTM assistant</b><span><i></i>Usually replies in a minute</span></div></div>
  <div class="chatb">${($('chatMsgs') || []).map((m) => html`<p class="cm ${m.w}">${m.t}</p>`)}</div>
  <div class="chatq">${($('chatQs') || []).map((q) => html`<button type="button" onClick=${q.go}>${q.t}</button>`)}</div>
</div>`;
}
