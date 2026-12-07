# Testimonials section — saved for later

Removed from the live site (home-page section, "Testimonials" nav tab, and the
testimonials.html page) until there are real client reviews. Nothing was
changed in the saved copies, so putting it back is copy/paste:

| Saved file | Put it back in |
|---|---|
| `home-section.html` | `index.html`, between the services section and the `<section class="cta">` block |
| `testimonials.html` | repo root as `testimonials.html` (update the `?v=` numbers to match other pages) |
| `site-js-renderer.js` | `js/site.js`, just above the `// gallery` block |
| `config-data.js` | `js/config.js`, after `window.PROJECTS` (replace the 3 placeholders with real quotes, set `placeholder:false` or delete that key) |
| (nav tab) | in `js/site.js`, add `["testimonials", "testimonials.html"], ` back to the `pages` list between `["work", "gallery.html"]` and `["contact", "contact.html"]` |

Left in place (harmless, unused now) so nothing else is needed:
- `css/styles.css`: the `.quote` card styles and the phone rule showing only 1 quote on the home page
- `js/i18n.js`: all `test.*`, `nav.testimonials` and `meta.testimonials.*` strings, English and Spanish

## How it looked
- **Home page:** after the services preview, a centered "Kind words / What our neighbors say" heading
  (ES: "Buenas palabras / Lo que dicen nuestros vecinos"), a 3-column grid of quote cards
  (1 card on phones), and a ghost button "Read more reviews" linking to the testimonials page.
- **Quote card:** white square card, gold top border, italic quote text, then the customer's
  name · project type underneath. Placeholder cards also showed a small tag
  "Placeholder — to be replaced with a real review".
- **Testimonials page:** page banner "Customer Testimonials / Honest feedback from the people we've worked for."
  (ES: "Opiniones de clientes"), the full grid of cards, then the line "Worked with us? We'd love to hear how it went…",
  review-link buttons (Google/Facebook, only shown when set in config) and a "Contact" button.
- Nav tab label: "Testimonials" / "Opiniones".

Once real reviews exist: replace the placeholders, restore the pieces above, and remove the
placeholder tag.
