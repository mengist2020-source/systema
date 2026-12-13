# SYSTEMA Institutional Engineering Website

Responsive static website built from the supplied SYSTEMA content.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive design
- `script.js` — mobile navigation, application-link handling and email helper
- `config.js` — editable site settings

## Before publishing
1. Open `config.js` and set `applicationUrl` to the published Google Forms respondent URL. Example: `https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform`.
2. Confirm the email addresses, domain and any telephone/social details.
3. Publish a Privacy Policy and Terms of Use before collecting applicant information.
4. Test the site on mobile and desktop.

The application button currently opens an email enquiry until a Google Forms URL is configured. The contact form prepares an email in the visitor's email application; it does not save submissions to a database or send mail from a server.

## Preview
Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Hosting
Upload all four site files to the public web directory (commonly `public_html`) while keeping them in the same folder.
