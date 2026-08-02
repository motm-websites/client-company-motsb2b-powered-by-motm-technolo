# MOTSB2B Website

Commercial acquisition website for MOTSB2B — India's search-first B2B lead generation company. Powered by MOTM Technologies. Single purpose: convert high-intent B2B searches into qualified consultations and pipeline opportunities.

## Run & Operate

- `pnpm --filter @workspace/motsb2b run dev` — run the frontend (port auto-assigned via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS + Framer Motion + wouter + react-helmet-async
- Fonts: Space Grotesk (display) + Inter (body) via Google Fonts
- Icons: lucide-react
- Lead capture: real fetch POST to https://studio.b2botix.ai/api/leads

## Where things live

- `artifacts/motsb2b/src/pages/` — one file per page (HomePage, ServicesPage, IndustriesPage, CaseStudiesPage, AboutPage, ContactPage, InsightsPage, InsightsPostPage, ServiceDetailPage)
- `artifacts/motsb2b/src/components/` — ConsultationModal, PipelineAssessment, layout/Navbar, layout/Footer
- `artifacts/motsb2b/src/data/company.ts` — all company data, services, industries, pain points, differentiators
- `artifacts/motsb2b/src/data/posts.ts` — blog posts array (load-bearing: slug/title/excerpt/date fields)
- `artifacts/motsb2b/src/data/images.ts` — central image registry (all image slots, one-line swap per slot)
- `artifacts/motsb2b/src/styles/tokens.ts` — all color/font/spacing tokens (no hardcoded hex in components)
- `artifacts/motsb2b/src/lib/animations.ts` — shared Framer Motion variants
- `artifacts/motsb2b/src/hooks/useLeadCapture.ts` — shared lead capture hook (all forms use this)
- `artifacts/motsb2b/src/config/site.ts` — PROJECT_ID constant
- `artifacts/motsb2b/public/robots.txt` + `sitemap.xml` — SEO files
- `image-manifest.json` — 26 image slot entries with art-direction prompts for generation

## Architecture decisions

- Dark-mode-only site: #050B16 base, teal (#0B7C86) as single signature accent, no light mode
- All content in typed data files (`company.ts`, `posts.ts`) — never hardcoded in JSX
- Image registry pattern: every image slot references `images.ts`, fallback panel until real file arrives
- Lead capture: single shared `useLeadCapture` hook, all forms post to same real endpoint, success only on 2xx
- Blog posts array is load-bearing for an automated content pipeline — never rename slug/title/excerpt/date fields or restructure the array

## Product

9 fully built pages: Home (landing), Services, Industries, Case Studies, About, Contact, Insights (blog listing), Insights Post (blog article), Service Detail. Pipeline Assessment interactive tool on homepage. Consultation modal on all CTAs.

## User preferences

- Dark theme locked (no light/warm mode)
- No emojis anywhere in UI
- All facts from COMPANY_DATA only — never invent stats, clients, testimonials
- Missing data = omit silently, never placeholder text

## Gotchas

- `image-manifest.json` is a top-level JSON array — do not convert to object
- Blog `posts` array in `src/data/posts.ts` must keep exact field names: slug, title, excerpt, date, category, readTime, image, icon
- Google Fonts @import must be absolute first line of `index.css` before @import "tailwindcss"
- Framer Motion ease arrays must be typed as `[number,number,number,number]` tuples — use `animations.ts` shared variants, not inline definitions with bare `number[]`
- All forms use `useLeadCapture` from `src/hooks/useLeadCapture.ts` — never simulate success with setTimeout

## Pointers

- See `pnpm-workspace` skill for workspace structure and TypeScript setup
