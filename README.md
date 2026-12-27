# Khalid and Sons — Solar & Inverter Website

Pure HTML, CSS, and Vanilla JavaScript multi-page business website.

## Setup
1. Place your logo at `images/logo.png` (exact path required).
2. Add images to `images/`:
   - `hero-solar.jpg` (hero section, ~1600×900)
   - `solar-panels.jpg` (about/services, ~1200×800)
   - Product images referenced in `js/shop.js` (e.g. `images/product-1.jpg` … `images/product-17.jpg`)
   - Service images referenced in `services.html`
3. Open `index.html` in a browser — no build step required.

## Editing products
All products live in the `PRODUCTS` array at the top of `js/shop.js`.
Update `name`, `desc`, `price`, `category`, `image`, and `id`. Buy Now buttons
auto-generate WhatsApp messages to **923028770999**.

## Editing announcements
Announcement messages live in `js/main.js` → `ANNOUNCEMENTS` array.

## Contact form
`js/contact.js` validates and opens WhatsApp with a formatted message.
To also email submissions, connect a backend (Formspree, Netlify Forms, or
your own endpoint) at the marked `TODO` in `contact.js`.

## Deployment
Upload the folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).
Replace canonical URLs and the sitemap domain with your real domain.