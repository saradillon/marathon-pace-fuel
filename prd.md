# PRD: Marathon Pace & Fuel (SDLC Workshop)

> Official PRD aligned to the Cursor **📋 PRD** template. Reference app: **marathon-pace-fuel** at `~/Desktop/projects/marathon-pace-fuel` (public MIT, stub data only).

Source: [Notion — PRD: Marathon Pace & Fuel (SDLC Workshop)](https://www.notion.so/36dda74ef045807eadece336f32df8a9)

---

# 📋 Product Review: Marathon Pace & Fuel

- **Author:** SDLC Workshop
- **Team:** SDLC Workshop
- **Date:** 2026-05-27
- **Status:** Draft

## Opportunity

Marathon training spans months of scheduling, pacing, and nutrition decisions. Runners often split plans across spreadsheets, watch apps, and ad-hoc meal notes, which makes it hard to see whether fueling choices helped or hurt key workouts.

A small, **public, stub-first** web app demonstrates end-to-end product thinking without integrations: plan the block, log runs and meals, and surface illustrative correlations. That keeps the workshop focused on PRD → build → review rather than API keys and backend scope.

## Customer Pains

- Training plans live separately from nutrition logs, so cause-and-effect is guesswork.
- Watch and nutrition apps require accounts and exports; demos stall on credentials.
- "How did dinner affect my long run?" stays anecdotal without a single view of RPE, pace, and meals.

## Proposed Solution(s)

Ship a **self-contained static site** that loads **in-repo stub JSON** (`public/data/stub.json`). Tabs: overview, training plan, runs, meals, fueling insights (precomputed in stub for v1). **No runtime calls** to third-party HTTP APIs.

| Area | v1 decision |
|------|-------------|
| External APIs | **Not used** for core functionality. |
| Data | **Stub JSON** in-repo (`public/data/stub.json`). |
| Distribution | **Public MIT**; static files; no secrets in client. |
| UI label | Synthetic data badge on every session. |

**Trade-off:** Metrics are illustrative, not live device or nutrition data.

## Mocks / Visuals / Prototype ⚠️ Required

- **HTML wireframe:** `docs/wireframes/primary-screen.html` in repo
- **Working stub UI:** `public/index.html` + `public/data/stub.json` — run `python3 -m http.server` from `public/`
- **Repo:** `~/Desktop/projects/marathon-pace-fuel`

## Key Questions for Leadership

1. Should v2 add **local-only** persistence (localStorage) before any backend?
2. Is **insight scoring** (rules vs. ML) in scope later, or stay stub-first?
3. Primary audience: personal training tool, workshop template, or open-source sample?
