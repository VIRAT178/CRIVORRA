# CRIVORRA — Complete Website, Visual, Technical & SEO Architecture Audit

**Website:** https://crivorra.com/  
**Audit Date:** 2026-12-15  
**Scope:** Read-only repository architecture audit, live browser visual/UX audit (`1440×900`, `1280×800`, `390×844`, `360×800`), live HTTP/indexability probe, technical & on-page SEO review, keyword-to-page mapping, proposed information architecture, conversion audit, and prioritized roadmap.  
**Important Data Integrity Note:** No Google Search Console rankings, search volumes, keyword difficulty, CPC figures, or unverified Core Web Vitals field scores are claimed in this report. Any metric or behavior not directly observable from the repository, live DOM/HTTP responses, or browser sessions is explicitly marked as **Potential issue requiring external verification**.

---

## 1. Executive Summary

CRIVORRA (`https://crivorra.com/`) has a strong visual brand identity and a solid technical foundation compared to a typical single-page React app: it already implements React Router (`/`, `/about/`, `/services/seo/`), route-specific `SeoHead.tsx` updates, a build-time `staticRouteHtmlPlugin` in `vite.config.ts` emitting route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and Twitter tags into `dist/about/index.html` and `dist/services/seo/index.html`, a valid XML sitemap, and a working Brevo-backed project inquiry API.

However, **confirmed technical SEO, UX, performance, and conversion gaps** currently limit organic discovery, crawl efficiency, and lead capture:

1. **Critical / High SEO & Indexability Gaps:**
   - `/services/seo/` is an **orphan route** with **zero internal links** anywhere in `Navbar.tsx`, `Footer.tsx`, `HeroSection.tsx`, `DigitalGrowthEcosystem.tsx`, or `AboutCrivorraPage.tsx`.
   - `dist/about/index.html` and `dist/services/seo/index.html` inherit all **5 homepage JSON-LD blocks verbatim** (including homepage `FAQPage` and fragment-based `BreadcrumbList`), while `/services/seo/` lacks route-specific `Service`/`BreadcrumbList`/`FAQPage` JSON-LD in its static HTML.
   - `index.html` declares a `WebSite` `SearchAction` (`/?q={search_term_string}`) that does not exist, and an `FAQPage` schema whose text answers are **not visible in the homepage DOM** (`FrequentlyNotAskedQuestions.tsx` renders videos only).
   - Live Vercel hosting serves HTTP **200** on both trailing-slash and non-trailing-slash URLs (`/about` and `/about/`, `/services/seo` and `/services/seo/`) without 301/308 canonical redirects, and serves HTTP **200** on non-existent URLs (`/nonexistent-audit-test-404`) as **soft 404s**.
   - `/` renders **two `<h1>` tags** (`IntroVideoSection.tsx:272` and `HeroSection.tsx:67`, plus a third transient `<h1>` inside `CrivorraLoader.tsx:206` during the ~4-second preloader).
   - Only 1 of CRIVORRA's 8 core services (`/services/seo/`) has a dedicated indexable page; the other 7 services plus web development and AI automation exist only inside a 3D canvas orbit on `/` where content is hidden until hovered/clicked.

2. **High Performance & Bundle Issues:**
   - Single unsplit `1.17 MB` JS bundle (`dist/assets/index-DD3b5Oll.js`) eagerly loads Three.js, GSAP, Motion, Lenis, Lucide, and `canvas-confetti` on every route.
   - `~96.3 MB` of static `.mp4` videos (`Q1`–`Q6`, `META AD RUN`, `GOOGLE ADS RUN`) are bundled into `dist/assets/`, plus `3.77 MB` unused `public/digitalmarketing.mp4`, `71.3 MB` unimported `Crivorra Digitals.mp4` at repo root, and `1.70 MB` uncompressed `Crivorra Digital Marketing Banner.png` used as the LCP/above-the-fold intro poster.
   - **8 concurrent WebGL contexts** mount on `/` (`EcosystemCanvas`, `RotatingCSymbol`, and `6× Step3DCanvas`).

3. **High Visual, Accessibility & Conversion Friction:**
   - On desktop (`1440×900` / `1280×800`), the back-orbiting 3D service nodes get occluded behind the central logo, `#services` anchor navigation clips the heading under the fixed navbar, and the centered blue Play button on `IntroVideoSection` covers the `"MARKETING"` text in the new thumbnail banner.
   - On mobile (`390×844` / `360×800`), the 3D orbital nodes clip off-screen and overlap the central logo; there is a `~250–300px` grid gap above the hero wordmark pushing the hero CTA to the bottom edge of the fold; and the navbar/footer contain sub-`44px` tap targets.
   - `FinalCTASection.tsx` displays `crivorra@gmail.com` while linking `mailto:contact@crivorra.com` (inconsistent with `/services/seo/`, which shows `contact@crivorra.com`), `Phone / WhatsApp *` in `ProjectPlannerModal` is marked required (`*`) without an HTML `required` attribute, and `/api/brevo/status` returned HTTP `404` on live `crivorra.com` (indicating the live deployment may lag behind the local `backend/routes.ts` or exclude that route).

---

## 2. Existing Project Architecture

### 2.1 Stack & Runtime Architecture
- **Frontend:** Vite `^6.2.3`, React `^19.0.1`, TypeScript `~5.8.2`, Tailwind CSS v4 (`@tailwindcss/vite` `^4.1.14`), React Router DOM `^7.18.7`.
- **Animation & 3D:** `three` `^0.186.0` (raw Three.js), `motion` `^12.23.24` (`motion/react`), `gsap` `^3.15.0` (`CrivorraLoader` only), `lenis` `^1.3.26` (smooth scroll), `canvas-confetti` `^1.9.4` (`ProjectPlannerModal` success celebration).
- **Backend / Serverless:** Express `^4.21.2` (`server.ts` for local/Node server; `api/[...path].ts` wrapping `backend/routes.ts` for Vercel serverless functions) + Brevo REST API v3 (`backend/brevo.ts`).
- **Build Pipeline (`package.json:8`):** `vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs`.
  - Note: `dist/` is also `vercel.json:5` `outputDirectory`, causing `dist/server.cjs` and `dist/server.cjs.map` to sit inside the static deployment output directory.

### 2.2 Dependency & Asset Inventory Findings

| Category | Item | Status / Evidence | Classification |
|---|---|---|---|
| Unused dependency | `@google/genai` (`^2.4.0`) | `package.json:15`; **0 imports** across `src/`, `backend/`, `api/`, `server.ts`, `vite.config.ts` | **Low** (Confirmed) |
| Redundant dependency | `autoprefixer` (`^10.4.21`) | `package.json:35`; **0 references**; Tailwind v4 `@tailwindcss/vite` handles vendor prefixing | **Low** (Confirmed) |
| Duplicate entry | `vite` (`^6.2.3`) | Listed in both `dependencies:31` and `devDependencies:41` | **Low** (Confirmed) |
| Misplaced build/type deps | `@tailwindcss/vite`, `@vitejs/plugin-react`, `@types/canvas-confetti`, `@types/three` | Declared in `dependencies` (`package.json:16-19`) instead of `devDependencies` | **Low** (Confirmed) |
| Duplicate lockfiles | `package-lock.json` + `bun.lock` | Both exist in repo root while `vercel.json:4` runs `npm run build` | **Low** (Confirmed) |
| Dead 3D components | `HeroCrivorraCanvas.tsx` (354 lines), `OurApproachCanvas3D.tsx` (890 lines) | Never imported anywhere in `src/` | **Low** (Confirmed) |
| Dead types / props / helpers | `src/types.ts` (`NavItem`, `StatItem`, `EcosystemServiceNode`); unused props/imports in `CrivorraLoader.tsx`, `Navbar.tsx`, `BrandLogo.tsx`, `FinalCTASection.tsx`, `AboutCrivorraPage.tsx`, `ApproachPipelineAnimation.tsx`, `FrequentlyNotAskedQuestions.tsx`, `ProjectPlannerModal.tsx` | Verified by source inspection | **Low** (Confirmed) |
| Unreferenced video assets | `Crivorra Digitals.mp4` (`71.3 MB` at root), `public/digitalmarketing.mp4` (`3.77 MB` copied to `dist/`) | No active imports after migration to YouTube embed `Ku-NUqDD53M` | **Medium** (Confirmed) |
| Duplicate logo PNGs | `public/Crivorra Digitals.png`, `public/crivorra-digitals.png`, `public/crivorra-digitals-transparent.png` (686,639 B each); `public/logo.png`, `public/favicon.png`, `public/Crivorra Digitals original.png` (610,267 B each) | Byte-identical duplicates in `public/` | **Low** (Confirmed) |

