# Carrygo Freight Ltd site

- `index.html` is the only page. Its semantic sections use stable fragment IDs shared by the main navigation, service shortcuts and footer.
- `style.css` contains all colors, layout, breakpoints, interactions and reduced-motion rules. Reuse the palette tokens in `:root` and the shared button, text link and container styles.
- `main.js` is a deferred vanilla script for mobile navigation, active section links, quote validation and contact configuration. Keep WhatsApp and other contact details in their single configuration declarations.
- `assets/` holds supplied WebP photos and their responsive variants. The opening port image loads eagerly; noncritical photos are lazy loaded. Decorative icons use an SVG sprite defined in the document.
- The form is intentionally a demo. Do not enable data collection or add a backend without a separate requirement. The site publishes directly from the repository root and requires no build command.
