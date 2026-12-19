# Checko website

Next.js 16 (App Router) + TypeScript. Animation: Framer Motion, GSAP and Lenis (smooth scroll).

## Run

Node.js 20.9+.

```sh
npm install
npm run dev          # http://localhost:3001
npm run build && npm start
npm run typecheck
```

The contact form posts to `app/api/lead/route.ts`, which forwards each request as JSON to the webhook in the
`LEAD_WEBHOOK_URL` environment variable (a CRM, Zapier/Make, Google Apps Script, Slack, etc.). Put it in `.env.local`
for local work and in the hosting environment for production. Until it is set, the form tells visitors it is not live yet.

## Pages

| Route | Folder |
| --- | --- |
| `/` Home | `app/page.tsx` |
| `/features` | `app/features/` |
| `/solutions` | `app/solutions/` |
| `/industries` | `app/industries/` |
| `/how-it-works` | `app/how-it-works/` |
| `/about` | `app/about/` |
| `/contact` | `app/contact/` |

## Where things live

- `app/content.ts`: site details, products and industry data.
- `app/components/`: shared pieces (header, footer sections, scan demo, motion helpers, the home page scenes).
- `app/components/checko-hero/` and `app/components/checko-problem-why/`: the home hero and the problem / why scenes.
  The scene scripts they run are plain JavaScript in `public/checko/` and `public/checko-hero/`.
- `app/components/use-still.ts`: reads the visitor's reduced-motion setting after mount (avoids a hydration mismatch).
- `app/globals.css`, `app/components/unify.css`: global styles; each page also has its own CSS file.
- `public/assets/`: images, industry photos and logos.

## Notes

- Every animation respects `prefers-reduced-motion`.
- `app/components/compare.tsx` (the "compare" quiz) is kept but hidden on the home page.
- Before launch, the Checko team should confirm the figures and the industry list in `app/content.ts`.
- `metadataBase` comes from `site.url` in `app/content.ts`; change it if the site lives on another domain.
