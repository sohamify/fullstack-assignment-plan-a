# Task 3 – Debug and SEO review
 
## Snippet A – homepage HTML
 
### Problems
 
1. **`<title>Home</title>` is generic.** The title is the main ranking signal and the link text in Google, and "Home" says nothing about the page. *(SEO)*
2. **The meta description is vague.** It's shown as the search snippet, and it doesn't mention luxury apartments or Baner, so few people will click. *(SEO)*
3. **`width=1200` in the viewport tag.** Phones show a zoomed-out desktop page, and Google flags the page as not mobile-friendly. *(Users, SEO)*
4. **No `<meta charset>`, `<!DOCTYPE html>` or `lang` attribute.** Characters can show up garbled, the browser renders in quirks mode, and screen readers don't know the language. *(Users)*
5. **The main headline is a `<div>`, not an `<h1>`.** Search engines and screen readers don't see the page's main topic as its heading. *(SEO, users)*
6. **Two `<h1>`s used as section labels.** The heading structure is wrong; "Our Projects" and "Contact Us" should be `<h2>`s. *(SEO, users)*
7. **The image has no `alt` text.** Screen readers can't describe it and Google Images gets no context. *(Users, SEO)*
8. **The image has no `width` and `height`.** The layout jumps when it loads (Cumulative Layout Shift). *(Performance)*
9. **The counter shows `0` in the HTML.** Search engines, users without JavaScript and screen readers see "0 Happy Families". *(SEO, users)*
10. **The link uses `href="#"` and an `onclick` redirect.** Search engines can't follow it, open-in-new-tab breaks, and without JavaScript it does nothing. *(SEO, users)*
 
### Corrected code
 
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Luxury Apartments in Baner, Pune | Greenline Homes</title>
  <meta name="description" content="Luxury 3 & 4 BHK apartments in Baner, Pune, trusted by 4,000+ families. Book a site visit today.">
</head>
<body>
  <h1 class="hero-title">Luxury Apartments in Baner, Pune</h1>
 
  <img src="tower.jpg" width="1200" height="800"
       alt="Greenline residential tower in Baner, Pune">
 
  <p><span class="counter" data-target="4000">4,000+</span> Happy Families</p>
 
  <a href="/contact">Enquire Now</a>
 
  <h2>Our Projects</h2>
  <!-- projects -->
 
  <h2>Contact Us</h2>
  <!-- contact details -->
</body>
</html>
```
 
The counter script can still animate the number, but the real value is now in the HTML.
 
---
 
## Snippet B – enquiry form JavaScript
 
### Problems
 
1. **No `e.preventDefault()`.** The browser submits the form normally and reloads the page, usually before the request finishes, so the enquiry is lost. *(Users)*
2. **`JSON.stringify(new FormData(...))` sends `{}`.** `FormData` can't be turned into JSON this way, so every enquiry arrives empty. *(Users)*
3. **No `Content-Type: application/json` header.** The server won't read the body as JSON. *(Users)*
4. **The alert runs without waiting for the request.** Users are thanked even when the enquiry failed. *(Users)*
5. **The response status isn't checked.** A 400 or 500 error is treated as success. *(Users)*
6. **No error handling.** A network failure gives the user no message and causes an unhandled error. *(Users)*
7. **Nothing stops double submits.** Users who click twice create duplicate enquiries. *(Users)*
8. **`form` is never defined.** The code relies on a global variable and breaks if the form's id changes.
 
### Corrected code
 
```js
const form = document.querySelector('#enquiry-form');
const button = form.querySelector('button[type="submit"]');
 
async function submitForm(e) {
  e.preventDefault();
  button.disabled = true;
 
  const data = Object.fromEntries(new FormData(form));
 
  try {
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Request failed');
 
    alert('Thank you! We will call you soon.');
    form.reset();
  } catch {
    alert('Sorry, something went wrong. Please try again or call us.');
  } finally {
    button.disabled = false;
  }
}
 
form.addEventListener('submit', submitForm);
```
 
---
 
## Snippet C – PHP lead handler
 
### Problems
 
1. **SQL injection.** `$phone` goes straight into the SQL query, so an attacker can read or delete the database. *(Security)*
2. **Cross-site scripting (XSS).** `$_POST['name']` is printed without escaping, so a name containing `<script>` runs in the visitor's browser. *(Security)*
3. **No validation.** Empty or invalid phone numbers are saved. *(Users)*
4. **Missing fields aren't checked.** If `phone` or `name` isn't sent, PHP shows warnings that can reveal server file paths. *(Security)*
5. **The query result isn't checked.** If the insert fails, the user is still thanked and the lead is lost. *(Users)*
6. **The name is shown but never saved.** The sales team gets a number with no name.
7. **The request method isn't checked.** A GET request, for example from a bot, still runs the handler.
 
### Corrected code
 
```php
<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}
 
$name  = trim($_POST['name'] ?? '');
$phone = preg_replace('/\D/', '', $_POST['phone'] ?? '');
 
if ($name === '' || !preg_match('/^[6-9]\d{9}$/', $phone)) {
    http_response_code(422);
    exit('Please enter your name and a valid 10-digit mobile number.');
}
 
$stmt = mysqli_prepare($conn, 'INSERT INTO leads (name, phone) VALUES (?, ?)');
mysqli_stmt_bind_param($stmt, 'ss', $name, $phone);
 
if (!mysqli_stmt_execute($stmt)) {
    http_response_code(500);
    exit('Sorry, we could not save your enquiry. Please try again.');
}
 
echo 'Thank you, ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
```
 
---
 
## If the homepage took 14 seconds to load on mobile
 
I'd run PageSpeed Insights on mobile first, then check three things. First, **image and video sizes**: on most slow sites the hero is a multi-megabyte image or an autoplaying slider sent at desktop size to a phone, and compressing it, serving smaller versions to phones and lazy-loading the rest is usually the biggest win. Second, **JavaScript and third-party scripts**: page builders, chat widgets and tracking pixels block the page from showing and keep a phone's processor busy, and many can be deferred or removed. Third, **server response time**: if the server takes seconds just to send the HTML, nothing else can start, and page caching and a CDN usually fix that. I'd check them in this order because each one is likely to save the most time for the least effort.
 