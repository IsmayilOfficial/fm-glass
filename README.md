# FM Glass 3.0 — Gaming Intelligence Platform

A personal gaming library and analytics dashboard. Phase 3 adds server-side RAWG discovery, cover metadata, playtime/rating tracking and deployment readiness.

## Features
- Search RAWG from the Add Game dialog; import artwork, release date, genres and database rating.
- API credentials remain server-side.
- Track personal playtime and ratings.
- Analytics for statuses, platforms, genre trends, progress, total playtime and average personal rating.
- Local-first library/profile/preferences with JSON backup and CSV/JSON import.
- Responsive interface, themes, reduced motion and keyboard search shortcut.

## Requirements
Node.js 20+ and (for automatic search) a RAWG API key. Manual entry works without a key.

## Local setup
```bash
npm install
cp .env.example .env
# Set RAWG_API_KEY in .env
node --env-file=.env server.js
```
Open http://localhost:3000. Alternatively export RAWG_API_KEY in your shell and run `npm run dev`.

## RAWG setup
1. Request an API key at https://rawg.io/apidocs.
2. Set `RAWG_API_KEY` in your server environment or hosting secret manager.
3. Restart/redeploy, then open Settings → Game database → Check connection.
4. Search through Add game → Find a game automatically.

Review RAWG's current API terms, attribution requirements and permitted use before public distribution. RAWG is independent and not affiliated with FM Glass.

## Data and privacy
Library, profile, playtime, ratings and preferences are stored in browser localStorage. Search queries are sent through this server to RAWG. The API key is never sent to the browser. There is no account system, cloud sync or automatic Steam/PlayStation/Xbox ownership or playtime sync. Export backups before clearing browser data.

## CSV import
Headers: `name,platform,status,progress,cover,genre,playtime,rating,released`. Status: `playing`, `completed`, `wishlist`.

## Deployment
Deploy as a Node.js web service, not static-only hosting:
- Build: `npm install && npm run build`
- Start: `npm start`
- Secret: `RAWG_API_KEY`
- Health endpoint: `/api/health`

Use HTTPS. Configure platform-level security headers, monitoring and backups.

## Release checklist
- [ ] Configure production RAWG_API_KEY securely.
- [ ] Verify RAWG attribution and API terms for intended distribution.
- [ ] Test search with key, without key, rate limits and upstream errors.
- [ ] Test import/export and restore in a clean browser.
- [ ] Test desktop, tablet, mobile and keyboard navigation.
- [ ] Add a license and confirm rights to bundled artwork.
- [ ] Add privacy policy, support contact and production monitoring.
- [ ] Run `npm run build` and smoke-test deployment.

## Stack
HTML, CSS, vanilla JavaScript, Node.js 20+, Express 4, RAWG API.

## License
No license has been specified. Add one after deciding distribution terms.
