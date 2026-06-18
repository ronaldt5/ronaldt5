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

Plain **HTML + CSS + vanilla JavaScript** — no build step or dependencies.
Fonts are loaded from Google Fonts; all imagery is CSS/SVG so the page works
offline once fonts are cached.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customising

- Update the brand name, phone (`+256 700 000 000`), WhatsApp number, email and
  address in `index.html`.
- Replace the CSS-gradient product/gallery placeholders with real photos by
  swapping the `.product__media--*` / `.gallery__item--*` backgrounds in
  `styles.css` for `background-image: url(...)`.
- Adjust the wood colour palette via the CSS variables at the top of `styles.css`.
