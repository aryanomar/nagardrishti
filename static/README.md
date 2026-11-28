# NagarDrishti (नगर दृष्टि) — Smart Public Infrastructure Monitoring Portal
**Ministry of Housing and Urban Affairs (MoHUA) | Digital India**

---

## Included Features
1. **Tri-Lingual Support (EN / हिन्दी / ਪੰਜਾਬੀ):** Instant switching across all UI views, 7 infrastructure sectors, tracker, modals, and voice input (`en-IN`, `hi-IN`, `pa-IN`).
2. **Citizen & Field Reporting Portal:**
   - All 7 categories (`Roads & Potholes`, `Streetlights & Wires`, `Drainage Systems & Sewers`, `Public Toilets & Sanitation`, `Water Facilities & Pipelines`, `Waste Management & Garbage`, `Detected Public Hazards`) + hazard checklist.
   - Multi-photo upload with client-side Canvas JPEG compression, nearby duplicate check (`/api/nearby` within 30m) + `"Me Too"` endorsement.
   - Asset QR lookup & live camera QR scanning + gallery file fallback via locally vendored `html5-qrcode`.
   - Interactive Leaflet `Pick on map` pin confirmation + Nominatim geocoding.
   - Grievance Tracker with case-insensitive / trimmed ID matching (`ND-`, `CIV-`, `NGD-`, `INF-`), confirmed location map, 6-stage progress timeline, WhatsApp share, and interactive 5-star fix rating.
   - Drishti AI Assistant drawer (`Citizen Drafter`, `Ticket Explainer`, `Officer Query`, `Guide`), `+91` E.164 OTP login (`DEV_OTP=1` demo banner + 30s resend timer + 3-per-10m limit), and Feedback form (`support@nagardrishti.gov.in`).
3. **Officer Command & Field Patrol Dashboard:**
   - KPI strip, MoHUA AI Copilot search bar & quick chips, Executive AI Insights strip, Filter chips & Sort controls, 45-day heatmap temporal slider.
   - Interactive GIS map (4-tier severity shape/color pins vs density heatmap + 200m Sensitive Zones).
   - 4-bar Context Scoring card, Before/After drag slider, Misuse Review guard, Cluster Root-Cause card, editable Work Order (`MoHUA WO-4`) card, Team Workload drawer, CSV export, Printable A4 QR tags (`qrcode-generator`), and clustered Field Patrol route planner.
4. **Accessibility & Offline Resilience:**
   - Strictly `A- | A | A+` (`14px`–`22px` root `rem` scaling saved in `localStorage`), High Contrast mode, Dark/Light theme, mobile-first layout (`16px` gutter, tested at `360px` width), and locally vendored libraries under `separated/vendor/` (zero runtime CDN requirements).

---

## Quick Start

### Option A — Full Website + Backend API (Recommended)
```bash
pip install -r requirements.txt
DEV_OTP=1 uvicorn server:app --host 0.0.0.0 --port 3000
```
Open http://127.0.0.1:3000 (or `uvicorn backend.server:app --port 3000` if running from `backend/` layout).

### Option B — Offline Single-File Viewer
Open `standalone/index.html` (or `index-standalone.html`) directly in any modern browser (Chrome, Edge, Firefox). Notice live API persistence (`/api/issues`, `/api/otp/send`, `/api/feedback`) requires running Option A.

### Option C — Rebuild JS/HTML After Editing Source Modules (`source/`)
```bash
python3 generate_core_clean.py
python3 assemble_all.py
```
