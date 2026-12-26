# Iconic Wellness Centre

A lightweight multi-page website made with HTML5 and CSS3. Open `index.html` directly in a browser; no build step, package manager, scripts, or server is required for the pages and local assets.

## Pages

- `index.html` - Home, spa treatments, map, and contact information
- `contactus.html` - Contact form layout and contact details
- `privacy.html` - Privacy Policy page (the previous site supplied a heading and banner only)
- `search.html` - Search field and page directory
- `thank-you.html` - Existing thank-you page content
- `login.html` - Existing member login layout

## Contact form integration

No Google Apps Script URL or source was present in the project, so it was not possible to confirm whether the current integration accepts ordinary HTML form submissions. The static form uses native HTML required and email validation and is structured with the existing field names, but its `action` is intentionally empty and submissions are not connected. It does not display a success result. To enable submissions, deploy or update the Apps Script `doPost(e)` handler to accept `application/x-www-form-urlencoded` fields (`name`, `phone`, `email_from`, `subject`, and `description`), then set the form's `action` in `contactus.html` to that deployed URL. Confirm the handler's redirect/response behavior before linking it to `thank-you.html`.

## Static functionality limits

- Navigation and the CSS-only mobile menu use ordinary HTML links and `<details>`.
- The contact fields use native required and email validation. The login form is visible but its submit button is disabled because no authentication service is configured.
- `search.html` keeps a search field and offers direct page links, but does not produce query results.
- The login screen is a static layout; no member authentication endpoint is configured.

## Structure

```text
index.html
contactus.html
privacy.html
search.html
thank-you.html
login.html
css/
  style.css
  responsive.css
  pages.css
assets/
  images/
  icons/
  fonts/
```

The original image and decorative shape assets are retained under `assets/`. Google Fonts are referenced by the original family names with local system fallbacks; the site remains readable without a network connection.
