# FM Glass 2.0

A personal gaming command center built around a liquid-glass interface. FM Glass turns a simple static gaming mockup into a responsive, interactive library for tracking the games you play.

## Highlights

- Responsive desktop, tablet and mobile layouts.
- Liquid-glass visual system with ambient gradients and subtle motion.
- Search and sorting by title, progress or recently added.
- Filter games by Playing, Completed and Wishlist.
- Add, edit and remove games.
- Track progress from 0–100%; completed games automatically reach 100%.
- Library and appearance preferences persist in browser local storage.
- Keyboard shortcut: `Cmd/Ctrl + K` focuses search.
- Accessible labels, dialog controls and reduced-motion support.

## Tech stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, backdrop filters)
- Vanilla JavaScript (no frontend framework)
- Node.js and Express

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production start:

```bash
npm start
```

## Project structure

```text
fm-glass/
├── images/       # Original game and interface artwork
├── app.js        # Library state, filters, dialogs and persistence
├── index.html    # Application structure
├── style.css     # Responsive liquid-glass design system
├── server.js     # Express static server
└── package.json
```

## Data and privacy

Your library and theme preference are stored locally in your browser using `localStorage`. This version does not require an account or send library data to a backend. Clearing browser site data will remove locally saved changes. The initial three games are demo entries.

## Notes

- New games currently use a neutral artwork placeholder area; the original bundled artwork is retained for the three starter games.
- This is a personal library tracker. It does not connect to PlayStation, Steam, Xbox or other gaming accounts and does not automatically import playtime.

## License

No license has been specified yet. Add a license file before redistributing the project.
