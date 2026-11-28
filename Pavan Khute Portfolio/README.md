# Pavan Khute — Personal Portfolio

A responsive single-page portfolio built with HTML, CSS, and vanilla JavaScript.

## Project structure

- `index.html` — page content, navigation, project details, certificates, contact section, and modal markup.
- `style.css` — theme variables, layout, responsive styles, and modal styling.
- `script.js` — theme switching, mobile navigation, scroll effects, project/certificate/resume modals, and contact form behaviour.
- `assets/` — profile photo, certificate images, RudraX project images, and resume PDF.

## Run locally

1. Extract the ZIP file.
2. Open the `pavan-portfolio-brittany-inspired` folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension, or open the file directly in a browser.
4. Keep the `assets` folder beside `index.html`; do not move the images or resume without updating their paths.

## Email behaviour

Email links and the contact form open a pre-addressed Gmail compose window for `pavankhute23@gmail.com`. Gmail must be signed in for the compose window to be ready to send. This avoids depending on the visitor's operating-system `mailto:` handler.

If the contact email address changes, update it in:
- the Gmail compose links in `index.html`
- `receiverEmail` in `script.js`

## Theme

The dark theme remains the default. The selected theme is saved in browser local storage when available. Light-theme overrides are grouped near the end of `style.css`.

## Before publishing

- Confirm that the email address and social profile links are correct.
- Replace the generic GitHub profile links with individual project repository links when those repositories are ready.
- Confirm that the resume PDF and all certificate/project images are the latest versions.
- Test the portfolio at desktop and mobile widths.
- The resume preview is a convenience feature, not a security barrier; a public PDF can still be saved or captured by visitors.
