# SuprGTM — Website Revamp (v2)

AI-powered B2B sales development service website (**"We sell outcomes, not software."**).

## Project Structure
- `index.html` — SuprGTM Homepage v2 (interactive 10-chapter flagship experience with in-page case study reader, 1-account free sample request, live AI signal/brief/quality demos, interactive booking scheduler, and live SuprGTM assistant)
- `styles/fonts.css` — Local `@font-face` rules (`Instrument Serif` & `Inter Tight`)
- `styles/suprgtm.css` — SuprGTM v2 responsive stylesheet & animations
- `scripts/vendor/` — Local React, ReactDOM & `dc-runtime` (`support.js`)
- `assets/images/` — Official SuprGTM logo & painterly section backdrops
- `assets/fonts/` — Local `.woff2` font files & SIL Open Font License
- `server.py` / `start-preview.bat` — Zero-dependency local preview server
- `vercel.json` — Vercel static deployment config

## Run Locally
```bash
python server.py
```
Then open `http://localhost:8002` (or double-click `start-preview.bat` on Windows).
