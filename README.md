# PLATE — The Art of Scent

React + Vite frontend demo for a premium perfume store.

## Run locally

```bash
npm install
npm run dev
```

## Implemented in this frontend version

- Product catalogue, search, filters, sorting, favourites and recently viewed items.
- Product details with fragrance notes, stock indicator and customer reviews.
- Cart, quantity checks against locally stored stock, checkout and local order history.
- Local promo codes, gift wrapping option and selectable payment method labels.
- Product comparison (up to three products).
- PLATE AI catalogue-based recommendation fallback.
- Admin views for dashboard, products, orders, customers, inventory, reviews, promo codes, newsletter subscribers and store settings.
- About page; newsletter signup.
- Browser persistence through `localStorage`.

## Important scope

This version intentionally does **not** add Node.js, Express, NestJS, PostgreSQL, Prisma, a REST API or any other backend/database stack, as requested. It remains a frontend-only learning/demo project. Data is stored in the current browser only. Payme/Click choices are interface placeholders and do not process real payments. Email verification, AI key handling, account security, shared customer data, image hosting and real notifications require services/server-side work that is outside this version.

The admin login and browser-stored role are demo-only and must not be treated as secure authentication for a public store.


## Product photos from the supplied contact sheet
15 individual product images were cropped from the image supplied by the user and saved under `public/products/`. Matching products use these local images in both catalogue cards and product detail views. Other catalogue products retain their existing image sources.


## Product image update
- 15 images separated from the supplied contact sheet, white background, exported at 3840 × 3840 px WebP.
- The Ex Nihilo Fleur Narcotique item was removed from the catalogue.
- These are 4K-sized upscaled exports; source detail is limited by the supplied contact sheet.
