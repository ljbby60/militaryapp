# LINKUP — Military Community PWA

A light-mode, iPhone Safari-ready Progressive Web App (**PWA**) for the military community featuring a clean white background, crisp dark typography, subtle light-gray surfaces, and sharp gold tactical highlights.

## Features

- **DFW Military Hub:** Searchable directory of Dallas–Fort Worth **VFW posts**, **USO centers**, **Commissaries**, and **PX / Exchanges** with live check-ins, Apple/Google Maps directions, and details.
- **State-by-State Networking:** All 50 states + D.C. chapters with primary installations, member rosters, rally boards, and one-tap message/call actions.
- **Messages & Tactical Video Calling:** Unit channels, direct peer threads, quick replies, and an encrypted video calling interface with optional live camera preview.
- **Secret Owner Vault:** Triple-tap the tiny pulsing gold dot next to `LINKUP` in the header (works on normal views and the Emergency Shutdown screen) → Passcode (`2112`) → smooth Face Scan (green checkmark + `"We're done!"` auto-advance) → Voice Verification → `"Welcome back, Joseph"`.
- **Live No-Code Owner Command Panel:**
  - Drag-and-drop (and mobile arrow) navigation reordering
  - Live branding (app title, subtitle, announcement banner, gold accent presets, passcode)
  - Custom header buttons & custom military locations
  - Emergency Shutdown protocol (keeping the triple-tap gold dot active for recovery)
  - Built-in AI Command Box for natural-language live edits

## PWA Files

- `index.html` — App shell with iOS Safari PWA meta tags (`apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `theme-color`)
- `styles.css` — Clean white light-mode tactical styling
- `app.js` — Full application logic with `localStorage` persistence and service worker registration
- `manifest.json` — Standalone web app manifest (`background_color: "#ffffff"`, gold `theme_color`)
- `sw.js` — Offline-capable service worker
- `icon.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — Square white-and-gold tactical icons

## Deploying as a Live Website

Host this folder as a static site over **HTTPS** (required by iOS Safari for service workers and "Add to Home Screen"):

- **GitHub Pages:** Settings → Pages → Deploy from branch `main` (root `/`)
- **Cloudflare Pages / Netlify / Vercel:** Connect `ljbby60/militaryapp` with no build step and publish directory `.`
- **Google Cloud:** Deploy via Cloud Run or Firebase Hosting