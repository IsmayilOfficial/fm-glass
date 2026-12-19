# FM Glass — Gaming Tracker

A responsive glassmorphism gaming dashboard and personal game tracker built with vanilla HTML, CSS, JavaScript, and an Express static server. Originally inspired by a frosted cyan glass layout, it now provides full client-side tracking persisted in `localStorage`.

![Active Games Dashboard](./docs/screenshots/active-games.png)

## Features

- **Responsive Cyan Glass Design**: Frosted glass shell over a cyan-mint gradient backdrop that adapts smoothly across desktop, tablet, and mobile viewports.
- **Working Sidebar & Mobile Navigation**: Switch between **Streams**, **Games** (active), **New** (upcoming & recent releases), and **Library**.
- **Interactive Game Tracking**: Drag completion progress sliders directly on each card, mark games complete in one click, log hours, add notes, and edit or delete games with undo support.
- **Live Search, Filters & Sorting**: Filter instantly by search text, platform (`PS5`, `PC`, `Xbox`, `Switch`), or status (`Playing`, `Completed`, `Paused`, `Backlog`), and sort by recent updates, progress, hours, or title.
- **Editable Profile & Avatar**: Customize display name, gamer tag, primary platform, bio, and avatar (default photo, illustrated presets, or uploaded image saved locally), plus JSON backup export and demo data reset.
- **Membership Plans Modal**: Compare Standard and Pro plans with a monthly/annual billing toggle and switch your local membership status directly.
- **Local Persistence**: All games, progress updates, profile settings, followed streams, and wishlisted releases are saved in browser `localStorage`.

## Screenshots

### Game Library
Browse and filter your full collection across every status (`Playing`, `Completed`, `Paused`, `Backlog`) and platform.

![Game Library](./docs/screenshots/library.png)

### Live Streams
Filter live and recorded gaming streams, follow creators, inspect stream details, and add featured games straight to your library.

![Live Streams](./docs/screenshots/streams.png)

### New & Upcoming Releases
Track recent launches and upcoming titles, toggle wishlist items, and move releases into your library without duplicates.

![New & Upcoming Releases](./docs/screenshots/new-releases.png)

### Membership Plans
Compare Standard and Pro tiers, toggle monthly or annual pricing, and update your local membership badge.

![Membership Plans Modal](./docs/screenshots/pro-modal.png)

### Mobile View
Responsive layout with a compact header, stacked game cards, slide-out profile drawer, and bottom tab navigation.

<p align="center">
  <img src="./docs/screenshots/mobile-view.png" alt="Mobile Responsive View" width="320" />
</p>

## Getting Started

### Prerequisites
- Node.js 18+ (tested with Node.js 22)
- npm

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Express server on port `3000` (`0.0.0.0`)
- `npm start` — Start the Express server for production
- `npm run build` — Run syntax checks on `server.js` and `app.js`
- `npm run lint` — Run syntax checks on `server.js` and `app.js`

## Project Structure

```text
.
├── docs/
│   └── screenshots/      # App screenshots embedded in this README
├── images/               # Cover art, navigation icons, and default avatar
├── app.js                # Interactive tracker logic and localStorage state
├── index.html            # Semantic layout and accessible modals
├── style.css             # Responsive cyan glass styling
├── server.js             # Express server serving static assets on port 3000
├── package.json
└── README.md
```

## Notes

- All data is stored locally in your browser via `localStorage`—no external database or account login is required.
- Plan selection inside the Membership Plans modal is a local preference; no payment is charged.
- Sample profile (`Alex Rivera`) and initial games can be edited or reset at any time from **Edit Profile → Reset Demo Data**.
