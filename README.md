# Full Stack Developer Assignment – Soham Panji

| Task | Folder | Live / proof |
|---|---|---|
| 1. Clinic landing page (Next.js) | [`task1-dental-clinic/`](task1-dental-clinic) | Live URL: **https://YOUR-PROJECT.vercel.app** · Lighthouse: `task1-dental-clinic/docs/` |
| 2A. Projects listing (WordPress plugin + child theme) | [`task2-wordpress/`](task2-wordpress) | Screenshots + JSON-LD output in `task2-wordpress/screenshots/` |
| 3. Debug and SEO review | [`REVIEW.md`](REVIEW.md) | |

I chose **2A (WordPress)** over 2B because it can be reviewed entirely from the repo: the plugin, child theme, sample data and screenshots are all here, with no store password to share.

## Setup

- **Task 1:** `cd task1-dental-clinic && npm install && cp .env.example .env.local && npm run dev`. Deployment steps (Vercel + free Upstash Redis) are in [its README](task1-dental-clinic/README.md).
- **Task 2:** copy `greenline-projects/` into `wp-content/plugins/` and `greenline-child/` into `wp-content/themes/`, then activate both. Four sample projects are created on activation. Full steps in [its README](task2-wordpress/README.md).
- **Task 3:** read `REVIEW.md`.

## Assumptions

**Task 1**
- Clinic details (address, phone `+91 98765 43210`, hours, doctor's name "Dr. Nilanjana Deshmukh", prices, reviews) are invented placeholders.
- Hours: Mon–Sat 10 AM–2 PM and 5–9 PM, Sunday closed. So the form **rejects Sundays**, and bookings are allowed **up to 90 days ahead**.
- "Today" means today in **India (IST)**, wherever the server runs.
- Required fields: name, mobile, date, service. The message is optional (max 500 characters).
- Phone input may include `+91`, `0`, spaces or dashes; it's stored as 10 digits.
- The form requests a date, not a time slot; the clinic calls back to confirm the time (common for Indian clinics, and it avoids a slot-booking system).
- Storage: JSON file locally (as allowed), Upstash Redis (free) in production, because Vercel's file system isn't persistent.
- Images are original illustrations, made to keep the site fast and licence-free. Free Unsplash/Pexels photos can replace them by dropping files with the same names into `src/assets/` (keep the alt text accurate).
- Reviews are not marked up as `AggregateRating` in the schema: Google treats ratings a business publishes about itself as self-serving.
- `/admin` is a single-password page, as the brief asks, not a full user system.

**Task 2**
- Own meta boxes instead of ACF, so there's no plugin dependency (the brief allows either).
- `status` other than `ongoing`/`completed` (or no status) shows all projects.
- "Starting price" is stored in whole rupees and displayed as ₹85 Lakh / ₹2.15 Cr.
- Parent theme: Twenty Twenty-Five (free, bundled with WordPress).

## What I'd improve with more time

- **Task 1:** rate limiting on `/api/appointment` (e.g. Upstash Ratelimit) and a CAPTCHA such as Cloudflare Turnstile alongside the honeypot; an SMS/WhatsApp or email confirmation to the patient and a notification to the clinic; real time slots with availability; unit tests for `validation.ts` (Vitest) and a Playwright test for the booking flow; status updates (confirmed / cancelled) and CSV export in `/admin`; real photography.
- **Task 2:** a Gutenberg block alongside the shortcode; taxonomies for city/configuration with filters; pagination; a gallery and floor-plan fields; caching the shortcode query in a transient; running PHPCS with the WordPress Coding Standards in CI.
- **General:** a CI pipeline (lint, type-check, build, Lighthouse CI budget) on every pull request.

## Time spent (approx.)

| Task | Time |
|---|---|
| 1. Next.js clinic page (incl. bonuses, testing, Lighthouse) | ~4 h |
| 2A. WordPress plugin + child theme + screenshots | ~2 h |
| 3. REVIEW.md | ~1 h |
| README / deployment | ~0.5 h |

## Use of AI tools

AI assistance was used while building this (allowed by the brief). I've reviewed every file and can explain each decision.
