# Business app template (first business: Emerson Mendoza · Remodelación de Casas)

Bilingual (ES/EN) web app any service business can set up for itself: a public page with a quote form that
opens WhatsApp, and a private panel with requests → proposals (PDF) → jobs. Installs on a phone (PWA).

- `index.html` – app shell, public page, jobs, lead form. `pipeline.js` – requests, proposals, PDF.
  `business.js` – business profile loading, branding, setup wizard (`#/start`), settings tab (`#/admin/negocio`).
- Which business is shown: `?b=<slug>`. No `?b` shows `DEFAULT_SLUG` (Emerson) — set it to `""` in `index.html`
  to make the bare address show the "create your page" screen instead.
- Data: Supabase project *Directory Local*. `bz_businesses` holds each business profile + hashed owner code;
  `em_jobs` / `em_requests` carry a `business_id`. All access goes through `bz_*` functions (see
  `supabase/migrations/`). The old `em_*` functions still exist for the previous front end and can be dropped
  once this version is live.
- Hosting: Render static site (publish path `./`).
