# Task 3 – Debug and SEO review

Each snippet lists every problem with a one-line reason (tagged **SEO**, **Security**, **Users**/accessibility or **Performance**), followed by corrected code.

---

## Snippet A – homepage HTML

### Problems

| # | Problem | Why it matters |
|---|---|---|
| A1 | No `<!DOCTYPE html>` and no `<html lang="…">` | **Users/SEO**: without a doctype the browser renders in quirks mode; without `lang`, screen readers may pronounce the page wrongly and search engines must guess the language. |
| A2 | No `<meta charset="utf-8">` | **Users**: characters like ₹, – and ’ can show up garbled. It should be the first thing in `<head>`. |
| A3 | `<title>Home</title>` | **SEO**: the title is the strongest on-page ranking signal and the blue link in Google. "Home" has no keywords, location or brand. |
| A4 | Meta description is vague marketing copy ("award-grade interactive experience") | **SEO**: it becomes the search snippet. It says nothing about luxury apartments in Baner, so it won't earn clicks. |
| A5 | `<meta name="viewport" content="width=1200">` | **SEO/Users**: forces a 1200px desktop layout on phones (tiny, zoomed-out text). Google indexes the mobile version and flags this as not mobile-friendly. |
| A6 | No canonical URL, Open Graph tags or structured data | **SEO**: no protection against duplicate URLs (`?utm=…`, `/index.html`), ugly WhatsApp/Facebook previews, no rich-result eligibility. |
| A7 | The real headline ("Luxury Apartments in Baner, Pune") is a `<div>` | **SEO/Users**: the page's main topic has no heading semantics, so Google and screen-reader users don't see it as the main heading. |
| A8 | Two `<h1>`s, used for section labels ("Our Projects", "Contact Us") | **SEO/Users**: the heading outline is wrong. There should be one H1 for the page topic, with H2s for sections. |
| A9 | Headings with no section content or landmarks (`<header>`, `<main>`, `<section>`) | **Users**: screen-reader users navigate by landmarks and headings; there are none to jump between. |
| A10 | `<img src="tower.jpg">` has no `alt` | **Users/SEO**: screen readers read out the file name or nothing; Google Images gets no context. |
| A11 | Image has no `width`/`height` | **Performance**: the browser can't reserve space, so content jumps when it loads (Cumulative Layout Shift). |
| A12 | One unoptimised JPEG for all screens, no `srcset`/modern format, no loading hint | **Performance**: phones download a desktop-sized file. As the hero image it should load eagerly with `fetchpriority="high"`; images further down should be `loading="lazy"`. |
| A13 | Counter is `0` in the HTML and only becomes 4000 via JavaScript | **SEO/Users**: crawlers, no-JS users, slow connections and screen readers all see "0 Happy Families". Put the real number in the HTML and animate from it. |
| A14 | Counter text is loose in `<body>` ("Happy Families" is a bare text node) | **Users**: no paragraph or grouping; the number and its label aren't tied together. |
| A15 | `<a href="#" onclick="window.location='/contact'">` | **SEO/Users**: crawlers can't follow it (no real URL); open-in-new-tab, middle-click and copy-link break; without JS it jumps to the top of the page. |
| A16 | Animated counter ignores `prefers-reduced-motion` | **Users**: motion can be a problem for people with vestibular disorders. |

### Corrected code

```html
<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Luxury 3 &amp; 4 BHK Apartments in Baner, Pune | Greenline Homes</title>
  <meta name="description" content="Luxury 3 & 4 BHK apartments in Baner, Pune with clubhouse, pool and hill views. 4,000+ happy families. Book a site visit today.">
  <link rel="canonical" href="https://www.example.com/">

  <meta property="og:type" content="website">
  <meta property="og:title" content="Luxury Apartments in Baner, Pune | Greenline Homes">
  <meta property="og:description" content="Luxury 3 & 4 BHK apartments in Baner, Pune. Book a site visit today.">
  <meta property="og:url" content="https://www.example.com/">
  <meta property="og:image" content="https://www.example.com/images/tower-og.jpg">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Greenline Homes",
    "url": "https://www.example.com/",
    "telephone": "+91-20-0000-0000",
    "address": { "@type": "PostalAddress", "addressLocality": "Baner, Pune", "addressRegion": "MH", "addressCountry": "IN" }
  }
  </script>
</head>
<body>
  <header><!-- logo + nav --></header>

  <main>
    <section class="hero">
      <h1 class="hero-title">Luxury Apartments in Baner, Pune</h1>
      <img src="/images/tower-800.webp"
           srcset="/images/tower-480.webp 480w, /images/tower-800.webp 800w, /images/tower-1200.webp 1200w"
           sizes="(min-width: 1024px) 50vw, 100vw"
           width="1200" height="800"
           fetchpriority="high"
           alt="Greenline tower in Baner at dusk, with landscaped podium garden">
      <p class="stat">
        <span class="counter" data-target="4000">4,000+</span> happy families
      </p>
      <a href="/contact" class="btn">Enquire about Baner apartments</a>
    </section>

    <section aria-labelledby="projects-heading">
      <h2 id="projects-heading">Our Projects</h2>
      <!-- project cards -->
    </section>

    <section aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact Us</h2>
      <!-- address, phone, form -->
    </section>
  </main>

  <script>
    // Progressive enhancement: the HTML already says 4,000+. Animate it only
    // when it scrolls into view, and never for users who prefer less motion.
    (function () {
      const counters = document.querySelectorAll('.counter[data-target]');
      if (!counters.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target);
          const start = performance.now();
          const step = (now) => {
            const t = Math.min((now - start) / 1200, 1);
            el.textContent = Math.round(target * t).toLocaleString('en-IN') + (t === 1 ? '+' : '');
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.unobserve(el);
        });
      });
      counters.forEach((el) => io.observe(el));
    })();
  </script>
</body>
</html>
```

