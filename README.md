# HappySpace Wellbeing — website

The bilingual (Turkish / English) website for HappySpace Wellbeing: *The art of living well.*

Built with [Astro](https://astro.build) as a fast, fully static site. Content lives in plain Markdown/YAML files that the founders can edit through a visual CMS at `/admin`.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks, then builds to dist/
npm run preview    # serves the production build
```

Node 20+ is required (the GitHub Pages build uses Node 22).

---

## Languages & URLs

| Page          | Türkçe (default) | English              |
| ------------- | ---------------- | -------------------- |
| Home          | `/`              | `/en/`               |
| About         | `/hakkimizda/`   | `/en/about/`         |
| Experiences   | `/deneyimler/`   | `/en/experiences/`   |
| Club          | `/club/`         | `/en/club/`          |
| Events        | `/etkinlikler/`  | `/en/events/`        |
| Organisations | `/kurumsal/`     | `/en/corporate/`     |
| Contact       | `/iletisim/`     | `/en/contact/`       |
| Privacy       | `/gizlilik/`     | `/en/privacy/`       |

- **TR / EN switcher** in the header (desktop and mobile) and footer keeps visitors on the equivalent page. On event pages it goes to the translated version, which is linked by a shared `translationKey`.
- **Preference memory:** visitors who choose English are taken to `/en/` the next time they arrive at the homepage.
- **SEO:** each page has a localised `<title>` and description, `hreflang` alternates (`tr`, `en`, `x-default`), Open Graph locale, JSON-LD (Organization, Service, Event, Person) and a bilingual sitemap.
- **Delivery language:** every experience and event shows the language(s) it is actually delivered in (e.g. an English-language talk shows "İngilizce" on the Turkish site).
- The old `/hizmetler` URL redirects to `/deneyimler/` (see `redirects` in `astro.config.mjs`). Other old addresses (`/hakkimizda`, `/kurumsal`, `/iletisim`, `/club`) are unchanged.

The route map lives in `src/i18n/config.ts`; interface strings (navigation, forms, labels) are in `src/i18n/ui.ts`.

---

## Editing content (CMS)

All long-form copy is editable at **`/admin`** using [Sveltia CMS](https://github.com/sveltia/sveltia-cms) (Decap-compatible). Each language is its own entry, so Turkish and English can be updated independently.

| Collection                   | Files                              |
| ---------------------------- | ---------------------------------- |
| Events — Türkçe / English    | `src/content/events/{tr,en}/*.md`  |
| Pages — Türkçe / English     | `src/content/pages/{tr,en}/*.yml`  |
| Legal — Türkçe / English     | `src/content/legal/{tr,en}/*.md`   |
| Site settings                | `src/content/settings/site.yml`    |

**Writing tips**

- The site uses no italics: headlines and quotes are always set upright.
- Leave a blank line between paragraphs.
- To link a Turkish and an English event, give both the same **Translation key**.
- Event times are entered in **Istanbul time**. Past events drop off the "Upcoming" lists automatically.
- Ticking **Draft** hides an event from the live site.
- Uploaded images go to `src/assets/uploads/` and are automatically resized and served as WebP.

**Setting up CMS login (one-time, for a developer)**

1. `backend.repo` in `scripts/build-cms-config.py` is set to `angellinya/happyspace-web`. If the repository moves, change it and run `python3 scripts/build-cms-config.py` to regenerate `public/admin/config.yml`.
2. Founders can then sign in at `/admin` with a GitHub account that has access, either with a personal access token or through an OAuth app (see the Sveltia CMS docs). Every save becomes a commit, and GitHub Pages redeploys automatically (a few minutes).
3. To edit locally without signing in, run `npm run dev`, open `http://localhost:4321/admin/` in Chrome or Edge, and choose **Work with Local Repository**.

If you change the shape of a page's YAML, update the field definitions in `scripts/build-cms-config.py` and regenerate.

---

## Forms

Newsletter, Club application, contact, event registration and organisation enquiries are sent through **[Web3Forms](https://web3forms.com)**, which emails each submission to the inbox its access key was created for. The email subject names the form and language, e.g. "HappySpace web sitesi — İletişim formu (TR)". Forms submit in place with a localised confirmation and still work without JavaScript (they return to the contact page). Each form includes a spam honeypot and a KVKK consent checkbox.

The access key lives in `src/lib/forms.ts`. It is public by design (it can only send messages to that inbox). Until it is filled in, forms show the error message and the build prints a warning. To change the receiving inbox, create a new key on web3forms.com with that address and replace it.

---

## Publishing (GitHub Pages)

The site is published by `.github/workflows/deploy.yml` on every push to `main`, and rebuilt every morning so past events drop off on their own.

- **Address:** `https://happyspacewellbeing.com`, set as `SITE_URL` in the workflow (it controls canonical links, the sitemap and social previews) and as the custom domain in the repo's Settings → Pages. `www.happyspacewellbeing.com` redirects to it.
- **DNS** (managed in Squarespace → Domains): four `A` records for `@` pointing to GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `CNAME` record `www` → `angellinya.github.io`.
- **Test copies:** to publish somewhere hidden from search engines, change `SITE_URL` and set `PUBLIC_NOINDEX: 'true'`.

---

## Journal (paused)

The journal has been taken off the site for now. Its pages, components and the three bilingual essays are kept in `_archive/journal/`, which is not built or type-checked. To bring it back, move the files back into `src/` and restore the `journal` route, collection and navigation entry.

## Design system

`src/styles/global.css` defines the tokens and editorial components.

- **Palette:** Ivory, Sand and Burgundy dominate. Rosewood, Dusty Rose and Terracotta are secondary. Mist Blue, Botanical Green and Butter Yellow are used only as small accents: language chips and the Club "opening" dot. Small text uses Rosewood rather than Terracotta to meet WCAG AA contrast.
- **Type:** Cormorant Garamond throughout (headlines, statements, wordmark), always upright: no italics. Large headlines are set light (300); smaller serif titles use 500 so they stay legible. Instrument Sans for body text and navigation. Both are self-hosted and cover Turkish characters (İ, ı, ğ, ş). `lang` is set on every page so uppercase labels transform correctly in Turkish.
- **Layout:** section openings are centred: a widely spaced capital label, then a burgundy headline, a short lead and an outlined button, following the brand references.
- **Patterns:** the HappySpace symbol (vectorised from `src/assets/brand/happyspace-symbol-original.png` into `src/components/Symbol.astro` and `src/assets/brand/happyspace-symbol.svg`), "01 —" numbered section labels carried over from the original Club page, thin rules, editorial index lists, numbered steps and paper-grain grounds.
- **Motion:** gentle reveal-on-scroll, image settling and underline transitions, all disabled under `prefers-reduced-motion`.

## Images

Photos live in `src/assets/images/` as WebP. At build time the site makes smaller copies of each photo, and every visitor downloads only the size that fits their screen. Large originals therefore don't slow the site down, but they do make the project heavier. Keep new photos small:

- **Event photos:** 1600 × 1067 px (3:2), WebP at quality 85. That's the largest size an event page ever shows, and it usually comes to 40–120 KB.
- **Full-width hero photos:** at most 2200 px wide.
- **Look:** warm, natural light; soft neutral or earthy tones; calm and uncluttered; ideally no faces looking at the camera.
- **Licence:** use only your own photos or free-licence photos, for example the Unsplash License. Not Unsplash+, which is paid.

### Credits

Past-event photos, all from Unsplash under the Unsplash License:

| File | Photographer | Source |
|---|---|---|
| `pastel-sea.webp` | Diego Romeo | unsplash.com/photos/mMDZUdkFVN4 |
| `curtain-light.webp` | 王 大洪 | unsplash.com/photos/ninCiZ_k6jI |
| `tea-hands.webp` | Kelly Sikkema | unsplash.com/photos/mkVAGewqvqU |
| `wheat-path.webp` | heino eisner | unsplash.com/photos/y6dUxc66kAs |
| `stone-stairs.webp` | Tim van Cleef | unsplash.com/photos/x_3_Y6Vc-kc |
| `fog-hills.webp` | Zetong Li | unsplash.com/photos/Uu1MoLHczCo |

---

## Before launch — please review

- [ ] **Events:** the three events are **sample content** (marked in each file) to show the layout. Replace them with real dates, or mark them as drafts.
- [ ] **Delivery languages:** confirm which experiences are offered in English (currently sessions, workshops and talks in TR + EN; programmes and retreats in TR).
- [ ] **Founder quotes:** the personal quotes were removed from the About page (kept in `_archive/about.*.before-quotes.yml`). Confirm the founders quote on the homepage is approved.
- [ ] **Privacy / KVKK notice:** it is a template. Have it reviewed by a legal adviser and add the data controller's registered details.
- [ ] **Photography:** the site uses HappySpace's own photos: the daybeds hero, garden path, lakeside friends, Club villa, tennis court, studio practice and the founder portraits, in `src/assets/images/`. The studio-practice image is a low-resolution crop; replace it with the full-size file if you have it. Confirm you hold the rights to every image before launch.
- [ ] **Forms:** add the Web3Forms access key in `src/lib/forms.ts`, then send a test from each form.
- [ ] **Domain:** DNS points to GitHub Pages and HTTPS is enforced (see Publishing).