### 2.3 Homepage Sections & Shared Layout Components
- **Layout:** `Navbar.tsx` (fixed top header + mobile drawer) and `Footer.tsx` (shared across all routes in `App.tsx:137-167`).
- **Preloader:** `CrivorraLoader.tsx` (`z-[99999]`, `4000ms` total lifetime, runs on every initial hard load).
- **Modal:** `ProjectPlannerModal.tsx` (3-step wizard submitting `POST /api/project-inquiry`).
- **Homepage (`/` in `App.tsx:102-124`) section order:**
  1. `IntroVideoSection.tsx` (`#home`) — YouTube IFrame API facade (`Ku-NUqDD53M`) with `/Crivorra Digital Marketing Banner.png`.
  2. `HeroSection.tsx` (`#hero`) — Wordmark image, typewriter phrase (`YOUR DIGITAL GROWTH PARTNER`), tagline, primary CTA.
  3. `DigitalGrowthEcosystem.tsx` (`#services`) — `EcosystemCanvas` (Three.js) + 8 orbiting service buttons + detail tray + `<video>` / YouTube modal.
  4. `FrequentlyNotAskedQuestions.tsx` (`#fnaq`) — 6 accordion rows (`Q1.mp4`–`Q6.mp4`) with inline video expansion and popup modal.
  5. `OurApproachSection.tsx` (`#approach`) + `ApproachPipelineAnimation.tsx` + `Step3DCanvas.tsx` — 6 auto-cycling steps (`01`–`06`), each rendering its own Three.js WebGL canvas.
  6. `FinalCTASection.tsx` (`#contact`) + `RotatingCSymbol.tsx` — Dark CTA banner with email pill and 3 trust items.

---

## 3. Existing Route Inventory

| Route | Component | Static HTML Emitted (`vite.config.ts`) | Live HTTP Status (`crivorra.com`) | In `sitemap.xml` | Internal Links Pointing Here |
|---|---|---|---|---|---|
| `/` | Inline `homePage` (`src/App.tsx:102-124`) | `dist/index.html` | `200 OK` | Yes (`priority 1.0`) | `Navbar`, `Footer`, `AboutCrivorraPage`, `SEOServicesPage`, `ProjectPlannerModal` |
| `/about/` | `AboutCrivorraPage` (`src/App.tsx:144-150`) | `dist/about/index.html` | `200 OK` | Yes (`priority 0.8`) | `Navbar` (`About`, `About Crivorra ↗`), `Footer` (`About Crivorra`) |
| `/about` (no slash) | Redirected/matched client-side (`vercel.json:7-10`) | Serves `/about/index.html` | `200 OK` (no 301 redirect) | Canonical is `/about/` | None |
| `/services/seo/` | `SEOServicesPage` (`src/App.tsx:152-158`) | `dist/services/seo/index.html` | `200 OK` | Yes (`priority 0.9`) | **0 internal links (Orphan route)** |
| `/services/seo` (no slash) | Matched (`vercel.json:16-18`) | Serves `/services/seo/index.html` | `200 OK` (no 301 redirect) | Canonical is `/services/seo/` | None |
| `*` (e.g. `/nonexistent-audit-test-404`) | `<Navigate to="/" replace />` (`src/App.tsx:159`) | Rewritten to `/index.html` (`vercel.json:24-26`) | **`200 OK` (Soft 404)** | No | N/A |

**Live API probe (`https://crivorra.com`):**
- `GET /api/health` -> `200 OK` (`application/json`, 92 bytes).
- `GET /api/brevo/status` -> `404 Not Found` on live `crivorra.com` (though defined in local `backend/routes.ts:17-24`, which exposes `adminEmail` and `senderEmail` without authentication).

---

## 4. Desktop Visual Audit (`1440×900` & `1280×800`)

### 4.1 Preloader (`CrivorraLoader`)
- **Observation:** Cycles agency buzzwords (`MARKETING`, `EVOLVE`, `INNOVATION`, etc.) inside a full-screen overlay for ~4s (`LOADER_CONFIG.TOTAL_LIFETIME_MS = 4000`) on every initial page load across `/`, `/about/`, and `/services/seo/`.
- **Evidence:** `src/components/CrivorraLoader.tsx:19,61-62,206`; verified on live desktop browser load.
- **Why it matters:** Blocks first interaction on landing pages (especially `/services/seo/` and `/about/`) for ~4 seconds, hurting perceived speed and potentially delaying LCP measurement.
- **Recommended action:** Remove blocking preloader on content subpages (`/about/`, `/services/seo/`), or convert to a non-blocking subtle intro / session-scoped animation under `1s` that never covers above-the-fold H1/media.
- **Priority:** **High** (Confirmed).

