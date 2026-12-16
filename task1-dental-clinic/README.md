# Task 1 – Dr. Nilanjana's Dental Care (Next.js)

One-page site for a fictional dental clinic in Kothrud, Pune, built to get visitors to book an appointment.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4. No UI library, no template.

## Run it locally

```bash
npm install
cp .env.example .env.local     # set ADMIN_PASSWORD to try /admin
npm run dev                    # http://localhost:3000
```

Production build: `npm run build && npm start`. Lint: `npm run lint`.

Bookings are saved to `data/appointments.json` locally (git-ignored). Open `/admin` and sign in with `ADMIN_PASSWORD` to see them.

## Deploy to Vercel (free tier)

1. Push the repo to GitHub → Vercel → **Add New Project** → import it. If the repo also holds the other tasks, set **Root Directory** to `task1-dental-clinic`.
2. **Storage → Upstash for Redis (free)** → connect it to the project. This sets `KV_REST_API_URL` / `KV_REST_API_TOKEN` automatically.
   *Why:* Vercel's file system is read-only and not shared between serverless instances, so a JSON file can't be the store in production. Without Redis the app still works but writes to `/tmp`, which is lost between requests.
3. **Settings → Environment Variables:** `ADMIN_PASSWORD`, optionally `NEXT_PUBLIC_GA_ID`, and `NEXT_PUBLIC_SITE_URL` once you have the final domain (canonical, OG and sitemap URLs use it; until then the Vercel production URL is used automatically).
4. Redeploy. Run PageSpeed Insights (mobile) on the live URL and save the screenshot.

## Requirements checklist

| Requirement | Where |
|---|---|
| Header with logo text, menu (Services, About, Reviews, Contact), Book Appointment button | `components/Header.tsx` (mobile menu with `aria-expanded`, closes on Esc) |
| Hero with H1, description, CTA | `components/Hero.tsx` |
| 6+ services from a TS array, not hard-coded | `data/services.ts` → rendered by `Services.tsx` and the form's dropdown; the API validates against the same slugs |
| About the doctor | `components/About.tsx` |
| 3+ reviews (carousel/grid) | `components/Reviews.tsx`: CSS scroll-snap carousel on mobile, 4-column grid on desktop, zero JS |
| Form: name, phone, date, service dropdown, message | `components/AppointmentForm.tsx` |
| Footer: address, hours, phone, click-to-call | `components/Footer.tsx` (`tel:` links; data from `data/clinic.ts`) |
| Responsive 360px → desktop | Tailwind mobile-first; checked at 360, 390 and 1440 (`docs/`) |
| `POST /api/appointment` with server validation | `app/api/appointment/route.ts` + `lib/validation.ts` |
| 10-digit Indian mobile | Accepts `98765 43210`, `+91…`, `0…`; normalised to 10 digits; must start 6–9 |
| Date not in the past | Compared in **IST** (Vercel runs UTC, so a naive check would be wrong 00:00–05:30 IST) |
| Saves to JSON file or free DB | `lib/storage.ts`: Upstash Redis via REST if configured, else `data/appointments.json` (writes serialised to avoid lost updates) |
| Clear success/error messages | Typed JSON `{ ok, message, errors? }` with 201 / 422 / 400 / 415 / 413 / 500 |
| Client-side errors, loading state, no double submit | Same validator runs in the browser; spinner + disabled button; `useRef` guard (3 rapid clicks → 1 request, tested) |
| Metadata API title/description, canonical, OG with image | `app/layout.tsx` (`metadataBase`, `alternates.canonical`, `openGraph`, `twitter`); `public/og-image.jpg` 1200×630 |
| One H1, logical H2/H3 | One H1 in the hero; each section has an H2; cards use H3 |
| Alt text on every image | Hero + doctor images; icons are `aria-hidden` inline SVG |
| sitemap.xml + robots.txt by Next.js | `app/sitemap.ts`, `app/robots.ts` (disallows `/admin` and `/api/`) |
| JSON-LD Dentist (name, address, phone, hours, geo) | `components/DentistJsonLd.tsx`, built from `data/clinic.ts`; `<` escaped against XSS |
| next/image + next/font | Static imports (auto size + blur placeholder, AVIF/WebP); fonts self-hosted with `next/font/local` |
| Lighthouse mobile 90+ Perf & SEO | Local production build: **Performance 94–100, Accessibility 100, Best Practices 100, SEO 100** (`docs/lighthouse-mobile-local.html`) |

**Bonuses (all done):**
- Floating WhatsApp button with pre-filled message: `components/WhatsAppButton.tsx`.
- GA4 `generate_lead` event on successful submit: `lib/analytics.ts`, loaded `lazyOnload` only when `NEXT_PUBLIC_GA_ID` is set.
- `/admin` page listing appointments, protected by `ADMIN_PASSWORD`: an httpOnly, `SameSite=Strict` cookie holding an HMAC derived from the password (can't be forged, and changing the password logs everyone out), constant-time comparison, `noindex`.

## Project structure

```
src/
  app/
    layout.tsx              fonts, metadata, GA
    page.tsx                composes the sections
    api/appointment/route.ts
    admin/                  page.tsx, actions.ts (login/logout), LoginForm.tsx
    sitemap.ts  robots.ts  icon.svg  globals.css (design tokens)
  components/               one file per section + small shared pieces
  data/                     clinic.ts, services.ts, reviews.ts (single source of truth)
  lib/                      validation.ts (shared client/server), storage.ts, admin-auth.ts, analytics.ts, types.ts
  assets/                   hero + doctor images
```
