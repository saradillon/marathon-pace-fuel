# PRD: Marathon Pace & Fuel (Stubbed Data, No External APIs)

Official layout aligned to the Cursor **📋 PRD** template. Reference app: **marathon-pace-fuel** (`~/Desktop/projects/marathon-pace-fuel`).

## Product Review: Marathon Pace & Fuel

- **Author:** Workshop participant
- **Team:** SDLC Workshop
- **Date:** 2026-05-27
- **Status:** Draft

### Opportunity

Marathon training spans months of scheduling, pacing, and nutrition decisions. Runners often split plans across spreadsheets, watch apps, and ad-hoc meal notes, which makes it hard to see whether fueling choices helped or hurt key workouts.

A small, **public, stub-first** web app demonstrates end-to-end product thinking without integrations: plan the block, log runs and meals, and surface illustrative correlations. That keeps the SDLC workshop focused on PRD → build → review rather than API keys and backend scope.

### Customer Pains

- Training plans live separately from nutrition logs, so cause-and-effect is guesswork.
- Watch and nutrition apps require accounts and exports; demos and portfolios stall on credentials.
- “How did dinner affect my long run?” stays anecdotal without a single place to compare RPE, pace, and meals.

### Proposed Solution(s)

Ship a **self-contained static site** that loads **in-repo stub JSON** (`public/data/stub.json`). Tabs cover overview, training plan, runs, meals, and fueling insights (precomputed in stub data for v1).

| Area | v1 decision |
|------|-------------|
| External APIs | **Not used** for core flows |
| Data | **Stub JSON**; labeled synthetic in UI |
| Auth | None |
| Distribution | **Public** repo, MIT license |
| Insights | Stub rules; README documents future real scoring |

**Trade-off:** All metrics are illustrative, not from devices or nutrition APIs.

### Mocks / Visuals / Prototype

- Wireframe: `docs/wireframes/primary-screen.html`
- Working UI: `public/index.html` (serve `public/` on port 8080+)
- Run locally: `python3 -m http.server` from `public/`

### Key Questions for Leadership

1. Should v2 add **local-only** persistence (localStorage) before any backend?
2. Is **insight scoring** (rules vs. ML) in scope for a follow-on, or stay stub-first permanently?
3. Primary audience: **personal training tool**, **workshop template**, or **open-source sample**?
