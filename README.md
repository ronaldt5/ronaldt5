# Mukisa Woodworks — Landing Page

A responsive, single-page landing site for a Ugandan wood-works company that
manufactures handcrafted wooden furniture — chairs, beds, tables, wardrobes and
custom joinery.

## Features

- **Hero** with headline, call-to-action buttons and trust stats
- **Products** grid (chairs, beds, tables, wardrobes, sofa frames, custom work) with UGX pricing
- **About / story** section highlighting Ugandan craftsmanship
- **Gallery** of workshop pieces
- **Why choose us** feature highlights
- **Customer testimonials**
- **Quote request form** that pre-fills a WhatsApp message (no backend required)
- Sticky header with mobile menu, scroll-reveal animations, floating WhatsApp button
- Fully responsive and accessible (reduced-motion friendly)

## Tech

A single, self-contained **`index.html`** — the CSS and JavaScript are embedded
right inside it, so there are no separate files to manage and nothing extra to
load. Fonts come from Google Fonts; all imagery is CSS/SVG.

## Preview it

**Just double-click `index.html`** — it opens in your web browser, fully styled.
Because everything is in one file, it always looks right no matter where you
open it from.

(Optional) To serve the folder instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customising

Everything lives in `index.html`:

- Update the brand name, phone (`+256 700 000 000`), WhatsApp number, email and
  address.
- Replace the CSS-gradient product/gallery placeholders with real photos by
  swapping the `.product__media--*` / `.gallery__item--*` backgrounds for
  `background-image: url(...)` in the `<style>` block.
- Adjust the wood colour palette via the CSS variables at the top of the
  `<style>` block.