---

## Snippet B – enquiry form JavaScript

### Problems

| # | Problem | Why it matters |
|---|---|---|
| B1 | No `e.preventDefault()` | **Users**: the browser does a normal form submit and reloads the page, usually cancelling the `fetch` before it completes, so the lead is lost. |
| B2 | `JSON.stringify(new FormData(...))` | **Users/business**: `FormData` isn't a plain object, so this always sends `"{}"`. Every enquiry arrives empty. |
| B3 | No `Content-Type: application/json` header | The server sees `text/plain` and won't parse the body as JSON. |
| B4 | `fetch` isn't awaited, and `alert()` runs straight after it | **Users**: "Thank you" shows before (and whether or not) the request succeeds. The site tells people it'll call them when the enquiry may have failed. |
| B5 | No `res.ok` check | **Users**: 400/500 responses count as success; `res.json()` throws on an HTML error page. |
| B6 | No `catch` | **Users**: network errors become unhandled promise rejections with no message, so the user thinks it worked. |
| B7 | No loading state or double-submit guard | **Users/business**: impatient users click twice and create duplicate leads; there's no sign anything is happening. |
| B8 | `form` is never defined | Relies on an implicit global (an element with `id="form"`); it breaks if the id changes or in strict/module code. |
| B9 | No client-side validation (e.g. 10-digit mobile) | **Users**: mistakes are only found after a round trip, or never. The server must still validate. |
| B10 | `alert()` for feedback | **Users**: blocking, unstyled, and easy for screen-reader users to miss in context. Use an inline `aria-live` message. |
| B11 | Form isn't reset and no success event is tracked | **Users/business**: details stay filled in (invites resubmits), and marketing can't measure conversions. |
| B12 | `async` function that never uses `await` | Misleading code; the author clearly expected it to wait. |

### Corrected code

```html
<form id="enquiry-form" novalidate>
  <label for="enq-name">Name</label>
  <input id="enq-name" name="name" autocomplete="name" required>

  <label for="enq-phone">Mobile</label>
  <input id="enq-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" required>

  <button type="submit">Enquire now</button>
  <p id="enquiry-status" role="status" aria-live="polite"></p>
</form>
```

```js
const form = document.querySelector('#enquiry-form');
const statusEl = document.querySelector('#enquiry-status');
const submitBtn = form.querySelector('button[type="submit"]');
let submitting = false;

function validate({ name, phone }) {
  if (!name || name.trim().length < 2) return 'Please enter your name.';
  const digits = phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) return 'Please enter a valid 10-digit mobile number.';
  return null;
}

async function submitForm(e) {
  e.preventDefault();                          // stay on the page
  if (submitting) return;                      // block double submits

  const data = Object.fromEntries(new FormData(form)); // { name, phone }
  const error = validate(data);
  if (error) {
    statusEl.textContent = error;
    return;
  }

  submitting = true;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  statusEl.textContent = '';

  try {
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.message || 'Something went wrong.');

    statusEl.textContent = 'Thank you! We will call you soon.';
    form.reset();
    window.gtag?.('event', 'generate_lead', { form: 'enquiry' });
  } catch (err) {
    statusEl.textContent = `Sorry, we couldn't send your enquiry. ${err.message} Please try again or call us.`;
  } finally {
    submitting = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enquire now';
  }
}

