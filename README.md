# Carrygo Freight Ltd

A responsive, single-page marketing website for a Kenya-based freight forwarding and logistics company. The site uses plain HTML, CSS and vanilla JavaScript, with the supplied WebP images and no frontend framework or build step.

## Run locally

Open `index.html` directly in a browser, or run `netlify dev --port 8889` from the project directory if the Netlify CLI is installed. The typography uses Google Fonts with local system fallbacks.

## Edit and deploy

- Edit page copy and metadata in `index.html`, design and layout in `style.css`, and form and navigation behavior in `main.js`.
- Update the phone, email and office address in `CONTACT_DETAILS` in `main.js`. Set `WHATSAPP_NUMBER` in the same file to the international WhatsApp number, including its country code. If no valid number is configured, the floating button opens the WhatsApp contact information on the page.
- The quote form is a browser-only demo. It validates entries and confirms success without transmitting or storing anything.
- Replace supplied photos or their smaller `srcset` variants in `assets/` as needed. Renaming an image requires updating the corresponding markup.
- Netlify publishes the repository root with no build command, as set in `netlify.toml`. Canonical and Open Graph URLs use `https://carrygo.co.ke/`.
