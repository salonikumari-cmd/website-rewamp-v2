import { html } from './runtime.js';
import { renderCaseStudyModal } from '../sections/01-case-study-modal.js';
import { renderChatLauncher } from '../sections/02-chat-launcher.js';
import { renderChatAssistant } from '../sections/03-chat-assistant.js';
import { renderMobileDrawer } from '../sections/04-mobile-drawer.js';
import { renderScrollProgress } from '../sections/05-scroll-progress.js';
import { renderStickyHeader } from '../sections/06-sticky-header.js';
import { renderBackToTop } from '../sections/07-back-to-top.js';
import { renderHeroSection } from '../sections/08-hero.js';
import { renderSubpageNav } from '../sections/08b-subpage-nav.js';
import { renderProofStripSection } from '../sections/09-proof-strip.js';
import { renderProblemSection } from '../sections/10-problem.js';
import { renderTwoWaysSection } from '../sections/10b-two-ways.js';
import { renderCompareSection } from '../sections/11-compare.js';
import { renderSolutionSection } from '../sections/12-solution.js';
import { renderHowItWorksSection } from '../sections/13-how-it-works.js';
import { renderStackSection } from '../sections/14-stack.js';
import { renderFreeSampleSection } from '../sections/15-free-sample.js';
import { renderQualitySection } from '../sections/16-quality.js';
import { renderResultsSection } from '../sections/17-results.js';
import { renderTestimonialsSection } from '../sections/18-testimonials.js';
import { renderWhoItsForSection } from '../sections/19-who-its-for.js';
import { renderOurModelSection } from '../sections/19b-our-model.js';
import { renderPlansSection } from '../sections/20-plans.js';
import { renderFoundersSection } from '../sections/21-founders.js';
import { renderFaqSection } from '../sections/22-faq.js';
import { renderBookACallSection } from '../sections/23-book-a-call.js';
import { renderFinalCtaSection } from '../sections/24-final-cta.js';
import { renderFooterSection } from '../sections/25-footer.js';
import { renderHowWeWorkPageIntro } from '../sections/26-page-how-we-work.js';
import { renderSolutionsPageIntro } from '../sections/27-page-solutions.js';
import { renderCaseStudiesPageIntro } from '../sections/28-page-case-studies.js';
import { renderWhySuprGtmPageIntro } from '../sections/29-page-why-suprgtm.js';
import { renderAboutUsPageIntro } from '../sections/30-page-about-us.js';
import { renderFoundingTeamSection } from '../sections/31-founding-team.js';

export function template(v) {
  const self = this;
  const $ = (path) => {
    const parts = path.split('.');
    let cur = parts[0] in v ? v[parts[0]] : self[parts[0]];
    for (let k = 1; k < parts.length && cur != null; k++) cur = cur[parts[k]];
    return cur;
  };
  const page = v.page || 'home';

  const chrome = html`
    ${renderCaseStudyModal($)}
    ${renderChatLauncher($)}
    ${renderChatAssistant($)}
    ${renderMobileDrawer($)}
    ${renderScrollProgress($)}
    ${renderStickyHeader($)}
    ${renderBackToTop($)}
  `;

  if (page === 'how-we-work') {
    return html`<div style="background: #FFFFFF">
      ${chrome}
      ${renderSubpageNav($)}
      ${renderHowWeWorkPageIntro($)}
      ${renderSolutionSection($)}
      ${renderHowItWorksSection($)}
      ${renderStackSection($)}
      ${renderFreeSampleSection($)}
      ${renderBookACallSection($)}
      ${renderFooterSection($)}
    </div>`;
  }

  if (page === 'solutions') {
    return html`<div style="background: #FFFFFF">
      ${chrome}
      ${renderSubpageNav($)}
      ${renderSolutionsPageIntro($)}
      ${renderWhoItsForSection($)}
      ${renderOurModelSection($)}
      ${renderPlansSection($)}
      ${renderFreeSampleSection($)}
      ${renderBookACallSection($)}
      ${renderFooterSection($)}
    </div>`;
  }

  if (page === 'case-studies') {
    return html`<div style="background: #FFFFFF">
      ${chrome}
      ${renderSubpageNav($)}
      ${renderCaseStudiesPageIntro($)}
      ${renderProofStripSection($)}
      ${renderResultsSection($)}
      ${renderTestimonialsSection($)}
      ${renderBookACallSection($)}
      ${renderFooterSection($)}
    </div>`;
  }

  if (page === 'why-suprgtm') {
    return html`<div style="background: #FFFFFF">
      ${chrome}
      ${renderSubpageNav($)}
      ${renderWhySuprGtmPageIntro($)}
      ${renderProblemSection($)}
      ${renderTwoWaysSection($)}
      ${renderCompareSection($)}
      ${renderQualitySection($)}
      ${renderFaqSection($)}
      ${renderBookACallSection($)}
      ${renderFooterSection($)}
    </div>`;
  }

  if (page === 'about-us') {
    return html`<div style="background: #FFFFFF">
      ${chrome}
      ${renderSubpageNav($)}
      ${renderAboutUsPageIntro($)}
      ${renderFoundersSection($)}
      ${renderFoundingTeamSection($)}
      ${renderBookACallSection($)}
      ${renderFooterSection($)}
    </div>`;
  }

  return html`<div style="background: #FFFFFF">
  ${chrome}
  ${renderHeroSection($)}
  ${renderProofStripSection($)}
  ${renderProblemSection($)}
  ${renderTwoWaysSection($)}
  ${renderCompareSection($)}
  ${renderSolutionSection($)}
  ${renderHowItWorksSection($)}
  ${renderStackSection($)}
  ${renderFreeSampleSection($)}
  ${renderQualitySection($)}
  ${renderResultsSection($)}
  ${renderTestimonialsSection($)}
  ${renderWhoItsForSection($)}
  ${renderOurModelSection($)}
  ${renderPlansSection($)}
  ${renderFoundersSection($)}
  ${renderFaqSection($)}
  ${renderBookACallSection($)}
  ${renderFinalCtaSection($)}
  ${renderFooterSection($)}
</div>`;
}
