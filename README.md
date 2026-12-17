# Full Stack Developer Assignment – Soham Panji

| Task | Folder | Links |
|---|---|---|
| 1. Dental clinic landing page (Next.js) | [`task1-dental-clinic/`](task1-dental-clinic) | [Live site](https://task1-dental-clinic.vercel.app/) · [PageSpeed report (mobile)](https://pagespeed.web.dev/analysis/https-task1-dental-clinic-vercel-app/02uux0ni9n7ftwln8oavir?form_factor=mobile) |
| 2A. Projects listing (WordPress plugin + child theme) | [`task2-wordpress/`](task2-wordpress) | Screenshots and JSON-LD output in `task2-wordpress/screenshots/` |
| 3. Debug and SEO review | [`REVIEW.md`](REVIEW.md) | |

For Task 2 I went with the WordPress option (2A). Everything needed to review it is in the repo: the plugin, the child theme, sample data and screenshots.

## Running it locally

**Task 1**

```bash
cd task1-dental-clinic
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD here to use /admin
npm run dev
```

Open http://localhost:3000. Bookings are saved to `data/appointments.json`, and you can see them at `/admin`.

**Task 2:** copy `greenline-projects/` into `wp-content/plugins/` and `greenline-child/` into `wp-content/themes/`, then activate both. Four sample projects are created when the plugin is activated. Full steps are in [its README](task2-wordpress/README.md).

**Task 3:** see `REVIEW.md`.

## Lighthouse

PageSpeed Insights on the live site (mobile): **Performance 100, Accessibility 100, Best Practices 100, SEO 100**. Link above.

## Assumptions

**Task 1**
- The clinic is fictional. The name, address, phone number (`+91 98765 43210`), hours, prices and reviews are all made up.
- Opening hours are Mon–Sat, 10 AM–2 PM and 5–9 PM, closed on Sunday. So the form doesn't accept Sundays, and bookings can be made up to 90 days ahead.
- "Today" is worked out in Indian time (IST), because Vercel's servers run on UTC.
- Name, mobile number, date and service are required. The message is optional, up to 500 characters.
- The phone number can be typed with `+91`, a leading `0`, spaces or dashes. It's saved as a plain 10-digit number.
- The form asks for a preferred date, not a time slot. The clinic calls back to confirm the time.
- Bookings are stored in a JSON file. This works fully locally. **On Vercel the file is written to `/tmp`, which is temporary and not shared between server instances, so bookings made on the live site may not all show up in the live `/admin`.** For a real clinic I'd move this to a database (see below).
- The images are simple illustrations.
- Reviews aren't marked up as `AggregateRating` in the schema, because Google ignores star ratings a business publishes about itself.
- `/admin` is protected by a single password, as the brief asked, not a full login system.

**Task 2**
- I built the meta boxes myself instead of using ACF, so the plugin doesn't depend on another plugin.
- If `status` is missing or isn't `ongoing`/`completed`, the shortcode shows all projects.
- The starting price is saved in rupees and displayed the Indian way (₹85 Lakh, ₹2.15 Cr).
- The child theme is based on Twenty Twenty-Five, which ships with WordPress.

## What I'd improve with more time

- **Task 1:** move bookings to a hosted database (Supabase or Neon Postgres) so they're kept on Vercel; add rate limiting and a CAPTCHA on the booking API; send a confirmation to the patient by SMS, WhatsApp or email; offer real time slots based on availability; add unit tests for the validation logic and an end-to-end test for the booking flow; let the admin mark bookings as confirmed or cancelled and export them as CSV.
- **Task 2:** a Gutenberg block alongside the shortcode; filters by city and configuration; pagination; gallery and floor-plan fields; caching the project query.
- **General:** a CI pipeline that runs lint, type checks, the build and Lighthouse on every pull request.

## Time spent (approx.)

| Task | Time |
|---|---|
| 1. Next.js clinic page (including bonuses and testing) | ~4 h |
| 2A. WordPress plugin, child theme and screenshots | ~2 h |
| 3. REVIEW.md | ~1 h |
| README and deployment | ~0.5 h |

## Use of AI tools

I used AI assistance while building this, which the brief allows. I've gone through every file and can explain how each part works.