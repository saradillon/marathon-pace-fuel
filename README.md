# Marathon Pace & Fuel

Public demo app for planning marathon training, logging runs and meals, and reviewing **stubbed** fueling insights. Built for the SDLC workshop: no external APIs, no secrets, MIT license.

Product plan: [prd.md](prd.md) (local copy of the Notion PRD).

## Quick start

Serve `public/` over HTTP (required for `fetch` of stub JSON):

```bash
cd public
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Architecture

| Area | v1 decision |
|------|-------------|
| External APIs | **Not used** |
| Data | `public/data/stub.json` loaded via `fetch` |
| Auth / backend | None |
| Distribution | Public git repo; static files only |

## Non-functional dependencies

- Google Fonts (DM Sans) loaded from `fonts.googleapis.com` for typography only.

## Repository layout

- `public/index.html` — Shell UI and tabs
- `public/app.js` — Renders stub data
- `public/data/stub.json` — Synthetic training, runs, meals, insights
- `docs/wireframes/primary-screen.html` — PRD wireframe reference

## Future API mapping (optional v2)

| Stub field | Real integration (out of scope for v1) |
|------------|----------------------------------------|
| `runs` | GPS watch / Strava export |
| `meals` | Nutrition tracker |
| `insights` | Rules engine or ML on user logs |

## License

MIT — see [LICENSE](LICENSE).
