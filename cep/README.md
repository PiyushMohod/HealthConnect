# HealthConnect

**Integrated Health & Social Welfare Platform** — a client-side single-page web application for managing personal health records, medications, appointments, emergency SOS alerts, healthcare facility discovery, blood donor coordination, and care circle updates.

## Features

- **Patient Dashboard** — KPI summary cards, quick actions, health metrics & vitals chart (Chart.js), active medications, upcoming appointments, and care circle timeline.
- **Medicines & Reminders** — Track active/completed prescriptions with reminder polling notifications.
- **Appointments** — Schedule and manage doctor consultations and follow-ups.
- **Digital Health Vault** — Store and preview medical records and diagnostic reports.
- **Facility Finder (Map)** — Interactive Leaflet.js + OpenStreetMap directory of hospitals and clinics with Google Maps directions.
- **Emergency SOS** — Quick-access emergency helplines, emergency contact actions, and location sharing link.
- **Blood Donor Network** — Search donors by blood group, register as a donor, and broadcast urgent requests.
- **Care Circle** — Manage family/caregiver contacts and share health updates.
- **Profile & Vitals** — Manage personal medical profile, allergies, and data export/import (`localStorage`).

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript (Hash-based SPA router)
- [Chart.js](https://www.chartjs.org/) for vitals visualization
- [Leaflet.js](https://leafletjs.com/) + OpenStreetMap for interactive maps
- [Font Awesome 6](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) (`Inter` & `Poppins`)
- Browser `localStorage` & `sessionStorage` for offline-first persistence

## Demo Account

On first load, the app auto-signs in using the seeded demo account:

- **Email:** `demo@healthconnect.com`
- **Password:** `demo123`

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or serve the folder locally:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push the repository files to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose your branch (e.g., `main`) and folder (`/ (root)`), then click **Save**.

## Project Structure

```text
├── index.html          # Main SPA entry point
├── css/
│   └── styles.css      # Application styles
├── data/
│   └── seed.js         # Demo seed data
├── js/
│   ├── api.js          # Optional backend API adapter (falls back to localStorage)
│   ├── app.js          # Application bootstrap & reminder poller
│   ├── auth.js         # Client-side auth service
│   ├── components.js   # Shared UI helpers (toasts, modals, sound, nav)
│   ├── router.js       # Hash-based SPA router
│   ├── storage.js      # localStorage CRUD & import/export layer
│   └── views/          # Individual page views
├── .gitignore
└── README.md
```

## Notes

- This app ships with sample demo data (`data/seed.js`) and stores user changes locally in the browser (`localStorage`). It does not transmit health data to any external backend unless a local API server is configured at `http://localhost:5000/api`.
- For educational/demonstration purposes only — not intended for real clinical use.
