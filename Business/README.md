# Business website

The B2B consulting website described in *Business Website Strategy & Implementation Plan v3.0*
(16 December 2026). It is a standalone site: the existing portfolio in `../Src` and its Azure
deployment are not affected.

**Status:** Phases 1–2 of the plan are built, with the Phase 3 inquiry backend and SEO base.
All copy is a **draft for business approval**.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 with semantic CSS-variable design tokens |
| Forms | React Hook Form + Zod (one schema shared by browser and server) |
| Backend | Next.js route handler `POST /api/inquiry` |
| Tests | Vitest (unit + API route) |

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: every value has a safe fallback
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run typecheck`, `npm test`.

## Where things live

```
src/app          routes, layouts, sitemap/robots, /api/inquiry
src/components   layout (header, mega menu, drawer, footer), sections, services, forms, ui
src/content      services.ts, case-studies.ts, company.ts  ← edit copy here
src/config       site.ts (env-driven facts), navigation.ts
src/lib          theme, inquiry schema, leads, rate limit, analytics, SEO
src/styles       globals.css (design tokens for light and dark)
tests/unit       Vitest tests
```

All service, case-study, team and MAI copy is in `src/content`. Menus, cards, pages and the sitemap
are generated from it.

## Routes

`/` · `/services` · `/services/{dynamics-365, power-platform, ai-copilot, replit, integration-cloud, managed-services}` ·
`/services/power-platform/{power-apps, power-automate, power-bi, power-pages, microsoft-fabric, copilot-studio}` ·
`/case-studies` and `/case-studies/[slug]` · `/about` · `/our-approach` · `/contact` · `/privacy` · `/terms` · `/api/inquiry`

## Configuration (open decisions)

Every unconfirmed business fact is an environment variable (see `.env.example`). When a value is unset:

| Unset value | What the site shows |
| --- | --- |
| `NEXT_PUBLIC_COMPANY_NAME` | "Your Brand" placeholder |
| `NEXT_PUBLIC_MAI_URL`, `NEXT_PUBLIC_D365VN_URL` | A greyed, non-clickable item marked "Soon", never a dead link |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_BOOKING_URL` | "To be confirmed" text |
| `LEAD_WEBHOOK_URL` | Development: the inquiry is logged (no personal data). Production: the form shows an error and asks the visitor to retry, so no inquiry is silently lost. |

Set `NEXT_PUBLIC_SHOW_DRAFT_BADGES=false` at launch to hide the "Draft" labels.

## Lead handling

`/api/inquiry` checks the origin, content type and body size, rate-limits (5 per 10 minutes per IP),
applies a honeypot and a minimum fill time, validates with the shared Zod schema, ignores duplicates
(same email and message within 24 hours), then POSTs the lead as JSON to `LEAD_WEBHOOK_URL`.
When `LEAD_WEBHOOK_SECRET` is set, the request carries an `X-Lead-Signature` header (HMAC-SHA256 of the body).

The intended receiver is a Power Automate flow ("When an HTTP request is received") that creates the
lead in Dataverse or the chosen CRM, sends the acknowledgement email and notifies Teams. Failures are
logged with the lead id and reason only, never the form contents.

The rate limit and duplicate check are kept in memory, so they work per server instance. With
multiple instances, move them to a shared store or enforce limits at the edge.

## Theme

Light, Dark and System. A small inline script in `<head>` applies the saved choice (localStorage
`theme-preference`) before first paint, so the theme never flashes. System mode follows OS changes
live. Tokens follow plan section 13.

## Analytics

`src/lib/analytics.ts` pushes the plan's events (`view_service`, `click_primary_cta`, `click_mai`,
`submit_inquiry_success`, and so on) to `window.dataLayer`. Nothing is sent until a tag manager is
added. No personal data or message contents are tracked.

## Content rules applied (plan guardrails)

- No partner-status, certification, SLA, savings or speed claims. Only PL-400 is listed, as it appears on the CV.
- Microsoft and Replit product names appear as text only (no logos), with a no-endorsement notice.
- Case studies marked "Team experience" come from the CV, anonymised, with no employer or client names
  and no invented metrics. The plan's other proposed stories are "Draft outline" pages: hidden from
  search engines and excluded from the sitemap.
- MAI is shown as in development, and its demo is labelled as a concept. Pricing and sign-up stay on the MAI website.
- Privacy and Terms are templates that need legal review.

## Verified

- `npm run typecheck`, `npm test` (24 tests) and `npm run build` (36 pages, all prerendered) pass.
- Browser QA on the production build in light and dark, desktop and mobile:
  - axe (WCAG 2.2 AA rules) reports no violations on any page;
  - no horizontal scrolling at 390px or at an approximation of 200% zoom;
  - no console or hydration errors, and no theme flash on reload or navigation;
  - mega menu works by keyboard (Enter, Escape, focus return) and by hover;
  - mobile drawer focus trap and accordion work;
  - form validation and query-string presets work;
  - reduced motion stops the hero animation.
- CI: `.github/workflows/business-site-ci.yml` runs the type check, tests, build and `npm audit` on changes to `Business/`.

## Not done yet / needs decisions

- Hosting is not chosen. The site needs a Node runtime for `/api/inquiry`, for example Azure App Service,
  Azure Static Web Apps (hybrid Next.js) or Vercel. No deploy workflow has been added.
- Brand name, logo, domain, MAI and D365 VN URLs, email, booking link, team approval, case-study consent and the CRM choice.
- Deferred by the plan: solution finder, D365 VN article previews, verified MAI demo, testimonials.
