# Valerio Drywall & Finishing — website

A static, bilingual (English / Español) website. No build step: open `index.html` or host the folder anywhere (GitHub Pages, Netlify, etc.).

## Updating content
- `js/config.js` — phone, email, hours, areas served, social links, **services**, **projects (gallery)** and **testimonials**. Everything marked PLACEHOLDER / `[brackets]` must be replaced.
- `js/i18n.js` — all page text in English and Spanish (including the About story: keys `about.story.*`).
- The images in `images/placeholders/` are illustrated stand-ins, not real photos; replace them with real project photos (set `photo`/`before`/`after` in `js/config.js`).
- Photos: put images in `images/` and set `photo`, `before`, `after` in `js/config.js`. Add new projects at the top of `PROJECTS`.
- Contact form: set `formEndpoint` in `config.js` (e.g. a Formspree URL) to receive submissions with photos. Without it, the form opens the visitor's email app.
- For local SEO also set `url`, `address`, `city`, `state` in `config.js`, and update the phone in the `tel:` links of the "Call Now" buttons (they are updated automatically by JS).
- Colors: CSS variables at the top of `css/styles.css` (navy / blue / gold from the logo; light theme only). Logo: `images/logo.svg` and the inline mark in `js/site.js`. Hero photo: set `--hero-img: url(images/hero.jpg)` on `.hero`.
