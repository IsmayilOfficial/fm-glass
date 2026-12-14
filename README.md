# FM Glass 2.1 — Phase 2

A personal gaming command center with a liquid-glass interface, customizable player identity, game artwork, library backup tools, analytics and a dedicated settings area.

## Phase 2 features
- **Game artwork:** bundled starter covers, custom cover image URLs and generated gradient cover art when no image is supplied.
- **Player profile:** edit display name, player title and avatar URL.
- **Library management:** add, edit and remove games; track platform, genre, status and progress.
- **Import / export:** import JSON backups or CSV game lists; export games and profile as JSON. Duplicate names are skipped.
- **Statistics:** collection totals, completion rate, average progress, status breakdown, platform mix and per-game progress.
- **Settings:** dark/light theme, accent color, compact cards, reduced motion, cover visibility, default platform and default status.
- Responsive desktop, tablet and mobile layouts.

## Run locally
Requirements: Node.js 18 or newer.
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## CSV import format
CSV requires a header row. Supported columns: `name,platform,status,progress,cover,genre`.
```csv
name,platform,status,progress,cover,genre
Hades,PC,playing,45,https://example.com/hades.jpg,Roguelike
```
Status values: `playing`, `completed`, `wishlist`.

## Data and privacy
The library, profile and preferences are stored in browser localStorage. There is no account system, remote database or cloud sync. Export a JSON backup before clearing browser data or switching devices.

## Tech stack
HTML5, CSS3, vanilla JavaScript, Node.js and Express.

## Important limitations
- Covers come from bundled assets or image URLs entered by the user; automatic artwork lookup is not connected to a game database.
- Playtime and ownership do not sync with Steam, PlayStation, Xbox or Nintendo.
- All data is local to the current browser profile.

## License
No license has been specified yet. Add a license file before redistributing the project.
