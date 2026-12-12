# Lunessa Atelier — Accessory Design Showcase

A front-end-only showcase website for a fictional jewelry & accessories atelier, built with **Vite + React**.
It displays designs only (no cart, no prices). All product data is fake.

## Run it

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # production build into ./dist
npm run preview   # preview the production build
```

The `dist/` folder is fully static, so it can be deployed to Netlify, Vercel, GitHub Pages or any web server.

## Features
- Hero with featured pieces, collections marquee
- Design archive with category chips, collection & metal filters, search and sorting
- Product detail modal (keyboard ← → to browse, Esc to close) with specs, design notes and related designs
- Collections section, atelier process and designer team
- Responsive layout, reduced-motion support
- Every product image is an original SVG illustration drawn from its metal/stone colours — no image files needed

## Project structure
```
src/
  data/products.js          fake catalog: products, collections, designers, metals
  components/ProductArt.jsx SVG illustration for each accessory type
  components/ProductModal.jsx
  App.jsx                   page sections
  styles.css
```

To add a design, append an object to `products` in `src/data/products.js`.