form.addEventListener('submit', submitForm);
```

---

## Snippet C – PHP lead handler

### Problems

| # | Problem | Why it matters |
|---|---|---|
| C1 | `$phone` is pasted straight into the SQL string | **Security**: classic SQL injection. A "phone" of `'); DROP TABLE leads; --` or a `UNION SELECT` can read or destroy the database. |
| C2 | `echo "Thank you, " . $_POST['name']` | **Security**: reflected XSS. A name like `<script>…</script>` runs in the visitor's browser and can steal cookies or deface the page. |
| C3 | No validation of phone or name | **Business**: junk and malformed numbers fill the leads table; sales calls go nowhere. |
| C4 | Missing fields aren't checked (`$_POST['phone']` may not exist) | **Users/Security**: PHP 8 "Undefined array key" warnings, which can leak file paths if `display_errors` is on. |
| C5 | No request-method check | A GET request (bots, prefetchers) still runs the handler. |
| C6 | `mysqli_query` result is ignored and `$conn` is never checked | **Users**: if the insert fails, the user is still thanked and the lead is lost silently. |
| C7 | The name is shown but never saved | **Business**: the sales team gets a number with no name. |
| C8 | No CSRF token, honeypot or rate limit | **Security**: any site can post to this endpoint, and bots can flood the table. |
| C9 | Responds with HTML from the POST (no redirect) | **Users**: refreshing the page re-submits and creates a duplicate lead. Use Post/Redirect/Get, or return JSON for a JS form. |
| C10 | Phone isn't normalised (+91, spaces, leading 0) | **Business**: the same person is stored in several formats, so duplicates can't be detected. |
| C11 | Closing `?>` at the end of a pure-PHP file | Trailing whitespace after it is sent as output and can cause "headers already sent" errors. |
| C12 | No connection charset | Names with non-ASCII characters (e.g. Marathi or Hindi script) may be stored garbled; set `utf8mb4`. |

### Corrected code

```php
<?php
declare(strict_types=1);

session_start();

// 1. Only accept POST.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method not allowed');
}

// 2. CSRF: when rendering the form we stored a random token in the session
//    ($_SESSION['csrf_token'] = bin2hex(random_bytes(32))) and printed it in a
//    hidden "csrf_token" field. A request from another site won't have it.
$token = $_POST['csrf_token'] ?? '';
if (!is_string($token) || !hash_equals($_SESSION['csrf_token'] ?? '', $token)) {
    http_response_code(403);
    exit('Invalid request. Please reload the page and try again.');
}

// 3. Honeypot: a hidden field that only bots fill in.
if (!empty($_POST['website'])) {
    header('Location: /thank-you');
    exit;
}

// 4. Read and validate input.
$name  = trim((string) ($_POST['name'] ?? ''));
$phone = preg_replace('/[\s\-()]/', '', (string) ($_POST['phone'] ?? ''));
$phone = preg_replace('/^(\+91|91|0)(?=\d{10}$)/', '', $phone); // normalise to 10 digits

$errors = [];
if ($name === '' || mb_strlen($name) > 80) {
    $errors[] = 'Please enter your name (max 80 characters).';
}
if (!preg_match('/^[6-9]\d{9}$/', $phone)) {
    $errors[] = 'Please enter a valid 10-digit Indian mobile number.';
}
if ($errors) {
    http_response_code(422);
    foreach ($errors as $error) {
        echo '<p>' . htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . '</p>';
    }
    exit;
}

// 5. Save with a prepared statement: user input is never part of the SQL text.
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT); // throw on errors
try {
    // $conn comes from a config file that reads credentials from environment variables.
    $conn->set_charset('utf8mb4');
    $stmt = $conn->prepare('INSERT INTO leads (name, phone, created_at) VALUES (?, ?, NOW())');
    $stmt->bind_param('ss', $name, $phone);
    $stmt->execute();
    $stmt->close();
} catch (mysqli_sql_exception $e) {
    error_log('Lead insert failed: ' . $e->getMessage()); // log details privately
    http_response_code(500);
    exit('Sorry, we could not save your enquiry. Please call us instead.');
}

// 6. Post/Redirect/Get: a refresh won't create a duplicate lead.
//    The thank-you page reads the name from the session and escapes it with
//    htmlspecialchars() before printing.
$_SESSION['lead_name'] = $name;
header('Location: /thank-you', true, 303);
exit;
```

---

## If a client's homepage took 14 seconds to load on mobile

I'd start with a PageSpeed Insights / WebPageTest run on a throttled mobile profile, because the waterfall shows where the 14 seconds actually go. Then I'd check three things first:

1. **Server response time (TTFB).** If the HTML alone takes several seconds, nothing else can start. Cheap shared hosting, no page caching, no CDN, or slow database queries from plugins (WordPress Query Monitor shows these) are the usual causes, and full-page caching plus a CDN often removes seconds in one step.
2. **The largest images, video and sliders above the fold.** On these sites the LCP element is usually a 3–5 MB hero image or an autoplaying slider/video served at desktop size to a phone. Compressing to WebP/AVIF, serving `srcset` sizes, giving the hero image `fetchpriority="high"` and lazy-loading everything below the fold is usually the biggest single win.
3. **Render-blocking and third-party JavaScript/CSS.** Page builders, jQuery plugins, chat widgets, several analytics/ad pixels and web fonts block rendering and keep the main thread busy on a mid-range Android phone. The Coverage tab and the waterfall show what can be deferred, delayed until interaction, or removed.

I check them in this order because each sits in front of the next: nothing else downloads until the HTML arrives, and while the hero image weighs megabytes, trimming scripts won't move the load time much.
