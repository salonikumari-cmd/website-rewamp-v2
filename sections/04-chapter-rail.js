/* Right-Side Page Chapter Rail (.rail) */
import { html } from '../scripts/runtime.js';

export function renderChapterRail($) {
  return html`<nav class="rail ${$('railOn')}" aria-label="Page sections">${($('railItems') || []).map((r) => html`<a class="rl ${r.on}" href=${r.href}><span>${r.t}</span><i></i></a>`)}</nav>`;
}
