# SuprGTM — Website Revamp v2

Modularized codebase from `SuprGTM website (1).zip`, organized with **every section in its own separate file** (zero sections merged).

## Directory Structure
- `index.html` — Entry HTML shell
- `styles/main.css` — Page styles & responsive breakpoints
- `assets/` — Official logo (`logo.png`) and six painterly background washes (`wash-mint.jpg`, `wash-butter.jpg`, `wash-blush.jpg`, `wash-cream.jpg`, `wash-sage.jpg`, `wash-ember.jpg`)
- `scripts/`
  - `runtime.js` — Self-contained Preact 10 + `htm` 3 runtime & `DCLogic` base class
  - `component.js` — Interactive page state, timers, demo cursors & event handlers
  - `template.js` — Top-level composition of all 25 section modules
  - `app.js` — Root mount (`#root`)
- `sections/` — **Every section & floating UI block in its own separate file:**
  1. `01-case-study-modal.js` — Case study full-screen dialog (`.csp`)
  2. `02-chat-launcher.js` — Floating chat launcher button (`.ic`)
  3. `03-chat-assistant.js` — SuprGTM live assistant dialog (`.chat`)
  4. `04-mobile-drawer.js` — Mobile/quick navigation drawer (`.mob-drawer`)
  5. `05-scroll-progress.js` — Top scroll progress bar (`.uxbar`)
  6. `06-sticky-header.js` — Sticky floating glass header (`.uxhd`)
  7. `07-back-to-top.js` — Floating back-to-top button (`.uxtop`)
  8. `08-hero.js` — Hero section & primary navbar (`#top`)
  9. `09-proof-strip.js` — Proof stats & client logo marquee (`.psec`)
  10. `10-problem.js` — Chapter 01: The problem (`#problem`)
  11. `11-compare.js` — Chapter 02: Why the usual fixes fail (`#compare`)
  12. `12-solution.js` — Chapter 03: Our answer & task handover (`#solution`)
  13. `13-how-it-works.js` — Chapter 04: How it works (`#how`)
  14. `14-stack.js` — Works with your stack & domain safety (`#stack`)
  15. `15-free-sample.js` — Try it on one account first (`#sample`)
  16. `16-quality.js` — Chapter 05: What keeps quality high (`#why`)
  17. `17-results.js` — Chapter 06: Results & interactive globe (`#results`)
  18. `18-testimonials.js` — Manifesto quote & client testimonials (`#testimonials`)
  19. `19-who-its-for.js` — Chapter 07: Who it's for (`#fit`)
  20. `20-plans.js` — Chapter 08: Plans (`#engage`)
  21. `21-founders.js` — Chapter 09: Who you'll work with (`#founders`)
  22. `22-faq.js` — Chapter 10: FAQ (`#faq`)
  23. `23-book-a-call.js` — 3-step strategy call scheduler (`#book`)
  24. `24-final-cta.js` — Final CTA banner (`#final`)
  25. `25-footer.js` — Footer & Bengaluru live IST clock (`#company`)

## Run Locally
```bash
python server.py
```
Then open `http://localhost:8002` (or double-click `start-preview.bat` on Windows).
