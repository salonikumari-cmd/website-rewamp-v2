/* Floating Chat Trigger Button (.ic) */
import { html } from '../scripts/runtime.js';

export function renderChatLauncher($) {
  return html`<div class="ic ${$('icMode')}" style="--x: ${$('icX')}px; --y: ${$('icY')}px">
  <button type="button" class="icchat" onClick=${$('chatToggle')} aria-label="Chat with SuprGTM"><svg class="i1" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z"/></svg><svg class="i2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
</div>`;
}
