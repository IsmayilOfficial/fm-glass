# FM Glass — Gaming Tracker

A responsive glassmorphism gaming dashboard and personal game tracker built with vanilla HTML, CSS, JavaScript, and a lightweight Express static server. It preserves the signature frosted cyan glass look while offering both **Light Glass** and **Dark Glass** themes, accent color presets, play session logging, backlog priority picking, and zero-backend persistence in browser `localStorage`.

![FM Glass Active Games — Light Glass](./docs/screenshots/active-games.png)

## Table of Contents

- [Features](#features)
- [Preview Screenshots](#preview-screenshots)
- [Layout Overview (ASCII Mockup)](#layout-overview-ascii-mockup)
- [Local Storage Architecture](#local-storage-architecture)
- [Installation & Getting Started](#installation--getting-started)
- [Project Structure](#project-structure)
- [Server Routes & Scripts](#server-routes--scripts)
- [Customization & Notes](#customization--notes)

---

## Features

### Game Tracking & Library Management
- **Active Games & Full Library Views**: Switch between currently playing titles (`Games`) and your complete collection (`Library`) spanning `Playing`, `Completed`, `Paused`, and `Backlog` statuses.
- **Interactive Progress Sliders**: Drag completion bars (`0–100%`) directly on any game card with live percentage feedback. Reaching `100%` automatically moves a game to `Completed`; sliding below `100%` reopens it as `Playing`.
- **Add, Edit & Delete with Undo**: Full modal form supporting title, platform (`PS5`, `PC`, `Xbox`, `Switch`), genre, status, backlog priority (`High`, `Normal`, `Low`), hours played, 5-star rating, progress nudges (`-5%` / `+5%`), cover artwork, and personal notes. Deleting a game opens a confirmation dialog and displays an **Undo** toast banner.
- **Quick Card Actions**: One-click `+1h` session log (with **Undo**), Play History modal trigger, **Start Playing** button on `Backlog` / `Paused` titles (with **Undo**), **Mark Completed** check button, Edit, and Delete.
- **Live Summary Strip**: Real-time counts for Active games, Completed games, Average completion percentage, and total Hours logged.

### Play History, Ratings & Backlog Picker
- **Play History & Session Log Modal**: Track individual play sessions with hours, post-session progress snapshot, note, and timestamp. Includes quick-duration presets (`+0.5h`, `+1h`, `+2h`, `+3h`) and per-session deletion that automatically subtracts the session's hours from the game total.
- **5-Star Game Ratings**: Rate titles from `1` to `5` stars (with a Clear option) inside either the Edit Game modal or the Play History modal. Ratings appear on cards (`★ X/5`) and power the **Highest rated** sort mode.
- **Weighted "Pick Next" Backlog Roulette**: Suggests what to play next from your `Backlog` and `Paused` games, weighted by priority (`High: 4`, `Normal: 2`, `Low: 1`) and respecting the active platform filter. Supports **Roll Again** and one-click **Start Playing**.

### Discovery, Appearance & Account Controls
- **Live Search, Filters & 7 Sort Modes**: Instant search across title, platform, genre, priority, and notes. Combine platform and status filters with sorting by:
  - `Recently updated`
  - `Backlog priority`
  - `Highest rated`
  - `Highest progress` / `Lowest progress`
  - `Most hours`
  - `Title A–Z`
- **Live Streams Tab**: Filter curated streams by `All`, `Live`, `Following`, or `Recorded`; toggle Follow state (persisted locally); open stream details; and add featured games directly to your library.
- **New & Upcoming Tab**: Browse recent launches and upcoming releases (`All`, `Upcoming`, `Just Released`, `Wishlisted`), toggle wishlist state, and add titles to your library with duplicate prevention.
- **Dual Glass Themes & Accent Presets**: Toggle between **Light Glass** and **Dark Glass** and choose from 5 persisted accent palettes (`Cyan Lagoon`, `Ocean Cobalt`, `Emerald Mint`, `Sunset Amber`, `Rose Quartz`).
- **Editable Profile & Avatar**: Update display name, gamer tag (`@handle` auto-prefixed), primary platform, bio, and avatar (default photo, 4 SVG monogram presets, or locally uploaded photo).
- **Membership Plans Modal**: Compare **Standard** and **Pro Member** plans with a monthly/annual (`Save 25%`) billing toggle and switch your local membership badge immediately.
- **Responsive & Accessible**: Slide-out navigation drawer and bottom tab bar on mobile, keyboard `Escape` modal dismissal, semantic dialog roles, `aria-pressed`/`aria-current` states, and `prefers-reduced-motion` support.

---

## Preview Screenshots

### Dark Glass Mode
Switch between Light Glass and Dark Glass from the sidebar appearance bar alongside 5 accent color swatches.

![FM Glass Active Games — Dark Glass](./docs/screenshots/dark-glass.png)

### Game Library
Browse every status (`Playing`, `Completed`, `Paused`, `Backlog`) with combined platform and status filters, ratings, and quick actions.

![Game Library](./docs/screenshots/library.png)

### Play History & Session Log
Log individual sessions using quick-duration presets (`+0.5h` to `+3h`), update progress and star ratings, and manage your session timeline.

![Play History Modal](./docs/screenshots/play-history.png)

### Weighted Backlog Picker
Use **Pick Next** to roll a priority-weighted suggestion from your backlog and paused games.

![Backlog Picker Modal](./docs/screenshots/backlog-picker.png)

### Live Streams & New Releases
| Live Streams | New & Upcoming |
| --- | --- |
| ![Live Streams](./docs/screenshots/streams.png) | ![New & Upcoming Releases](./docs/screenshots/new-releases.png) |

### Membership Plans & Mobile View
| Membership Plans Modal | Mobile Responsive View |
| --- | --- |
| ![Membership Plans Modal](./docs/screenshots/pro-modal.png) | <img src="./docs/screenshots/mobile-view.png" alt="Mobile Responsive View" width="280" /> |

---

## Layout Overview (ASCII Mockup)

```text
Desktop (>= 900px)
+-----------------------------------------------------------------------------+
|  [Sidebar: 276px]      |  Active Games                [Pick Next] [+ Add]   |
|                        |  -----------------------------------------------   |
|      ( Avatar )        |  3 Active   1 Completed   55% Avg   149h Logged    |
|     Alex Rivera        |  -----------------------------------------------   |
|  @arivera · Standard   |  [ Search... ]  [All|PS5|PC|Xbox|Switch] [Sort v]  |
|                        |                                                    |
|  > Streams          4  |  +----------------------------------------------+  |
|  > Games (active)   3  |  | [Cov]  Assassin's Creed Valhalla        68%  |  |
|  > New              4  |  |        PS5 · Action RPG · 44h · ★ 4/5        |  |
|  > Library          6  |  |        [============o-----]  [+1h][H][✓][✎] |  |
|                        |  +----------------------------------------------+  |
|  [Dark Glass] o o o o  |  +----------------------------------------------+  |
|  +------------------+  |  | [Cov]  Spider-Man: Miles Morales        85%  |  |
|  | Join Pro for     |  |  |        PS5 · Action · 18h · ★ 5/5            |  |
|  | free games. [🎮] |  |  |        [===============o--]  [+1h][H][✓][✎] |  |
|  +------------------+  |  +----------------------------------------------+  |
+-----------------------------------------------------------------------------+

Mobile (< 900px)
+-----------------------------------+
| [=]       Active Games     (Av)   |  <- sticky header (58px)
+-----------------------------------+
| Active Games                      |
| [   Pick Next   ] [  + Add Game ] |
| 3 Active        1 Completed       |
| 55% Avg         149h Logged       |
| [ Search games, genres, notes  ]  |
| [All | PS5 | PC | Xbox | Switch]  |
| +-------------------------------+ |
| | [Cov] AC Valhalla             | |
| |       [==========o-----]      | |
| | 68%       [+1h][H][✓][✎][🗑] | |
| +-------------------------------+ |
+-----------------------------------+
| Streams | Games | New | Library   |  <- fixed bottom nav (62px)
+-----------------------------------+
```

---

## Local Storage Architecture

FM Glass runs 100% client-side with no external database or backend API. All mutable state is stored as a single JSON document in `window.localStorage` under the key:

```text
fm_glass_tracker_v1
```

### State Lifecycle

```text
Browser load
   └─> loadState()
         ├─ Missing / corrupt JSON ──> createDefaultState()
         └─ Valid JSON ─────────────> normalizeState() ──> renderApp()

User mutation (slider, session log, profile, theme, wishlist, follow, plan)
   └─> Update in-memory `state`
         └─> saveState() ──> localStorage.setItem('fm_glass_tracker_v1', JSON.stringify(state))
               ├─ Success ──> renderApp() / toast feedback
               └─ QuotaExceededError ──> Toast warning to remove custom uploaded images
```

### Schema Reference

```json
{
  "profile": {
    "name": "Alex Rivera",
    "handle": "@arivera",
    "platform": "PS5",
    "bio": "Focusing on story-driven adventures and weekend co-op.",
    "avatarId": "user-default",
    "customAvatarDataUrl": "",
    "isPro": false,
    "billing": "monthly"
  },
  "preferences": {
    "theme": "light",
    "accent": "cyan"
  },
  "games": [
    {
      "id": "game-valhalla",
      "title": "Assassin's Creed Valhalla",
      "platform": "PS5",
      "genre": "Action RPG",
      "status": "Playing",
      "priority": "High",
      "progress": 68,
      "hours": 44,
      "rating": 4,
      "coverId": "assassins",
      "customCoverDataUrl": "",
      "notes": "Halfway through the Sciropescire arc.",
      "sessions": [
        {
          "id": "ses-val-2",
          "hours": 2,
          "progress": 68,
          "note": "Completed the Sciropescire fortress siege.",
          "createdAt": 1766462970000
        }
      ],
      "updatedAt": 1766462970000
    }
  ],
  "followedStreamIds": ["st-1"],
  "wishlistedReleaseIds": ["rel-1", "rel-2"]
}
```

### Key Design Decisions
- **Normalization & Forward Compatibility**: `normalizeState()`, `normalizeGame()`, and `normalizeSession()` sanitize every field on startup and during JSON backup imports—clamping numeric ranges (`progress: 0–100`, `hours: 0–9999`, `rating: 0–5`, session `hours: 0.5–99`), validating enums (`platform`, `status`, `priority`, `theme`, `accent`), truncating overly long strings, and verifying custom images start with `data:image/`.
- **Image Quota Optimization**: Uploaded custom avatars (`220px` max) and game covers (`256px` max) are resized client-side on an offscreen `<canvas>` and encoded as JPEG data URLs (`quality: 0.84`) before persisting to `localStorage`.
- **Safe Static Catalogs**: Streams (`STREAMS_DATA`), upcoming releases (`RELEASES_DATA`), cover presets (`PRESET_COVERS`), avatar presets (`PRESET_AVATARS`), and accent themes (`ACCENT_PRESETS`) live in memory inside `app.js`, keeping stored payloads compact while persisting only user choices (`followedStreamIds`, `wishlistedReleaseIds`).
- **Backup & Restore Controls**: From **Edit Profile**, users can:
  - **Export JSON** — downloads `fm-glass-backup.json` containing the complete state object.
  - **Import JSON** — parses and validates an exported JSON file, previews the game count in a confirmation dialog, and applies the imported preferences and library.
  - **Reset Demo Data** — restores `createDefaultState()` after confirmation.

> **Note**: Undo actions (deleting a game, logging `+1h`, or moving a backlog/paused game to Active Games) keep the previous snapshot in memory inside the `ui` controller for the duration of the toast notification (`4.2s`).

---

## Installation & Getting Started

### Prerequisites
- **Node.js** `18+` (recommended: `22`)
- **npm**

### Local Setup

```bash
# 1. Install dependencies (Express static server)
npm install

# 2. Start the server on http://0.0.0.0:3000
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Project Structure

```text
.
├── docs/
│   └── screenshots/          # Live captures embedded in this README
│       ├── active-games.png
│       ├── backlog-picker.png
│       ├── dark-glass.png
│       ├── library.png
│       ├── mobile-view.png
│       ├── new-releases.png
│       ├── play-history.png
│       ├── pro-modal.png
│       └── streams.png
├── images/                   # Cover art, sidebar icons, controller art & default avatar
├── app.js                    # Client-side state, normalization, rendering & modal logic
├── index.html                # Semantic layout, accessible modals & navigation shells
├── style.css                 # Light/Dark glass variables, accent themes & responsive layout
├── server.js                 # Express server serving static assets on port 3000
├── package.json              # Scripts and Express dependency
├── metadata.json             # App name and description metadata
└── README.md
```

---

## Server Routes & Scripts

### NPM Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express server (`node server.js`) on `0.0.0.0:3000` (or `process.env.PORT`). |
| `npm start` | Starts the Express server for production. |
| `npm run build` | Validates JavaScript syntax for `server.js` and `app.js` (`node --check`). |
| `npm run lint` | Runs syntax checks on `server.js` and `app.js`. |

### Express Routes (`server.js`)

| Route | Response |
| --- | --- |
| `GET /` / `GET /index.html` | Serves `index.html` |
| `GET /style.css` | Serves `style.css` |
| `GET /app.js` | Serves `app.js` |
| `GET /images/*` | Static assets from `/images` |
| Fallback middleware | Serves `index.html` for unknown paths |

---

## Customization & Notes

- **No External Backend Required**: All user data stays in the browser. Clearing browser site data removes saved changes unless exported first via **Edit Profile → Export JSON**.
- **Membership Plans**: Switching between **Standard** and **Pro Member** updates a local preference (`profile.isPro` / `profile.billing`) with no payment charged.
- **Adding Presets**: Extend `ACCENT_PRESETS`, `PRESET_COVERS`, `PRESET_AVATARS`, `STREAMS_DATA`, or `RELEASES_DATA` at the top of `app.js`, and add matching CSS accent variable blocks in `style.css` if introducing a new accent ID.
- **DOM Safety**: Dynamic user input (titles, notes, bios, handles, session notes) is rendered via `textContent` and DOM element builders rather than raw HTML interpolation.
