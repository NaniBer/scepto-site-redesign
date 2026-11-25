# Scepto Import PLC — Build Progress

## Live Site
- **Production URL**: https://scepto-site.vercel.app (Vercel, account: naniber)
- **Original site (untouched)**: https://website-tau-sooty-96.vercel.app/
- **Dev server**: http://localhost:5173 (Vite HMR)
- **vercel.json**: SPA rewrite rule — all routes → /index.html

## Tech Stack
- React 19 + Vite 7 + Tailwind CSS v4 (@tailwindcss/vite) + react-router-dom v7
- Project root: `/Users/mac/Documents/scepto-site`

## Design System (src/index.css)
- Fonts: Palanquin (100–700 via Google Fonts), Tailwind font-display/font-body
- Palette: bg #0b1626, surface #132741, surface2 #1b3454, deep #060d1a, line #22334b, ink #f4f7fb, mist #9badc6, paper #f7f8fa, card #fff, inklight #0b1626, mistlight #5b6b82, linelight #e4e7ec, volt #f7b500, voltup #ffc21f, arc #2f80ff, amber-ink #8a6400
- Component classes: .shell, .eyebrow, .btn-volt/ghost/ghost-light/navy/outline-navy, .card-dark/light, .panel-light/dark, .chip/chip-volt/chip-amber, .nav-link, .spec-table, .form-input-dark, .rail-link/.rail-icon/.rail-label, .glow, .divider-volt, .zoom, .marquee/.marquee-track, .reveal/.is-shown, .page-fade, .menu-in, .pulse-dot, .stage-progress, .no-scrollbar
- Rules: NO code comments, NO emojis, prefers-reduced-motion respected, document.title per page

## Pages
- **Home (src/pages/Home.jsx)**: Hero (ghost, slide 3.4s, partners text list), brands marquee, animated stats, "What we do" section with auto-scrolling product rail (HomeRail), Why Scepto + storefront, CTA band
- **About (src/pages/About.jsx)**: Story, values, departments, UPS range, battery range, accessories, CTA band
- **Products (src/pages/Products.jsx)**: Hero, A–E direction switcher (Atelier/Vitrine/Dossier/Lookbook/Editorial), CTA band
- **Contact (src/pages/Contact.jsx)**: Form (client-side + honeypot), showroom card, map, opening hours

## Shared Components
- Header (sticky, mobile menu, active route highlight)
- Footer (4-column, 50+w, CTA band)
- SocialRail (fixed left desktop social icons)
- Reveal (IntersectionObserver, stagger support)
- SectionHead (eyebrow + title)

## Data Layer (src/data/content.js)
- Exports: NAV, TAGLINE, BLURB, SOCIALS, CONTACT, VIDEO_EMBED, HERO_SLIDES, STATS, CATEGORIES, PRODUCTS (10 lines with domain field), DOMAINS (4), PARTNERS (10 brands), SECTORS, PROCESS, DEPARTMENTS, UPS_RANGE, BATTERY_RANGE, ACCESSORIES, MARQUEE_BRANDS (9 names), ABOUT_PARAGRAPHS (new intro text), ABOUT_MOTTO ("Driven by quality, powered for innovation, Built for reliability.")
- UPS_RANGE, BATTERY_RANGE, ACCESSORIES — exported but no longer used by any page (tech reference sections were removed)

## Images (public/images/)
- products/: 12 product shots (solar-panel, kstar-hybrid-inverter, lithium-battery, kstar-6kva-tower, generator-kp-bd20p, pump, kstar-cooling, ro-drinking, data-center, generator-large, kstar-hh6ks-allinone, steel-casings)
- accessories/: 5 (breaker, changeover-switch, earthing, surge-protection, water-probe-sensor)
- misc/: storefront.jpg
- scepto-logo.png

## Products Page — Design Directions (currently deployed with A–E switcher)
- **A · Atelier**: bare extralight name list, cursor-following floating image panel (desktop), mobile thumbnails
- **B · Vitrine**: dark gallery, one product at a time, ghost numerals, thin line indicators, 5s auto-tour
- **C · Dossier**: domain-grouped precision rows, "Line 01 — Brand" stamps, middot specs, hover-reveal Enquire
- **D · Lookbook**: 2-col editorial grid, 4:5 portraits, ghost numerals bleeding corners
- **E · Editorial**: AlliedFZ-inspired alternating dark/light zones, accent subheads, volt diamond spec bullets

