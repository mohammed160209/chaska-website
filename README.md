# CHASKA — roasted makhana storefront

Live site: https://snackchaska.shop/

CHASKA is a roasted-makhana (fox nut) snack brand. This repository is the source code of its storefront website.

> **Note:** this is an existing live site, submitted as my final project for the IIMBx Website Development course (ID21x). It was not built for the course.

## What the site has

- Home, Collections (4 flavours + a variety box), product detail pages with pack-size options
- Shopping bag drawer and `/cart` page (quantity edit/remove; bag saved in the browser's `localStorage`)
- Our Story (`/about`), FAQ, Contact, B2B & gifting page with enquiry form
- Policy pages (shipping, returns, privacy, terms)
- Note: the bag does **not** take payment. "Checkout" downloads a text summary of the bag; the contact and B2B forms open the visitor's email app (`mailto:`).

## Tech stack

React 19, React Router 7, Vite 8, Motion (animation), Swiper (carousel), Hugeicons, Fontsource fonts (Bricolage Grotesque, Plus Jakarta Sans). Plain CSS in `src/style.css`. A post-build script (`scripts/postbuild-seo.mjs`) generates per-route HTML, `sitemap.xml` and `llms.txt`.

## Run locally

```sh
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Deployment

Static build (`dist/`) served on Cloudflare with the custom domain snackchaska.shop. `public/_redirects` provides the redirects and single-page-app fallback.

## Folder structure

```
index.html            HTML shell
public/               static files: images, favicons, robots.txt, sitemap.xml, _redirects
scripts/              postbuild-seo.mjs (route HTML + sitemap)
src/main.jsx          routes, pages, cart and components
src/catalog.js        product data
src/pack-snapshot.json pack sizes and prices
src/policies.js       policy page text
src/seo.js            per-route titles/descriptions/JSON-LD
src/style.css         styles (+ src/fixes/*.css)
```