### 4.2 Navbar & `IntroVideoSection` (`1440×900` & `1280×800`)
- **Observation (Positive):** On both `1440×900` and `1280×800`, the fixed white navbar (`~137px` tall at top) keeps the left logo, centered 6-item pill (`Home`, `Services`, `Questions`, `Approach`, `About`, `Contact`), and right `About Crivorra ↗` CTA on a single horizontal line with zero overflow (`1272px` body width at `1280px`).
- **Confirmed Issues:**
  1. **Play button covers banner typography:** In `IntroVideoSection.tsx:303-315`, the centered circular blue Play button (`h-14 w-14 sm:h-18 sm:w-18`) sits directly over the word `"MARKETING"` in `/Crivorra Digital Marketing Banner.png` (and on live `crivorra.com` prior to deployment, over the presenter's neck/chin).
  2. **Missing primary conversion CTA in desktop navbar:** Desktop navbar right CTA links to `About Crivorra ↗` (`/about/`) rather than a high-intent `"Start a Project"` or `"Free Strategy Call"` CTA (`Navbar.tsx:93-114`), whereas mobile drawer has `"Start a Project"`.
  3. **`Services` dropdown/link gap:** Clicking `Services` scrolls to `/#services` and misses `/services/seo/`.

### 4.3 `HeroSection` (`1440×900` & `1280×800`)
- **Observation:** Centered wordmark, vibrant gradient typewriter headline (`YOUR DIGITAL GROWTH PARTNER`), positioning line (`We don't Sell our Services / We Optimize Your Business!`), and `"Want to Grow Your Business"` gradient CTA render with crisp contrast and spacing on desktop.
- **Confirmed Issues:**
  - `min-h-[90vh] lg:min-h-screen` (`HeroSection.tsx:42`) combined with `IntroVideoSection` creates two stacked full-viewport hero blocks on `/`, pushing the core brand statement and primary CTA completely below the initial fold on `1440×900` and `1280×800`.
  - On `AboutCrivorraPage` (`https://crivorra.com/about/`), the top-right navbar button `"About Crivorra ↗"` remains highlighted pointing to the current page (`/about/`), offering no conversion action in the header.

### 4.4 `DigitalGrowthEcosystem` (`#services`)
- **Confirmed Issues:**
  1. **3D node occlusion behind central hub:** Back-orbiting service nodes (e.g., `Meta Ad run` / `Google my business` depending on rotation angle) pass behind the central `CRIVORRA DIGITALS` circle and become partially occluded and non-clickable at those angles.
  2. **Sticky navbar clips `#services` heading:** Clicking `"Services"` in the navbar scrolls `#services` (`pt-16 sm:pt-24` without `scroll-margin-top`) so `"Explore Our Services"` tucks partially behind the fixed `~105–137px` header.
  3. **Zero scannable copy on page load:** Service descriptions (`shortDesc`) and `capabilities` are invisible until a user hovers or clicks a moving 3D node (`capabilities` is never rendered at all).

### 4.5 `FrequentlyNotAskedQuestions`, `OurApproachSection`, `FinalCTASection` & `Footer`
- **FNAQ:** Clean 6-row accordion; video popup opens and closes via button/Escape. Minor grammar/case issues (`why it is Necessary?`).
- **OurApproachSection:** All 6 stages (`01 DISCOVER` to `06 GROWTH`) align in a single row on `lg:` (`1280px` & `1440px`) with smooth active-step highlight.
- **FinalCTASection:**
  1. **Visible email mismatch:** Displays `crivorra@gmail.com` (`FinalCTASection.tsx:53`) while linking `mailto:contact@crivorra.com` (`:49`), whereas `SEOServicesPage.tsx:852` displays `contact@crivorra.com`.
  2. **CTA copy grammar:** `"CLICK HERE FOR FREE CONSULTANT"` (`FinalCTASection.tsx:44`) uses `"CONSULTANT"` instead of `"CONSULTATION"`.
  3. **Low trust-strip contrast:** `text-slate-400` on `#070B19` dark grid background (`:58-70`) reduces visual prominence of trust badges.
- **Footer:** Clean white layout with 4 large social icon buttons, nav links, and copyright. `Privacy Policy` and `Terms of Service` (`Footer.tsx:117,119`) are non-functional `<span>` elements despite `cursor-pointer` styling.

### 4.6 Subpages (`/about/` & `/services/seo/`) at `1440×900`
- **`/about/`:** Balanced layout with back link, H1 `"YOUR DIGITAL GROWTH PARTNER"`, 4-column metric bar (`8`, `4.8x`, `99.2%`, `24/7`), 2-column `"The Crivorra Standard"` + `"CORE PHILOSOPHY"` block, and dual CTA card. Note: `4.8x Average Client ROAS` and `99.2% Retention & Growth Rate` (`AboutCrivorraPage.tsx:30-31`) have no methodology, timeframe, or case-study proof backing them.
- **`/services/seo/`:** Best-structured SEO page on the site—clear breadcrumb (`Home / Services / SEO Services`), gradient H1, primary & secondary CTAs, 4 jump pills, 4 pillar cards, deep-dive dark Technical SEO grid (verified in [desktop_1440_seo_technical.png](file:///C:/Users/MODERN_14/.gemini/antigravity/brain/e85563bd-a601-400b-9fb5-dd5d992f2705/audit-screenshots/desktop_1440_seo_technical.png)), 5-step workflow, accessible FAQ accordion (`aria-expanded` toggling verified), and bottom CTA with `contact@crivorra.com`.

---

## 5. Mobile Visual Audit (`390×844` & `360×800`)

### 5.1 Navbar & Drawer (`390×844` & `360×800`)
- **Confirmed Issues:**
  - Hamburger toggle (`Navbar.tsx:118-124`) is `40×40px` (`<44×44px` minimum recommended tap target).
  - Inside the mobile drawer, the 6 nav links measure `~309×36px` (`<44px` height), LinkedIn/Instagram buttons measure `~150×37px`, and all 6 nav links use an identical `ArrowUpRight` icon even for in-page scroll anchors.

### 5.2 Top Fold (`IntroVideoSection` + `HeroSection`)
- **Confirmed Issues:**
  - `HeroSection` uses `min-h-[90vh]` (`HeroSection.tsx:42`) with `justify-center`, creating `~250–300px` of empty vertical grid space between `IntroVideoSection` and the `CRIVORRA` wordmark on `390×844` and `360×800`. As a result, `"Want to Grow Your Business"` sits near the bottom edge of `390×844` and barely peeks (`~8px`) above the fold on `360×800`.
  - At `360×800`, the typewriter tagline `"YOUR DIGITAL GROWTH PARTNER"` wraps its blinking cursor `|` onto a second line mid-phrase (`HeroSection.tsx:79-84`).

### 5.3 `DigitalGrowthEcosystem` on Mobile (`390×844` & `360×800`)
- **Confirmed Issues (High Severity):**
  1. **Severe edge clipping:** `EcosystemCanvas` spreads the 8 orbiting nodes horizontally beyond the `352–382px` mobile container (`x=-12px` to `x=366px` at `390px`; `x=-22px` to `x=375.8px` at `360px`), slicing service circles in half at left and right screen edges.
  2. **Center hub overlap:** Front-orbiting nodes (`03 Search Engine Optimisation`, `07 GEO I AEO`) directly cover the central `CRIVORRA DIGITALS` hub on mobile.
  3. **Navbar heading clip:** Scrolling to `#services` places `"Explore Our Services"` flush against or partially behind the `~93–105px` fixed mobile header.
  4. **Desktop-centric hint copy:** `"Hover to pause"` / `"Drag to rotate"` (`DigitalGrowthEcosystem.tsx:542`) does not match touch-first mobile interaction.

### 5.4 `FNAQ`, `OurApproachSection`, `FinalCTASection` & `Footer` on Mobile
- **FNAQ:** 6 cards stack cleanly (`350px` wide at `390px`); fixed header crowds the section heading when scrolled directly to `#fnaq`.
- **OurApproachSection:** Renders in a 2-column grid (`grid-cols-2`, `01`–`06`), readable on both `390px` and `360px`, though `scale-105` on the active card tightens margins near screen edges.
- **FinalCTASection & Footer:** CTA stacks cleanly; social buttons (`56×56px`) have strong tap ergonomics, while footer nav links (`~16px` tall) and legal row (`~15px` tall) fall well below mobile tap-target spacing guidelines.

### 5.5 Subpages (`/about/` & `/services/seo/`) on Mobile (`390×844`)
- **`/about/`:** `"Back to Home"` pill wraps onto 2 lines and sits tight against the `"OFFICIAL INFORMATION & BLUEPRINT"` badge on the same flex row (`AboutCrivorraPage.tsx:40-53`). Cards, philosophy block, and bottom dual CTA stack cleanly without horizontal overflow.
- **`/services/seo/`:** Hero, breadcrumb, pillar cards, local SEO audit CTA, FAQ accordion, and bottom CTA (verified in [mobile_390_seo_cta_footer.png](file:///C:/Users/MODERN_14/.gemini/antigravity/brain/e85563bd-a601-400b-9fb5-dd5d992f2705/audit-screenshots/mobile_390_seo_cta_footer.png)) are clean and legible; minor tap-target size misses on `"Back to Home"` (`~37px` tall), `"Local & GBP"` pill (`~41px` tall), and footer links (`15–16px` tall).

---

## 6. Screenshot References & Observations

Per host-verified browser execution records, the following persisted screenshots were captured and inspected directly alongside the user-provided live screenshot (`https://crivorra.com` desktop top fold):

1. **[desktop_1440_seo_technical.png](file:///C:/Users/MODERN_14/.gemini/antigravity/brain/e85563bd-a601-400b-9fb5-dd5d992f2705/audit-screenshots/desktop_1440_seo_technical.png)** (`https://crivorra.com/services/seo/` at `1440×900`):
   - Shows crisp contrast on the dark `01 • TECHNICAL SEO` 3-column deliverable cards (`Crawlability & Indexation Control`, `Canonicalization & URL Hygiene`, `Core Web Vitals & Speed Optimization`), single-row pill navbar, and clean typography hierarchy.
2. **[mobile_390_seo_cta_footer.png](file:///C:/Users/MODERN_14/.gemini/antigravity/brain/e85563bd-a601-400b-9fb5-dd5d992f2705/audit-screenshots/mobile_390_seo_cta_footer.png)** (`https://crivorra.com/services/seo/` at `390×844`):
   - Shows clean mobile vertical stacking on the bottom dark CTA (`Start SEO Project Inquiry`, `Visit Contact Section`, `contact@crivorra.com`) and shared white footer (`CRIVORRA DIGITALS`, `CREATE. EVOLVE. GROW.`, `IDEAS TODAY. IMPACT TOMORROW.`) with zero horizontal overflow.
3. **Live Homepage Top-Fold Capture (`https://crivorra.com`)**:
   - Confirmed the fixed white navbar cleanly anchors the left brand mark, centered 6-link pill, and right `About Crivorra ↗` button, while the full-width intro video frame occupies almost the entire vertical viewport above the fold (already addressed in local `IntroVideoSection.tsx` with `/Crivorra Digital Marketing Banner.png` and `max-w-[900px]`, though the centered Play button still sits over `"MARKETING"` in the banner).

---

## 7. Technical SEO Findings

### 7.1 Indexability, Crawlability & Live HTTP Probe
| Finding | Classification | Status | Evidence & Affected Files / URLs | Why It Matters | Recommended Action |
|---|---|---|---|---|---|
| **Orphan `/services/seo/` page** | **Critical** | Confirmed | Zero `<Link>` or `<a>` references to `/services/seo/` in `Navbar.tsx`, `Footer.tsx`, `HeroSection.tsx`, `DigitalGrowthEcosystem.tsx`, `AboutCrivorraPage.tsx` | Search crawlers and users cannot discover `/services/seo/` via internal navigation; passes zero internal link equity from `/` | Add `/services/seo/` links in `Navbar`, `Footer`, `DigitalGrowthEcosystem` (SEO node/tray), and `/about/` |
| **Route-mismatched JSON-LD in static HTML** | **High** | Confirmed | `vite.config.ts:63-89`, `dist/about/index.html:80-287`, `dist/services/seo/index.html:80-287`, live HTTP `5` JSON-LD blocks on `/about/` and `/services/seo/` | `/about/` and `/services/seo/` serve homepage `FAQPage` and homepage `BreadcrumbList` in initial HTML before JS runs | Inject route-specific JSON-LD per route inside `staticRouteHtmlPlugin` and `SeoHead.tsx`; strip homepage-only schemas from subpages |
| **Soft 404 on unknown URLs** | **High** | Confirmed | `vercel.json:24-26`, `src/App.tsx:159`, live `GET /nonexistent-audit-test-404` -> `HTTP/1.1 200 OK` | Unknown URLs return HTTP 200 instead of 404, wasting crawl budget and risking soft-404 flags in Google Search Console | Render a dedicated `NotFoundPage` with `<meta name="robots" content="noindex">` for `*` and return proper `404` status for invalid routes via `vercel.json` / Edge middleware |
| **Duplicate trailing-slash & non-trailing-slash 200s** | **Medium** | Confirmed | `vercel.json:6-23`; live `/about` and `/about/`, `/services/seo` and `/services/seo/` all return `HTTP 200` without 301/308 redirect | Splits crawl/link signals if external sites link without trailing slashes (relies solely on canonical tag) | Add explicit `308` permanent trailing-slash redirects in `vercel.json` (`"trailingSlash": true` or `redirects` rules) |
| **Unimplemented `SearchAction` schema** | **Medium** | Confirmed | `index.html:128-132` targets `https://crivorra.com/?q={search_term_string}`; no `?q=` search exists | Violates structured data accuracy guidelines (referencing non-functional search target) | Remove `potentialAction` (`SearchAction`) from `WebSite` schema unless site search is built |
| **Hidden/video-only `FAQPage` answers** | **High** | Confirmed | `index.html:204-259` vs `FrequentlyNotAskedQuestions.tsx` (renders `<video>` only, no answer text in DOM) | Google's `FAQPage` structured data policy requires both questions and full answers to be visibly rendered on the page | Either render concise visible text summaries inside each FNAQ accordion alongside the video, or remove `FAQPage` from `/` and place `FAQPage` on `/services/seo/` (where answers are visibly rendered) |
| **Inaccurate `ProfessionalService` service text** | **Low** | Confirmed | `index.html:186-187` claims `"Next.js and React web applications"` | Misrepresents stack (site is Vite + React) if audited/parsed; keep claims aligned with actual offerings | Update description to accurately reflect modern React/TypeScript/web architectures offered |
| **OG/Twitter & manifest image size mismatches** | **Medium** | Confirmed | `index.html:58-59` declares `1200×630` for `/logo.png` (actual `1024×890`); `site.webmanifest` declares `192×192` and `512×512` for `1024×890` non-square PNGs | Social previews crop unexpectedly; PWA icons fail strict manifest validation | Create true `1200×630` OG banner, `192×192` and `512×512` square PNG icons, and update `SeoHead.tsx` to support per-route `ogImage` |
| **Google verification & legacy meta tags** | **Low** | Confirmed | `index.html:25` (`content="google968443b88408792f.html"` filename instead of token), `:16` (`keywords`), `:32` (`revisit-after`) | Invalid meta verification syntax (file verification in `public/` handles it, making meta broken/redundant); `keywords`/`revisit-after` ignored by Google | Remove broken meta verification tag (keep `public/google968443b88408792f.html` or insert actual token) and remove `revisit-after` |
| **`robots.txt` non-standard `Host:` & `sitemap.xml` static `lastmod`** | **Low** | Confirmed | `public/robots.txt:38`, `public/sitemap.xml:5,11,17` | `Host:` directive is ignored by Google; static `lastmod` can become stale as pages expand | Remove `Host:` line from `robots.txt`; keep `sitemap.xml` updated on every new route release |
| **Content availability before JS (CSR shell)** | **Medium** | Confirmed | `dist/index.html`, `dist/about/index.html`, `dist/services/seo/index.html` render `<div id="root"></div>` until JS executes (`src/main.tsx`) | While metadata is injected into static HTML, body copy/H1s depend on client-side JS execution (`1.17 MB` bundle), slowing first render and increasing dependency on Google's rendering queue | Code-split routes/3D canvases to cut render-blocking JS; consider pre-rendering static HTML snapshots (`vite-react-ssg` / Playwright prerender) as page count scales |
| **Live `/api/brevo/status` 404 & unescaped HTML email templates** | **Medium** | Confirmed | Live `GET /api/brevo/status` returns `404` (while local `backend/routes.ts:17` exposes `adminEmail`/`senderEmail` publicly); `backend/brevo.ts:69-117` interpolates user strings unescaped | Unauthenticated email/config disclosure in Node server; potential HTML injection in admin notification emails | Remove or auth-protect `/api/brevo/status` and HTML-escape all user inputs in `backend/brevo.ts` |

*Potential issue requiring external verification:* Live Google Search Console index coverage, Crawl Stats, and actual Core Web Vitals field data (CrUX) could not be accessed in this audit and should be verified directly in Google Search Console and PageSpeed Insights once deployed.

---

## 8. Content & On-Page SEO Findings

| Finding | Classification | Status | Evidence & Affected Files | Why It Matters | Recommended Action |
|---|---|---|---|---|---|
| **Multiple `<h1>` elements on `/`** | **High** | Confirmed | `IntroVideoSection.tsx:272` (`sr-only` H1), `HeroSection.tsx:67` (`sr-only` H1), `CrivorraLoader.tsx:206` (transient H1 across all routes) | Dilutes primary topic signal and violates single-`<h1>` semantic hierarchy; both homepage H1s are `sr-only` rather than visible display headings | Replace `CrivorraLoader` and `IntroVideoSection` `<h1>` with `<div>`/`<h2>`; keep one visible or cleanly structured primary `<h1>` in `HeroSection` |
| **Thin indexable service copy on `/`** | **High** | Confirmed | `DigitalGrowthEcosystem.tsx` hides descriptions behind interactive 3D nodes; `capabilities` array is unused; `FrequentlyNotAskedQuestions.tsx` has zero body text answers | Crawlers and non-interacting visitors see almost no descriptive copy for 7 of 8 services (`SMM`, `Brand`, `GMB`, `Meta Ads`, `Google Ads`, `GEO/AEO`, `Analytics`) | Render an accessible, scannable service overview grid/cards (or linked cards below/alongside the 3D hub) and link each service to dedicated pages |
| **Heading skip on `/about/`** | **Low** | Confirmed | `AboutCrivorraPage.tsx:101` (`<h2>`) -> `:144` (`<h3>` on standalone CTA card) | Minor semantic hierarchy jump (`h2` -> `h3` without parent `h2`) | Change CTA heading at `AboutCrivorraPage.tsx:144` to `<h2>` |
| **Fragile regexes & partial fields in `staticRouteHtmlPlugin`** | **Medium** | Confirmed | `vite.config.ts:17-60` | Does not rewrite `og:type` or route-specific `og:image`; regex breaks if meta attribute order changes | Switch to an HTML parser (`cheerio` or DOM rewrite) in `vite.config.ts` and manage `og:type` + `og:image` + route JSON-LD |
| **Missing image `width`/`height` attributes** | **Medium** | Confirmed | `BrandLogo.tsx:40`, `Footer.tsx:41`, `HeroSection.tsx:69`, `IntroVideoSection.tsx:297` | Prevents browsers from reserving intrinsic space before CSS/images load, risking layout shifts (CLS) | Add explicit intrinsic `width` and `height` attributes (e.g., `width={1024} height={890}` on logo, `width={1672} height={941}` on banner) |
| **Social handle & URL inconsistencies** | **Low** | Confirmed | `index.html:111,114` includes tracking `?stkn=` on Instagram and `@crivorra` on X/Twitter (absent from `Navbar`/`Footer`) | Inconsistent `sameAs` entity signals | Standardize clean canonical social URLs across `index.html`, `Navbar.tsx`, and `Footer.tsx` |

---

## 9. Performance & Accessibility Findings

### 9.1 Performance Findings
| Finding | Classification | Status | Evidence | Recommended Action |
|---|---|---|---|---|
| **Monolithic `1.17 MB` JS bundle (no code-splitting)** | **Critical** | Confirmed | `dist/assets/index-DD3b5Oll.js` (1,173,707 B); `App.tsx:4-15` eagerly imports all routes, modals, `gsap`, `three`, `motion` | Lazy-load `/about/`, `/services/seo/`, `ProjectPlannerModal`, and `Three.js` canvases via `React.lazy()` + `Suspense`; replace `CrivorraLoader` GSAP dependency with lightweight CSS |
| **8 concurrent WebGL contexts on `/`** | **High** | Confirmed | `EcosystemCanvas` + `RotatingCSymbol` + `6× Step3DCanvas` mount simultaneously on `/` | Browsers cap active WebGL contexts (typically 8–16, causing context loss on mobile/low-end devices). Replace 6 `Step3DCanvas` instances with shared canvas, lightweight SVGs, or intersection-observed rendering; add `try/catch` to `RotatingCSymbol.tsx:19` and dispose materials cleanly |
| **`96.3 MB` static MP4 bundling + `1.70 MB` PNG poster** | **High** | Confirmed | 8 MP4s (`101 MB`) in `dist/assets/`; `Crivorra Digital Marketing Banner.png` (`1.70 MB`); unused `public/digitalmarketing.mp4` (`3.77 MB`) | Host `.mp4` service/FNAQ clips on YouTube/CDN or lazy-stream from cloud storage instead of bundling into Vite assets; compress intro banner to WebP (`<120 KB`) and remove unused `digitalmarketing.mp4` & root `Crivorra Digitals.mp4` |
| **YouTube IFrame API eagerly loaded on `/` mount** | **Medium** | Confirmed | `IntroVideoSection.tsx:117` calls `loadYouTubeIframeApi()` inside `useEffect` on mount | Defer loading `https://www.youtube.com/iframe_api` until user clicks Play (true facade pattern) |
| **60fps React state updates from WebGL & `setInterval` churn** | **Medium** | Confirmed | `EcosystemCanvas.tsx:456` calls `setServicePositions` every animation frame; `ApproachPipelineAnimation.tsx:76-84` recreates interval every 3s | Throttle/DOM-ref update node positions instead of 60fps React re-renders; remove `activeStepIndex` from `useEffect` dependency array |
| **Duplicate `BrandLogo` & unused `dist/server.cjs` in deploy dir** | **Low** | Confirmed | `Footer.tsx:41` duplicates `BrandLogo`; `package.json:8` outputs `server.cjs` into `dist/` | Reuse `BrandLogo` in `Footer.tsx` and output server bundle to `build-server/` or `dist-server/` outside `vercel.json` `outputDirectory` |

*Potential issue requiring external verification:* Exact Lighthouse Performance score, real-user LCP/INP/CLS in CrUX, and mobile battery/GPU throttling impact of the 8 WebGL contexts should be benchmarked using PageSpeed Insights / Chrome DevTools Performance trace.

### 9.2 Accessibility Findings
| Finding | Classification | Status | Evidence | Recommended Action |
|---|---|---|---|---|
| **Missing modal `role="dialog"`, `aria-modal`, and focus traps** | **High** | Confirmed | `ProjectPlannerModal.tsx:139-150`, `FrequentlyNotAskedQuestions.tsx:326-355` (missing ARIA dialog roles & close `aria-label`), `DigitalGrowthEcosystem.tsx:552` (lacks focus trap/return) | Add `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, accessible close `aria-label`, and focus trapping/restoration on close |
| **Interactive `<div>` elements without keyboard support** | **High** | Confirmed | `ApproachPipelineAnimation.tsx:150-169` (6 step cards), `ProjectPlannerModal.tsx:262-280` (8 service checkboxes), `Footer.tsx:117,119` (`Privacy Policy`/`Terms` spans) | Convert interactive cards/controls to semantic `<button>` elements (or `<input type="checkbox">` / `<Link>`) |
| **Accordion & Drawer ARIA gaps** | **Medium** | Confirmed | `FrequentlyNotAskedQuestions.tsx:180` lacks `type="button"`, `aria-expanded`, `aria-controls`; `Navbar.tsx:118,131` lacks `aria-expanded`, `aria-controls`, Escape-key handler | Add proper ARIA states (`aria-expanded`, `aria-controls`) and Escape-key close to mobile drawer |
| **Form `<label>` associations & required attribute mismatch** | **Medium** | Confirmed | `ProjectPlannerModal.tsx:308-457` labels lack `htmlFor`/`id`; `Phone / WhatsApp *` (`:420-429`) lacks `required` | Pair every `<label htmlFor="...">` with matching `<input id="...">` and align `required` validation with visual `*` |
| **`prefers-reduced-motion` ignored in key animations** | **Medium** | Confirmed | `HeroSection.tsx:15,96`, `ApproachPipelineAnimation.tsx:76`, `EcosystemCanvas.tsx:20` (prop ignored), `RotatingCSymbol.tsx`, `Step3DCanvas.tsx` | Pause/disable continuous rotation, 3D loops, and auto-typing when `prefers-reduced-motion: reduce` is enabled |
| **Missing `<track kind="captions">` on `<video>` players** | **Low** | Confirmed | `DigitalGrowthEcosystem.tsx:592`, `FrequentlyNotAskedQuestions.tsx:284,361` | Add WebVTT captions/subtitles (`<track>`) or visible text transcripts for accessibility and SEO |
| **Sub-`44px` mobile tap targets & dark-CTA contrast** | **Medium** | Confirmed | Mobile navbar toggle (`40×40px`), drawer links (`36px` tall), footer nav/legal links (`15–16px` tall), `FinalCTASection` `text-slate-400` on `#070B19` | Increase mobile tap target padding (`min-h-[44px]`) and brighten dark-CTA trust text (`text-slate-300`) |

---

## 10. Keyword and Search Intent Architecture

**Methodology & Verification Rule:** All target keywords below are mapped by search intent and commercial role for India + international B2B/D2C buyers. **All search volume, keyword difficulty (KD), and CPC metrics are omitted and marked as `[Requires validation in Google Keyword Planner / Ahrefs / Semrush]`** before finalizing priority and editorial calendars.

| # | Keyword Group | Primary Search Intent | Primary Target Keyword | Supporting Keyword Cluster | Proposed Destination Page | Commercial Intent | Dedicated Page Justified? | Metric Validation Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Digital marketing agency | Commercial / Transactional | `digital marketing agency` / `digital marketing agency in India` | `full service digital marketing agency`, `digital growth agency`, `online marketing agency for businesses` | `/services/digital-marketing/` (supported by `/`) | **High** | **Yes** — distinct broad agency buying intent from single-channel services | Requires validation in GKP / Ahrefs / Semrush |
| 2 | SEO agency & SEO services | Commercial / Transactional | `seo services` / `seo agency in India` | `growth seo agency`, `organic seo services`, `b2b & d2c seo company`, `enterprise seo services` | `/services/seo/` *(Existing)* | **High** | **Yes (Already exists)** — anchor hub for all organic search queries | Requires validation in GKP / Ahrefs / Semrush |
| 3 | Technical SEO | Commercial / Specialist | `technical seo services` / `technical seo audit` | `core web vitals optimization`, `site crawlability audit`, `javascript seo`, `schema markup implementation` | Merge into `/services/seo/` (dedicated section `#technical-seo`) *for now*; split to `/services/technical-seo/` **only** when deep case-study/audit content warrants | **Medium–High** | **No (initially)** — avoids cannibalizing `/services/seo/`; revisit as Phase 3 expansion | Requires validation in GKP / Ahrefs / Semrush |
| 4 | Local SEO & GBP | Commercial / Local-Intent | `local seo services` / `google business profile optimization` | `google my business management`, `google maps ranking service`, `local pack seo agency` | `/services/local-seo/` (or Phase 2 sub-hub linked from `/services/seo/`) | **High** | **Yes (Phase 2)** — CRIVORRA explicitly markets `Google My Business` (`#services` item 04) with strong SMB/India demand | Requires validation in GKP / Ahrefs / Semrush |
| 5 | Google Ads & PPC management | Transactional / Commercial | `google ads agency` / `ppc management services` | `google ads management India`, `performance max agency`, `search ads & youtube ads management`, `roas google ads expert` | `/services/google-ads/` | **Very High** | **Yes** — high-CPA/ROI transactional buyers search specifically for Google Ads / PPC | Requires validation in GKP / Ahrefs / Semrush |
| 6 | Meta Ads & Facebook Ads | Transactional / Commercial | `meta ads agency` / `facebook and instagram ads agency` | `meta ads management`, `d2c performance marketing agency`, `instagram ad agency`, `paid social roas agency` | `/services/meta-ads/` | **Very High** | **Yes** — distinct buyer intent from Google Search PPC and organic social media | Requires validation in GKP / Ahrefs / Semrush |
| 7 | Social media marketing | Commercial | `social media marketing agency` / `social media management services` | `instagram growth & reels management`, `linkedin brand management`, `social media content strategy`, `brand management agency` | `/services/social-media-marketing/` (can incorporate Brand Management positioning) | **High** | **Yes** — separates organic content/community buyers from paid Meta Ads buyers | Requires validation in GKP / Ahrefs / Semrush |
| 8 | Website development & web design | Commercial / Transactional | `web development agency` / `custom website design and development` | `react web development agency`, `high converting landing page design`, `business website development India`, `performance web engineering` | `/services/web-development/` | **High** | **Yes** — explicitly listed in CRIVORRA positioning & `index.html` schema, currently has no page | Requires validation in GKP / Ahrefs / Semrush |
| 9 | AI automation & AI marketing | Commercial / Emerging Tech | `ai automation agency` / `ai marketing solutions` | `ai workflow automation for business`, `ai agent development`, `crm & lead follow-up automation`, `ai integration services` | `/services/ai-automation/` | **High** | **Yes** — major brand differentiator (`Digital Growth • AI • Technology`) with zero dedicated copy today | Requires validation in GKP / Ahrefs / Semrush |
| 10 | GEO & AEO | Informational + Early Commercial | `generative engine optimization agency` / `answer engine optimization services` | `geo seo services`, `ai search visibility optimization`, `chatgpt & perplexity brand citations`, `aeo agency` | `/services/geo-aeo/` | **Medium–High** | **Yes** — flagship CRIVORRA capability (`#services` item 07 & FNAQ 05) with strong thought-leadership upside | Requires validation in GKP / Ahrefs / Semrush |
| 11 | Digital strategy & growth consulting | Commercial / Executive | `digital growth consulting` / `digital marketing strategy agency` | `growth marketing partner`, `conversion rate & analytics consulting`, `ga4 attribution & growth strategy` | `/` (Homepage) + `/about/` (and `/services/digital-marketing/`) | **Medium–High** | **No separate `/strategy/` page needed** — target on `/` and `/about/` to avoid diluting homepage positioning | Requires validation in GKP / Ahrefs / Semrush |
| 12 | Agency commercial & transactional queries | High-Intent Transactional | `hire digital marketing agency` / `digital marketing agency proposal` | `book digital marketing consultation`, `crivorra digitals contact`, `digital marketing pricing India` | `/contact/` (supported by `ProjectPlannerModal` & `/services/` hub) | **Very High** | **Yes** (`/contact/` dedicated landing page in addition to modal) | Requires validation in GKP / Ahrefs / Semrush |

---

## 11. Recommended Website Information Architecture

### Evaluation of Proposed Structure (Separate vs. Combined vs. Deferred)

| Proposed URL | Recommendation | Rationale (Search Intent & Cannibalization Prevention) | Priority |
|---|---|---|---|
| `/` | **Keep & Strengthen** | Brand hub targeting broad `digital growth agency` / `digital marketing & AI partner` queries; must expose scannable service links and single visible `<h1>` | **Critical** |
| `/about/` | **Keep & Optimize** | Brand trust, mission, and leadership positioning; add links to `/services/` and `/contact/`, fix heading jump and unbacked metrics | **High** |
| `/services/` | **Build (Priority 1 Hub)** | Essential parent hub for the breadcrumb (`Home / Services / SEO Services` already implies it!), central directory for all 8+ services, and target for `digital marketing & growth services` navigation | **Critical** |
| `/services/seo/` | **Keep & Link Internally** | Already well-built; immediately integrate into Navbar, Footer, `/services/`, and `/` | **Critical** |
| `/contact/` | **Build (Priority 1)** | Captures transactional `contact crivorra` / `book consultation` / `request proposal` queries directly via URL (instead of modal-only `/#contact` fragment), embeds the planner inline alongside verified email/WhatsApp/discovery call options | **Critical** |
| `/services/digital-marketing/` | **Build (Priority 2)** | Captures commercial `digital marketing agency` queries distinct from `/services/` directory overview and single-channel pages | **High** |
| `/services/google-ads/` | **Build (Priority 2)** | Captures high-intent `google ads` / `ppc management` buyers | **High** |
| `/services/meta-ads/` | **Build (Priority 2)** | Captures high-intent `meta ads` / `instagram & facebook ads` buyers | **High** |
| `/services/web-development/` | **Build (Priority 2)** | Captures `website development` / `conversion landing pages` buyers (part of core tagline) | **High** |
| `/services/ai-automation/` | **Build (Priority 2)** | Captures `ai automation` / `ai workflows` buyers (part of core tagline) | **High** |
| `/services/geo-aeo/` | **Build (Priority 3)** | Captures emerging `GEO` / `AEO` / `AI search visibility` queries; cross-links tightly with `/services/seo/` | **Medium** |
| `/services/social-media-marketing/` | **Build (Priority 3)** | Combines `Social Media Management` + `Brand Management` positioning cleanly without splitting into two thin pages | **Medium** |
| `/services/local-seo/` | **Evaluate / Phase 3** | Keep inside `/services/seo/#local-seo` initially; promote to `/services/local-seo/` once you have unique local GBP deliverables, city/region focus, and real local examples so it doesn't cannibalize `/services/seo/` | **Opportunity** |
| `/services/technical-seo/` | **Merge into `/services/seo/`** | `/services/seo/` already has a full `Technical SEO` section (`#technical-seo`). Spinning out `/services/technical-seo/` prematurely creates keyword cannibalization. Split only if backed by deep technical audit deliverables & real case studies | **Low / Defer** |
| `/approach/` | **Keep as Section on `/` & `/about/`** | `"Our approach"` has weak standalone search demand; better retained as a proof section on `/` and `/about/` than a thin standalone page | **Low / Do not split** |
| `/faq/` | **Defer / Keep Integrated** | Service-specific FAQs convert and rank better directly on `/services/seo/`, `/services/google-ads/`, etc. Only create `/faq/` if building an exhaustive cross-agency knowledge hub | **Low / Defer** |
| `/portfolio/` or `/case-studies/` | **Build ONLY with Real Evidence** | High conversion & E-E-A-T impact, **but never publish placeholder or fabricated case studies**. Launch once 2–4 real, verified client results with permission are ready | **Opportunity (Evidence-Gated)** |

---

## 12. Page-by-Page Content Structure

*(Note: Recommended pages incorporate Google Analytics / Attribution either inside `/services/digital-marketing/` and paid ads pages rather than creating a thin standalone analytics page unless demand is validated.)*

### 1. `/` — Homepage (Existing — Optimize)
- **Search Intent:** Branded + Broad Commercial (`digital growth agency`, `AI & digital marketing partner`)
- **Primary Keyword:** `digital growth agency`
- **Supporting Cluster:** `digital marketing AI and web development agency`, `performance marketing and seo partner`
- **Suggested SEO Title:** `CRIVORRA | Digital Growth Agency, SEO, Ads & AI Systems`
- **Suggested Meta Description:** `CRIVORRA builds integrated digital growth systems combining SEO, GEO/AEO, Google & Meta Ads, web development, and AI automation for measurable business growth.`
- **H1:** `Digital Growth Systems That Turn Attention Into Measurable Revenue` *(single visible H1)*
- **Recommended H2s:**
  - `Watch How CRIVORRA Architects Growth` (Intro video)
  - `Explore Our Core Growth Services` (3D hub + scannable linked cards to `/services/*`)
  - `Frequently Asked Growth Questions` (FNAQ with visible concise text answers + videos)
  - `Our Six-Stage Execution Approach`
  - `Ready to Scale Your Business?`
- **Internal Links:** `/services/`, `/services/seo/`, `/services/digital-marketing/`, `/services/google-ads/`, `/services/meta-ads/`, `/services/ai-automation/`, `/about/`, `/contact/`
- **Primary CTA:** `Book Free Growth Strategy Call` / `Start a Project`
- **Schema Opportunities:** `Organization`, `WebSite` (without fake `SearchAction`), `ProfessionalService` (with accurate stack details)

### 2. `/services/` — Services Hub (Priority 1 — New)
- **Search Intent:** Commercial Exploration
- **Primary Keyword:** `digital marketing and growth services`
- **Supporting Cluster:** `full service digital growth capabilities`, `seo ads web and ai services`
- **Suggested SEO Title:** `Digital Growth Services | SEO, Ads, Web & AI – CRIVORRA`
- **Suggested Meta Description:** `Explore CRIVORRA’s integrated services: SEO, GEO/AEO, Google & Meta Ads, Social Media, Web Development, Analytics, and AI Automation.`
- **H1:** `Integrated Digital Growth Services Built to Compound`
- **Recommended H2s:** `How Our Growth Ecosystem Connects`, `Organic Search & AI Visibility`, `Paid Acquisition & Attribution`, `Brand, Web & AI Infrastructure`, `Choose Your Starting Point`
- **Internal Links:** Parent target from Navbar/Footer & breadcrumbs of every `/services/*` page; links out to all child service pages + `/contact/`
- **Primary CTA:** `Plan Your Growth Scope`
- **Schema:** `CollectionPage` / `ItemList` + `BreadcrumbList` (`Home -> Services`)

### 3. `/services/seo/` — SEO Services (Existing — Keep & Link)
- **Search Intent:** Commercial / Transactional
- **Primary Keyword:** `seo services`
- **Supporting Cluster:** `technical seo`, `on-page seo`, `local seo`, `link building agency`, `seo agency India`
- **Suggested SEO Title:** `SEO Services | Technical, Local & Growth SEO Agency – CRIVORRA` *(existing, strong)*
- **Suggested Meta Description:** `Grow your organic visibility with CRIVORRA's SEO services, including technical SEO, on-page optimization, local SEO, and strategic link building.`
- **H1:** `Technical, Local & Growth SEO Services Built to Convert` *(existing)*
- **Recommended H2s:** Existing 4 pillars + process + FAQ are strong; add cross-links to `/services/geo-aeo/` and `/services/web-development/`
- **Internal Links:** `/services/`, `/services/geo-aeo/`, `/services/web-development/`, `/contact/`
- **Primary CTA:** `Request an SEO Growth Plan`
- **Schema:** Route-specific `Service`, `BreadcrumbList` (`Home -> Services -> SEO Services`), and `FAQPage` (using `SEO_FAQS` already rendered visibly on this page!)

### 4. `/contact/` — Contact & Project Discovery (Priority 1 — New)
- **Search Intent:** Transactional / Branded Navigation
- **Primary Keyword:** `contact crivorra digital marketing agency`
- **Supporting Cluster:** `request digital marketing proposal`, `book free digital marketing consultation`, `hire growth agency`
- **Suggested SEO Title:** `Contact CRIVORRA | Start a Project or Book a Growth Audit`
- **Suggested Meta Description:** `Connect with CRIVORRA to discuss SEO, Google & Meta Ads, web development, or AI automation. Submit your brief or email contact@crivorra.com.`
- **H1:** `Start Your Digital Growth Project`
- **Recommended H2s:** `Tell Us About Your Goals` (embedded planner form), `Direct Contact Channels` (`contact@crivorra.com`, verified phone/WhatsApp if approved), `What Happens After You Reach Out`
- **Internal Links:** `/services/`, `/services/seo/`, `/about/`
- **Primary CTA:** `Submit Project Brief`
- **Schema:** `ContactPage` + `BreadcrumbList`

### 5. `/services/digital-marketing/` — Full-Funnel Digital Marketing (Priority 2 — New)
- **Search Intent:** Commercial / Transactional
- **Primary Keyword:** `digital marketing agency`
- **Supporting Cluster:** `full funnel digital marketing services`, `b2b & d2c digital marketing India`, `performance and organic marketing agency`
- **Suggested SEO Title:** `Digital Marketing Agency | Full-Funnel Growth – CRIVORRA`
- **Suggested Meta Description:** `Partner with CRIVORRA for full-funnel digital marketing combining SEO, paid ads, social media, analytics, and conversion optimization.`
- **H1:** `Full-Funnel Digital Marketing Built for Measurable ROI`
- **Recommended H2s:** `Why Disconnected Channels Drain Ad Spend`, `Our Connected Marketing Architecture`, `Channels & Attribution Stack (GA4 / GTM)`, `Who This Is Built For`, `Digital Marketing FAQs`
- **Internal Links:** `/services/seo/`, `/services/google-ads/`, `/services/meta-ads/`, `/services/social-media-marketing/`, `/contact/`
- **Primary CTA:** `Request a Custom Marketing Roadmap`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 6. `/services/google-ads/` — Google Ads & PPC Management (Priority 2 — New)
- **Search Intent:** Transactional / Commercial
- **Primary Keyword:** `google ads management agency`
- **Supporting Cluster:** `ppc management services`, `google search ads`, `performance max agency`, `youtube & shopping ads`
- **Suggested SEO Title:** `Google Ads & PPC Management Services | Search & PMax – CRIVORRA`
- **Suggested Meta Description:** `Capture high-intent buyers with CRIVORRA’s Google Ads management across Search, Performance Max, Shopping, and YouTube with GA4 conversion tracking.`
- **H1:** `Google Ads Management Engineered for High-Intent Conversions`
- **Recommended H2s:** `Campaign Types We Manage (Search, PMax, Shopping, YouTube)`, `Conversion Tracking & Attribution Hygiene`, `Landing Page Alignment`, `Our Google Ads Optimization Workflow`, `Google Ads FAQs`
- **Internal Links:** `/services/meta-ads/`, `/services/web-development/`, `/services/seo/`, `/contact/`
- **Primary CTA:** `Request a Google Ads Audit`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 7. `/services/meta-ads/` — Meta Ads (Facebook & Instagram) (Priority 2 — New)
- **Search Intent:** Transactional / Commercial
- **Primary Keyword:** `meta ads agency`
- **Supporting Cluster:** `facebook and instagram ads management`, `d2c paid social agency`, `meta retargeting and creative testing`
- **Suggested SEO Title:** `Meta Ads Agency | Facebook & Instagram Ad Management – CRIVORRA`
- **Suggested Meta Description:** `Scale customer acquisition on Instagram and Facebook with CRIVORRA’s creative testing, audience architecture, retargeting, and CAPI tracking.`
- **H1:** `Meta Ads Management for Scalable Facebook & Instagram Growth`
- **Recommended H2s:** `Creative Testing & Direct-Response Messaging`, `Full-Funnel Retargeting & Lookalike Scaling`, `Meta Pixel & Conversions API (CAPI) Setup`, `Creative & Media Workflow`, `Meta Ads FAQs`
- **Internal Links:** `/services/google-ads/`, `/services/social-media-marketing/`, `/services/digital-marketing/`, `/contact/`
- **Primary CTA:** `Launch Your Meta Ads Audit`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 8. `/services/web-development/` — Web Development & Landing Systems (Priority 2 — New)
- **Search Intent:** Commercial / Transactional
- **Primary Keyword:** `website development agency`
- **Supporting Cluster:** `custom react web development`, `conversion-focused web design`, `seo-ready website architecture`, `landing page development`
- **Suggested SEO Title:** `Web Development Services | Fast, SEO-Ready Websites – CRIVORRA`
- **Suggested Meta Description:** `CRIVORRA builds fast, responsive, SEO-ready websites and high-converting landing pages engineered for search performance and lead generation.`
- **H1:** `High-Converting, SEO-Ready Web Development`
- **Recommended H2s:** `Built for Speed, Core Web Vitals & Search`, `Conversion-Focused UI/UX Architecture`, `Analytics, Forms & CRM Integrations`, `Development Process`, `Web Development FAQs`
- **Internal Links:** `/services/seo/`, `/services/ai-automation/`, `/services/google-ads/`, `/contact/`
- **Primary CTA:** `Scope Your Website Project`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 9. `/services/ai-automation/` — AI Solutions & Automation (Priority 2 — New)
- **Search Intent:** Commercial / Innovation
- **Primary Keyword:** `ai automation agency`
- **Supporting Cluster:** `ai workflow automation services`, `ai lead qualification agents`, `crm & marketing automation`, `custom ai integrations`
- **Suggested SEO Title:** `AI Automation Services | Business Workflows & Agents – CRIVORRA`
- **Suggested Meta Description:** `Automate lead capture, customer workflows, and marketing operations with practical AI automation systems built by CRIVORRA.`
- **H1:** `Practical AI Automation for Lead & Revenue Operations`
- **Recommended H2s:** `Where AI Automation Delivers Real Business Leverage`, `Lead Capture, Enrichment & Instant Follow-Up`, `Custom Integrations & Workflow Pipelines`, `Implementation & Governance`, `AI Automation FAQs`
- **Internal Links:** `/services/web-development/`, `/services/digital-marketing/`, `/services/geo-aeo/`, `/contact/`
- **Primary CTA:** `Explore AI Automation for Your Team`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 10. `/services/geo-aeo/` — GEO & AEO Services (Priority 3 — New)
- **Search Intent:** Informational + Emerging Commercial
- **Primary Keyword:** `generative engine optimization services`
- **Supporting Cluster:** `answer engine optimization agency`, `geo aeo optimization`, `ai search citations chatgpt perplexity gemini`, `entity seo and structured data`
- **Suggested SEO Title:** `GEO & AEO Services | Generative & Answer Engine SEO – CRIVORRA`
- **Suggested Meta Description:** `Improve brand visibility across ChatGPT, Perplexity, and Google AI Overviews with CRIVORRA’s Generative & Answer Engine Optimization (GEO/AEO).`
- **H1:** `Generative & Answer Engine Optimization (GEO / AEO)`
- **Recommended H2s:** `How AI Search Engines Select & Cite Brands`, `Entity Architecture & Structured Data`, `Authoritative Content & Citation Signals`, `How GEO Complements Traditional SEO`, `GEO & AEO FAQs`
- **Internal Links:** `/services/seo/`, `/services/ai-automation/`, `/services/`, `/contact/`
- **Primary CTA:** `Audit Your AI Search Visibility`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 11. `/services/social-media-marketing/` — Social Media & Brand Management (Priority 3 — New)
- **Search Intent:** Commercial
- **Primary Keyword:** `social media marketing services`
- **Supporting Cluster:** `social media management agency`, `brand management & visual guidelines`, `instagram reels & linkedin content marketing`
- **Suggested SEO Title:** `Social Media & Brand Management Services – CRIVORRA`
- **Suggested Meta Description:** `Build lasting brand trust and audience engagement with CRIVORRA’s social media strategy, short-form content, and brand positioning.`
- **H1:** `Social Media & Brand Management That Builds Trust`
- **Recommended H2s:** `Brand Positioning & Visual Identity Systems`, `Content Strategy, Reels & Short-Form Storytelling`, `LinkedIn & Instagram Channel Management`, `Connecting Organic Social to Paid Funnels`, `Social Media FAQs`
- **Internal Links:** `/services/meta-ads/`, `/services/digital-marketing/`, `/about/`, `/contact/`
- **Primary CTA:** `Plan Your Social & Brand Strategy`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 12. `/services/local-seo/` — Local SEO & Google Business Profile (Phase 3 / Conditional — New)
- **Search Intent:** Local Commercial
- **Primary Keyword:** `local seo and google business profile services`
- **Supporting Cluster:** `google my business optimization`, `google maps 3-pack ranking`, `local citation management`
- **Suggested SEO Title:** `Local SEO & Google Business Profile Services – CRIVORRA`
- **Suggested Meta Description:** `Capture local calls, map rankings, and regional buyers with CRIVORRA’s Google Business Profile optimization and local SEO services.`
- **H1:** `Local SEO & Google Business Profile Optimization`
- **Recommended H2s:** `Google Business Profile Audit & Optimization`, `Local Map Pack Signals & Citations`, `Review Velocity & Reputation Hygiene`, `Localized Service Pages`, `Local SEO FAQs`
- **Internal Links:** `/services/seo/`, `/services/`, `/contact/`
- **Primary CTA:** `Request a Local SEO Audit`
- **Schema:** `Service`, `BreadcrumbList`, `FAQPage`

### 13. `/about/` — About CRIVORRA (Existing — Optimize)
- **Search Intent:** Branded Trust / Agency Evaluation
- **Primary Keyword:** `about crivorra`
- **Suggested SEO Title:** `About CRIVORRA | Digital Growth, Marketing & AI Agency`
- **H1:** `Your Integrated Digital Growth Partner`
- **Recommended H2s:** Keep story + philosophy, replace unsubstantiated stats with verifiable scope/process facts, fix CTA `<h3>` -> `<h2>`, link to `/services/`, `/services/seo/`, and `/contact/`.
- **Schema:** `AboutPage` + `BreadcrumbList` (`Home -> About`).

### 14. `/portfolio/` or `/case-studies/` — Case Studies (Evidence-Gated Opportunity)
- **Gate:** Do **not** launch until real, approved client engagements and verifiable before/after metrics exist.
- **When Ready:** `Case Studies | Verified Digital Growth Outcomes – CRIVORRA`, structured with Problem -> Architecture -> Execution -> Verified Outcome (no invented ROAS/percentage numbers).

---

## 13. Internal Linking Strategy

1. **Global Header (`Navbar.tsx`):**
   - Link `Services` to `/services/` (with a clean desktop dropdown or quick-links menu highlighting top pillars: Digital Marketing, SEO, Google Ads, Meta Ads, Web Development, AI Automation, GEO/AEO).
   - Link `Contact` to `/contact/` (or provide `/contact/` alongside quick modal open).
   - Replace/supplement the duplicate `About Crivorra ↗` top-right CTA on desktop with a clear conversion CTA (`Start a Project`), especially on subpages like `/about/` and `/services/seo/`.
2. **Global Footer (`Footer.tsx`):**
   - Organize into structured columns: **Core Services** (`/services/`, `/services/seo/`, `/services/digital-marketing/`, `/services/google-ads/`, `/services/meta-ads/`), **Tech & Brand** (`/services/web-development/`, `/services/ai-automation/`, `/services/geo-aeo/`, `/services/social-media-marketing/`), and **Company** (`/`, `/about/`, `/contact/`).
   - Create real `/privacy-policy/` and `/terms-of-service/` routes (with `noindex` or clean legal pages) instead of fake `<span>` buttons.
3. **Contextual Cross-Linking (Hub-and-Spoke):**
   - `/` links into `/services/` and top child pages via scannable service cards below/alongside the 3D hub.
   - Every `/services/*` page carries a clickable `Home / Services / [Service]` breadcrumb pointing to `/services/` (not `/#services`).
   - Contextual lateral links between closely paired services:
     - `/services/seo/` ↔ `/services/geo-aeo/` ↔ `/services/web-development/`
     - `/services/google-ads/` ↔ `/services/meta-ads/` ↔ `/services/digital-marketing/`
     - `/services/social-media-marketing/` ↔ `/services/meta-ads/`

---

## 14. Conversion & User Experience Improvements

1. **Fix Email & Contact Consistency (High Priority):**
   - Standardize visible contact email everywhere to `contact@crivorra.com` (currently `FinalCTASection.tsx:53` shows `crivorra@gmail.com` while linking `mailto:contact@crivorra.com`, `backend/routes.ts:21` falls back to a personal Gmail `ADMIN_EMAIL`, and `SEOServicesPage.tsx:852` shows `contact@crivorra.com`).
2. **Fix Form Validation & Accessibility (`ProjectPlannerModal.tsx`):**
   - Add `required` (or remove `*` if optional) on `Phone / WhatsApp *` (`ProjectPlannerModal.tsx:420-429`) so UI expectations match HTML validation.
   - Allow skipping/editing services clearly, add `htmlFor`/`id` label bindings, keyboard-selectable `<button>` service tiles, and a direct `"Book a Call / Contact Directly"` fallback if the API fails.
   - Add a dedicated `/contact/` page embedding the planner directly (modals cannot be linked directly from ads, emails, or organic search results).
3. **Sharpen CTA Copy & Visibility:**
   - Fix `"CLICK HERE FOR FREE CONSULTANT"` -> `"Book Your Free Strategy Consultation"` (`FinalCTASection.tsx:44`).
   - Add a persistent desktop `"Start a Project"` CTA button in `Navbar.tsx` (matching the mobile drawer).
   - Remove the `~250–300px` empty vertical void above the hero logo on mobile (`HeroSection.tsx:42` `min-h-[90vh]`) so the primary hero CTA sits comfortably above the fold on `390×844` and `360×800`.
   - Adjust the Play button placement or thumbnail composition on `IntroVideoSection.tsx` so the Play button does not cover `"MARKETING"` in `/Crivorra Digital Marketing Banner.png`.
4. **Add Direct, Low-Friction Conversion Channels (If Business-Approved):**
   - Add a verified business WhatsApp / click-to-call / scheduling link (e.g., Calendly/Cal.com discovery call) on `/contact/` and `FinalCTASection` — high-converting for Indian and international SMB leads who prefer instant chat over a 3-step form.
5. **Audit & Substantiate Trust Signals (Do Not Fabricate):**
   - `AboutCrivorraPage.tsx:28-33` displays `4.8x Average Client ROAS` and `99.2% Retention & Growth Rate` without source context. Either replace with verifiable operational commitments/process transparency or back with real, approved client evidence once available.
   - Brighten trust badges in `FinalCTASection.tsx:58` from `text-slate-400` to `text-slate-200/300` for legible contrast.
6. **Eliminate Landing Friction (`CrivorraLoader.tsx`):**
   - A 4-second blocking preloader on `/about/` and `/services/seo/` drives immediate bounce from search/ad clicks; remove it from subpages and keep `/` immediate.

---

## 15. Prioritized Implementation Roadmap

### Phase A — Immediate Fixes (Critical & High Impact, Zero New Pages Required)
1. **[Critical]** Link `/services/seo/` in `Navbar.tsx`, `Footer.tsx`, `DigitalGrowthEcosystem.tsx`, and `AboutCrivorraPage.tsx` so it is no longer an orphan page.
2. **[High]** Fix `staticRouteHtmlPlugin` (`vite.config.ts`) and `SeoHead.tsx` to strip homepage `FAQPage`/`BreadcrumbList` JSON-LD from `/about/` and `/services/seo/`, and emit accurate route-specific schemas (`Service`, `BreadcrumbList`, `FAQPage` on `/services/seo/`).
3. **[High]** Fix `index.html` schemas: remove broken `SearchAction`, align `FAQPage` with visible DOM answers (or remove from `/` until visible text answers exist), and fix `logo.png` / `site.webmanifest` image dimensions.
4. **[High]** Fix homepage `<h1>` duplication (`IntroVideoSection.tsx` & `CrivorraLoader.tsx` -> non-H1 tags; single clear `<h1>` in `HeroSection.tsx`).
5. **[High]** Fix live routing hygiene (`vercel.json` + `App.tsx`): enforce trailing-slash canonical redirects (`308`), replace `*` soft-200 redirect with a proper `noindex` 404 page, and verify `/api/brevo/status` (remove/auth-gate + escape HTML inputs in `backend/brevo.ts`).
6. **[High]** Fix conversion & visual bugs: standardize `contact@crivorra.com` in `FinalCTASection.tsx`, fix `"FREE CONSULTANT"` typo, align `Phone / WhatsApp *` `required` attribute, add `scroll-margin-top` for `#services`/`#fnaq`/`#approach`, remove blocking `CrivorraLoader` from subpages, fix mobile `HeroSection` top spacing, and fix mobile `DigitalGrowthEcosystem` node clipping/hub overlap.

### Phase B — Performance, Accessibility & Core Architecture (High Impact)
7. **[Critical/High]** Code-split routes, `ProjectPlannerModal`, and Three.js canvases with `React.lazy()`; reduce 8 concurrent WebGL contexts (replace `6× Step3DCanvas`); stop bundling `96 MB+` `.mp4` files inside Vite assets; compress intro banner to WebP (`<120 KB`) and defer YouTube IFrame API until Play click; remove dead files (`HeroCrivorraCanvas.tsx`, `OurApproachCanvas3D.tsx`, `digitalmarketing.mp4`, `Crivorra Digitals.mp4`, unused `npm` packages `@google/genai` & `autoprefixer`).
8. **[High]** Remediate accessibility gaps: modal `role="dialog"` + focus trap, semantic `<button>` elements in `ApproachPipelineAnimation` & `ProjectPlannerModal`, `<label htmlFor>`, accordion/drawer `aria-expanded`, `prefers-reduced-motion` support across animations/3D, and `44px+` mobile tap targets.
9. **[Critical]** Build `/services/` (hub page) and `/contact/` (dedicated conversion page) and update `sitemap.xml`.

### Phase C — High-Value Commercial Service Expansion (Medium–High Impact)
10. **[High]** Launch Priority 2 revenue pages: `/services/digital-marketing/`, `/services/google-ads/`, `/services/meta-ads/`, `/services/web-development/`, `/services/ai-automation/`.
11. **[Medium]** Launch Priority 3 pages: `/services/geo-aeo/` and `/services/social-media-marketing/` (combining Brand Management).

### Phase D — Evidence-Gated Growth & Validation (Opportunities)
12. **[Opportunity]** Validate keyword volumes/difficulty across India & target international markets in Google Keyword Planner / Ahrefs / Semrush; evaluate splitting `/services/local-seo/` once market data & local proof justify it.
13. **[Opportunity]** Build `/case-studies/` (or `/portfolio/`) only once real, client-approved project outcomes are ready; establish a technical/AI/SEO blog/insights hub (`Article` schema) to capture informational top-of-funnel traffic.