## Home Page — Product Listing (baked in: auto-scrolling Rail)
- **HomeRail**: infinite seamless drift (~30px/s), duplicated tile set for loop, hover/wheel/pointer pause + 2.4s resume, volt progress bar (sawtooths), edge fade mask, prefers-reduced-motion → manual only
- Previous rejected variants: Pillars (quad domain grid), Index (atelier echo), Bento (asymmetric grid), Stage (dark spotlight), Split (sticky preview)

## What We're Working On Now
1. **Logo replacement for "Principal partners" section in hero** — replace text names (JA Solar · KSTAR · Franklin Electric · Keypower · Kaz) with their actual brand logos. Hero background is dark navy (#0b1626) → need white/monochrome logos. CSS trick: `brightness(0) invert(1)` converts colored logos to white silhouette on dark bg.
2. AlliedFZ.co (alliedfz.co) was fetched — full HTML saved to `/Users/mac/.local/share/opencode/tool-output/tool_06bcb9a9d001e4fXr2KsP8bl1a`. Need to extract brand logo image paths from it using grep/read.
3. After finding logos → download to public/images/logos/ → update Home.jsx partner row to use images with opacity-70 hover:opacity-100, filter brightness(0) invert(1), h-6/h-7.
4. Also consider upgrading the marquee band (MARQUEE_BRANDS) to logo images instead of text names.
5. The user explicitly said **DO NOT DEPLOY before they accept**.

## Deployment Notes
- Vercel deploy: `vercel deploy --prod --yes` from project root
- SPA rewrite in vercel.json ensures deep links work
- Deploy the full site (all pages), not just changed page — Vite builds all at once

## 2026-10-01 — Admin images and production redeploy
- Added image previews, upload and searchable image selection for products, partner logos, company logo, showroom photos and homepage slides.
- Uploads persist in the existing Redis service in production; local development uses public/images/uploads.
- Improved tablet/mobile process numbering and department layout on About.
- Production deployment: dpl_2J51u17zyDLDFtZvMtiyL4oqaXaV, aliased to https://scepto-site.vercel.app. User explicitly approved this redeploy.
- Validation: production build, five backend tests, live authentication and unauthorized-upload checks, image upload/retrieval/library reuse, content save/reload and original-content restoration. All six public/admin routes serve the new application bundle. Browser login, session restoration after reload, and Save changes success were also verified; the test connection intermittently timed out while loading previews.


## 2026-10-06 — Company-profile reconciliation and production content sync
- Reviewed all 12 pages of the updated company profile and cross-checked supplied manufacturer brochures. Expanded the catalogue to 13 product lines in profile order, separating IMPO/Shiyuan pumps and Pibo/Kaz offerings while retaining brochure-supported ranges and existing data-centre offerings.
- Added per-product captions and editable full specification lists, visible solar accessories, Established 2013, the missing landline and office map link. Extracted the correct Pibo control-panel and earthing-rod photos from the profile; retained other current image choices.
- Backed up local and saved production data, then explicitly synchronized Redis content. Restored the existing client list, 13 projects and requested department order. Reconciliation preserves slideshow/company/product/partner image choices, unrelated content and extra offerings.
- Production deployment: dpl_HvLWUj18cCVoZkaysmJGmzoAgYpv, aliased to https://scepto-site.vercel.app. User approved corrections, content synchronization and redeployment.
- Validation: all seven tests and production build passed. Production GET exactly matches backups/production-content-plan.json after live admin saving. Browser verified login, Save changes success, session restoration, 13 product editors, image chooser/library, public catalogue, projects, clients, department order and contact/map links. Mobile accessory/admin and tablet catalogue views were inspected.
- Connection timeout on the first synchronization attempt occurred before saving; unchanged production was confirmed before retry. Retry completed and saved data was verified.
- Before/after production snapshots are in backups; docs/content-sync-notes.txt documents the procedure. Client questions are drafted in docs/client-clarifications.txt and have not been sent. INVT/MICNO, current inventory, the 50+ claim, conflicting project battery quantities and real testimonials remain subject to client confirmation.


## 2026-10-06 — Requested redeployment
- User requested another production redeploy; completed as dpl_EJkjLPvufyCQ1g98Wany1BWWg3TL, aliased to https://scepto-site.vercel.app.
- Production build and all seven tests passed. Live saved content exactly matches the snapshot taken before deployment (13 product lines); authentication and admin route checks passed. Browser confirmed the catalogue and admin login page. No content synchronization or production edits were needed for this redeploy.


## 2026-10-07 — Live photo comparison with company profile
- Read-only audit of the current production product/accessory image selections and live image files against visible company-profile pages. Reviewed all 13 product and five accessory pictures, homepage product slides and both showroom photos. No production content or image selections changed.
- Five visual matches: cooling unit, Pibo panel, Kaz RO assembly, casing bundle and earthing rod. Eleven other catalogue/accessory images differ in photograph/model and need manufacturer confirmation or replacement for strict PDF parity.
- Clear replacements: duplicated pump image under Shiyuan, MICNO logo in a product-photo slot, and homepage showroom fallback IMG_1641.jpg showing a Pibo panel rather than the storefront. About storefront shows the same recognizable premises as the profile from a different angle.
- Saved full findings and three side-by-side comparison sheets plus a summary graphic in docs/photo-audit.

## 2026-11-12 — Client comment round (website commentes.docx)
- Homepage rebuilt after the Wider reference: transparent header that turns solid on scroll, full-viewport hero slider (crossfade, slow zoom, scroll parallax), category cards, "Why choose Scepto" in the About-our-company layout, partner logo carousel on white, dark navy "Get a Quote" band (shared CtaBand on Home, About, Products, Projects, categories, product pages).
- Catalogue: /products (categories) -> /products/:category (grid) -> /products/:category/:slug (detail with specs and Request a Quote, which prefills the contact form). Optional `model` and `gallery` fields per product; admin has a Model field.
- Partner logos trimmed to their artwork (same files, same names); keypower.png recolored from white to navy for the white background. Hero photos rotated into public/images/hero/.
- Production Redis still holds the old heroSlides: sync (docs/content-sync-notes.txt) or edit slides in /admin to show the new hero. Not applied, not deployed.
- Palette aligned to the logo artwork (sampled from scepto-logo.png): yellow #F9B018, blue #1359A4. Navy backgrounds are now blue navy (#0B2545 family) instead of near-black; off-brand bright blue #2f80ff removed. Official client colour codes were not supplied; swap the tokens at the top of src/index.css if they differ.

## Client round 2: About, Products and Contact navigation

- Header: quick contact bar (phone, email, WhatsApp) above the nav; hover mega-menus for About (with an Industries We Power flyout) and Products (categories with live product preview). Mobile drawer lists the same links.
- Products now use six categories (Water Pumps, UPS, Solar Products, Water Filters, Generators, Other Products). Mapping lives in `src/data/catalogue.js` (`CATEGORY_BY_PRODUCT`); a product can override it with a `category` field in the admin. Old `/products/<domain>/<slug>` URLs redirect.
- About sub-pages under `/about/*`: industries (+ one page per sector), organizations (logos only), how-we-work, brands, departments. Mission, vision and values copy is a draft in `src/data/aboutContent.js` and needs client approval.
- Organization logos: drop image files into `src/assets/clients/` named after the client (e.g. `iom.png` or `commercial-bank-of-ethiopia.png`); clients without a file show their name as a text tile.
- Contact: phone field added, contact details with icons, inquiry/quotation/partnership cards that pre-fill the form, map of the office. The form still only simulates sending; it needs an email backend before launch.

## 2026-11-25 — Client comment round 3 and production redeploy
- Heading swaps: "Why choose Scepto" and "Product lines" are now the main headings (centered product lines); small labels removed from Partners, Industries, How We Work, Departments and Projects; "Request a quote today" made bigger/bolder with a smaller CTA title.
- Product rail numbering removed. Brands We Represent removed from Projects and About (page deleted; /about/brands redirects to /about). Organizations We Serve removed from the Projects page.
- About: mission/vision/values now before the video; new banner photo via a separate `aboutHero` image setting (admin: "About page banner photo", default IMG_3943).
- Projects: cards simplified to photo, client, title and 2-line summary (Reveal + hover animations kept). Project photos are showroom/product placeholders picked by equipment type until real project photos are supplied (`img` on a project overrides).
- New News page (/news, /news/:slug) with an admin News tab. Starter item (EBS TV feature) has no date and needs client confirmation. Live Redis has no `news` key yet, so the seed in public/content.json is shown until the client saves from the News tab.
- Organization logos: 9 of 25 added in src/assets/clients/ (IOM, CUAMM, NBE, CBE, Awash, Sidama, Debub Global, Bunna, Addis Ababa). Others still need files from the client; logo use needs client OK.
- Production deployment: https://scepto-site-49zdvl3qc-nazrawit-berhanus-projects.vercel.app, aliased to https://scepto-site.vercel.app. User requested the redeploy. Seven tests and build passed; live routes, News page and organization logos verified. No production content was changed.
