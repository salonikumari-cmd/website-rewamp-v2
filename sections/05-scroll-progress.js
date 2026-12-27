/* Top Scroll Progress Bar (.uxbar) */
import { html } from '../scripts/runtime.js';

export function renderScrollProgress($) {
  return html`<div class="uxbar" aria-hidden="true"><i style="width: ${$('uxP')}%"></i></div>`;
}
