# Eldeco Channel Partner Site — React (eldecogrp.com)

ONE repo: **vaibhav163/eldego7peak** holds this React source, and Vercel builds
and deploys it automatically on every push to `main`
(root `vercel.json`: build `npm run build`, output `dist`).
The build is prerendered (SSG) — every page is real static HTML, same URLs,
same sitemap, same SEO.

## Local development

```bash
npm install
npm run dev     # styled site at http://localhost:5173
```

## Making a change live

Edit the code (photos go in `public/assets/images/...`, pages in `src/pages/`),
commit and push to `main`. Vercel builds and deploys — no manual dist upload.
Always `git pull` before you start, so you build on the latest code.

## What's inside

- `src/` — React source (components, pages, `src/data/`, `src/config.js` EmailJS keys)
- `public/` — static files copied verbatim into dist (css, images, js/config.js, sitemap.xml, robots.txt)
- `scripts/prerender.mjs` — prerenders every route to static HTML in `dist/`
- `tools/` — data export + audit scripts

## EmailJS (unchanged)

- Service ID: `service_fkmfynb` · Template ID: `template_bdjcyq6` · public key in `src/config.js`
- Enquiry forms send email first; on failure WhatsApp opens with the same details.
