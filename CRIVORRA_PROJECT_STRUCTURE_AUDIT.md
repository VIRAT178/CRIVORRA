# CRIVORRA Project Structure & Technical Discovery Audit

**Audit date:** 2026-11-19  
**Repository:** `VIRAT178/CRIVORRA`  
**Scope:** Read-only inspection of the checked-out project, plus a live-site spot-check at `https://crivorra.com/`. No source, configuration, deployment, or environment files were changed. The `.env` file was not opened or read.

## Executive summary

This repository is a **Vite + React + TypeScript single-page application**, not a Next.js project. The browser app is mounted by `createRoot` in `src/main.tsx`; Vite serves/builds the front end, while an Express application exposes the inquiry API locally and via a Vercel catch-all function. Vercel deployment settings target Vite and `dist`.

The site has a homepage and an About view selected through the URL hash (`/#/about-crivorra`), rather than separately addressable content routes. SEO tags and JSON-LD are static in the one root `index.html`; consequently they are shared across the SPA views. `public/robots.txt` and `public/sitemap.xml` exist, but the sitemap lists only the homepage.

The main performance consideration visible from the repository is the media payload: source-root MP4s total about **167.92 MiB**, with the introduction video alone about **68 MiB**. The available `dist` build contains a JavaScript bundle of about **1.04 MiB** and CSS of about **0.08 MiB** (uncompressed file sizes; transfer compression was not measured).

## 1. Complete folder and file tree

The tree below includes all project files found outside the excluded dependency/generated folders. Excluded directories: `node_modules`, `.next`, `.git`, `dist`, `build`, `coverage`, `.turbo`, `.vercel`, and `out`. `dist` was excluded from the tree as requested, but its available bundle file sizes were inspected separately.

The `.env` entry records only that the file exists; its contents were not inspected. `CRIVORRA_STORAGE_AUDIT.md` was already untracked when the audit began and was left untouched.

```text
.
|-- .env
|-- .gitignore
|-- .vercelignore
|-- api
|   `-- [...path].ts
|-- backend
|   |-- brevo.ts
|   |-- routes.ts
|   `-- types.ts
|-- bun.lock
|-- Crivorra Digitals.mp4
|-- Crivorra Digitals.png
|-- CRIVORRA_PROJECT_STRUCTURE_AUDIT.md
|-- CRIVORRA_STORAGE_AUDIT.md
|-- digitalmarketing.mp4
|-- GOOGLE ADS RUN.mp4
|-- index.html
|-- META AD RUN.mp4
|-- metadata.json
|-- package.json
|-- public
|   |-- Crivorra Digitals original.png
|   |-- Crivorra Digitals.png
|   |-- crivorra-digitals.png
|   |-- crivorra-digitals-transparent.png
|   |-- crivorra-wordmark.png
|   |-- crivorra-wordmark@2x.png
|   |-- digitalmarketing.mp4
|   |-- favicon.png
|   |-- google968443b88408792f.html
|   |-- logo.png
|   |-- robots.txt
|   |-- site.webmanifest
|   `-- sitemap.xml
|-- Q1.mp4
|-- Q2.mp4
|-- Q3.mp4
|-- Q4.mp4
|-- Q5.mp4
|-- Q6.mp4
|-- README.md
|-- server.ts
|-- src
|   |-- App.tsx
|   |-- assets.d.ts
|   |-- components
|   |   |-- 3d
|   |   |   |-- EcosystemCanvas.tsx
|   |   |   |-- HeroCrivorraCanvas.tsx
|   |   |   |-- OurApproachCanvas3D.tsx
|   |   |   |-- RotatingCSymbol.tsx
|   |   |   `-- Step3DCanvas.tsx
|   |   |-- common
|   |   |   `-- BrandLogo.tsx
|   |   |-- CrivorraLoader.tsx
|   |   |-- layout
|   |   |   |-- Footer.tsx
|   |   |   `-- Navbar.tsx
|   |   |-- modals
|   |   |   `-- ProjectPlannerModal.tsx
|   |   |-- pages
|   |   |   `-- AboutCrivorraPage.tsx
|   |   `-- sections
|   |       |-- ApproachPipelineAnimation.tsx
|   |       |-- DigitalGrowthEcosystem.tsx
|   |       |-- FinalCTASection.tsx
|   |       |-- FrequentlyNotAskedQuestions.tsx
|   |       |-- HeroSection.tsx
|   |       |-- IntroVideoSection.tsx
|   |       `-- OurApproachSection.tsx
|   |-- index.css
|   |-- main.tsx
|   `-- types.ts
|-- thumbnail.webp
|-- tsconfig.json
|-- vercel.json
`-- vite.config.ts
```

No separate `app`, `pages`, `hooks`, `utils`, `lib`, `data`, or local-font directories were found. Service and FAQ data are defined inline in their section components. No test files or test script were found in the enumerated project tree/package scripts.

## 2. Technology stack

| Area | Finding | Evidence |
|---|---|---|
| Framework | Vite SPA; **Next.js is not present** in dependencies or configuration | `package.json`, `vite.config.ts`, `vercel.json` |
| UI/runtime | React; lockfile resolves React and React DOM to `19.3.0` | `package.json`, `bun.lock` |
| Language | TypeScript (`.ts` / `.tsx`); JSX transform is `react-jsx` | `src/`, `tsconfig.json` |
| Router | No React Router dependency found. `src/App.tsx` switches between `home` and `about-crivorra` using `window.location.hash` and `hashchange` | `src/App.tsx` |
| Styling | Tailwind CSS v4 through `@tailwindcss/vite`; global CSS is `src/index.css` | `package.json`, `vite.config.ts`, `src/index.css` |
| Component/icon packages | `lucide-react`; no dedicated component system such as MUI, Chakra, or shadcn/ui was found | `package.json`, component imports |
| Animation/visuals | `motion` (`motion/react`), GSAP, Three.js, Lenis, CSS animation classes, and `canvas-confetti` | `package.json`, `src/App.tsx`, `src/components/` |
| Image handling | Standard HTML `<img>` elements; the hero wordmark uses `srcSet`. No Next Image or image optimization pipeline was found | `src/components/sections/HeroSection.tsx`, `src/components/common/BrandLogo.tsx`, `src/components/layout/Footer.tsx` |
| Video handling | Native `<video>` elements for local MP4 files; an FAQ code path can render an iframe for non-direct video URLs | `src/components/sections/IntroVideoSection.tsx`, `src/components/sections/DigitalGrowthEcosystem.tsx`, `src/components/sections/FrequentlyNotAskedQuestions.tsx` |
| Backend | Express 4, local server in `server.ts`, and a Vercel function entry at `api/[...path].ts` | `server.ts`, `api/[...path].ts`, `backend/routes.ts` |
| External service | Brevo transactional email REST API used by project inquiry handling | `backend/brevo.ts`, `backend/routes.ts` |
| Database | No database driver, schema, or database integration was found in the inspected source/dependencies | `package.json`, `backend/`, `api/` |
| Gemini/AI | `@google/genai` is declared and `metadata.json` mentions server-side Gemini capability, but no source import/use was found in `src/`, `backend/`, or `api/` | `package.json`, `metadata.json` |
| Hosting | Vercel-targeted configuration; this does not independently prove which provider currently serves production | `vercel.json`, `api/[...path].ts` |
| Package manager | `bun.lock` is the only lockfile found. Vercel's configured build command is `npm run build` | `bun.lock`, `vercel.json` |

### Declared and lockfile-resolved versions

`package.json` uses ranges. The following exact versions are evidenced by `bun.lock`:

- React / React DOM: `19.3.0`
- Vite: `6.4.3`
- Tailwind CSS / `@tailwindcss/vite`: `4.3.3`
- TypeScript: `5.8.3`
- Motion: `12.43.0`
- GSAP: `3.15.0`
- Three.js: `0.186.0`
- Lenis: `1.3.26`
- Express: `4.22.3`
- `@google/genai`: `2.22.0`

## 3. Routing architecture

### Browser views and navigation

| URL/view | Source | Status/details |
|---|---|---|
| `/` | `index.html` -> `src/main.tsx` -> `src/App.tsx` | Main homepage. Its sections are rendered together as one SPA view. |
| `/#/about-crivorra` | `src/App.tsx` -> `src/components/pages/AboutCrivorraPage.tsx` | About view selected by the hash. It is not a separate HTTP pathname or independently configured page route. |
| `#home`, `#services`, `#fnaq`, `#approach`, `#contact` | `src/components/sections/IntroVideoSection.tsx`, `src/components/sections/DigitalGrowthEcosystem.tsx`, `src/components/sections/FrequentlyNotAskedQuestions.tsx`, `src/components/sections/OurApproachSection.tsx`, `src/components/sections/FinalCTASection.tsx` | In-page section anchors. `#about` navigation invokes the About hash-view handler. |

The homepage section composition is in `src/App.tsx`; the About view is the only alternate page-like view found. No dedicated service, portfolio, blog, or unpublished route component was found. The live-site spot-check loaded the homepage and the hash-selected About view. No separate route-level document metadata was observed in the source.

`server.ts` serves the Vite SPA in development and falls back to `dist/index.html` for paths in production. `vercel.json` also rewrites non-static paths to `/index.html`. These fallbacks do not establish corresponding content routes: the client app recognizes the About hash and otherwise renders the homepage.

### API routes

| Endpoint | Source | Purpose |
|---|---|---|
| `GET /api/health` | `backend/routes.ts` (`apiRouter.get('/health', ...)`) | Health response |
| `GET /api/brevo/status` | `backend/routes.ts` (`apiRouter.get('/brevo/status', ...)`) | Reports whether Brevo is configured and returns configured/default address fields |
| `POST /api/project-inquiry` | `backend/routes.ts` (`apiRouter.post('/project-inquiry', ...)`) | Validates inquiry fields and dispatches email via `backend/brevo.ts` |
| Vercel `/api/*` entry | `api/[...path].ts` | Mounts the shared Express API router for Vercel function requests |

No other API route files were found.

## 4. SEO implementation status

| Capability | Status | Evidence and observations |
|---|---|---|
| Global metadata | **Implemented, static** | `index.html` contains the global `<head>` metadata. There is only one HTML entry point. |
| Page-level metadata | **Missing** | No page-level head component or route-specific metadata mechanism was found. The About view uses the same document head. |
| Dynamic metadata | **Missing** | No runtime title/description/canonical updates were found in `src/App.tsx` or page components. |
| Title and description | **Implemented, homepage-only** | Static `<title>` and `meta description` in `index.html`. The live browser title matched the homepage title. |
| Canonical | **Partial** | `index.html` declares `https://crivorra.com/`; no canonical handling was found for the hash view or fallback paths. |
| Robots directives | **Implemented, static** | `index.html` has robots, Googlebot, and Bingbot meta directives; `public/robots.txt` allows the site and disallows `/api/` for the wildcard group. |
| Sitemap | **Partial** | `public/sitemap.xml` lists only `https://crivorra.com/`; it has a fixed `lastmod` of `2026-09-19`. No generator was found. |
| `robots.txt` | **Implemented** | `public/robots.txt` references `https://crivorra.com/sitemap.xml`. |
| Open Graph | **Implemented, homepage-only** | `index.html` has website type, locale, site name, title, description, URL, and image fields. |
| Twitter/X cards | **Implemented, homepage-only** | `index.html` declares `summary_large_image`, title, description, image, site, and creator. |
| Structured data | **Implemented in static HTML** | Five JSON-LD blocks in `index.html`: `Organization`, `WebSite`, `ProfessionalService` with an `OfferCatalog` of `Service` entries, `FAQPage`, and `BreadcrumbList`. |
| Organization schema | **Implemented** | `index.html`, first JSON-LD block. |
| Service schema | **Implemented** | `index.html`, `ProfessionalService` block and nested `OfferCatalog` / `Service` entries. |
| Breadcrumb schema | **Present; review recommended** | `index.html` models Home, Services, and Contact, but the latter entries point to homepage fragments rather than separate page URLs. |
| Heading hierarchy | **Partial** | `src/components/sections/IntroVideoSection.tsx` and `src/components/sections/HeroSection.tsx` each declare an `<h1>` on the homepage (both visually hidden); section headings follow. The About page has its own `<h1>`. `src/components/CrivorraLoader.tsx` also contains an `<h1>` while the loader is mounted. |
| Image alternatives | **Partially verified** | The source contains three `<img>` elements—in `src/components/sections/HeroSection.tsx`, `src/components/common/BrandLogo.tsx`, and `src/components/layout/Footer.tsx`—with descriptive brand alt text. Canvas/3D accessibility was not independently audited. |
| Internal linking | **Implemented for sections** | `src/components/layout/Navbar.tsx` and `src/components/layout/Footer.tsx` link to homepage section fragments; the About view is linked through a hash handler. No internal blog/service detail links exist because no such routes were found. |
| Redirects | **Not found** | No redirect rules were found in `vercel.json`; its rewrite is SPA fallback routing, not a redirect. |
| International SEO / `hreflang` | **Not found** | The document declares `lang="en"` and Open Graph `en_US`, but no alternate-language pages or `hreflang` links were found. |
| Search Console verification | **Present** | `index.html` contains a verification meta tag and `public/google968443b88408792f.html` exists. Verification success was not checked. |

### SEO issues and gaps suggested by the source

1. **Only one static metadata set exists.** The About view and any fallback pathname have no distinct title, description, canonical, or social-card metadata.
2. **The About view is hash-based.** `/#/about-crivorra` is not a standalone content URL, and `public/sitemap.xml` does not list it. The source-only check cannot establish how a crawler currently indexes its rendered content.
3. **The sitemap is a manually maintained single-entry file.** The stored `lastmod` is `2026-09-19`, older than this audit date; its accuracy and update process should be checked.
4. **Homepage has two `<h1>` elements in component source.** One belongs to the introductory video section and one to the hero; both are visually hidden, and the loader temporarily adds another heading while mounted.
5. **Breadcrumb JSON-LD represents fragment anchors as breadcrumb items.** Confirm the intended page hierarchy before retaining that markup.
6. **The `WebSite` JSON-LD advertises a `SearchAction` targeting `?q=...`; no search interface or query implementation was found.**
7. **No dedicated indexable service, portfolio, or blog pages were found.** Services and FAQs are rendered as interactive sections on the homepage; FAQ schema is likewise only in the root HTML.
8. **One static canonical points at the homepage.** If the deployment rewrite is used for other pathnames, those responses receive the same canonical unless another layer changes it (not found in this repository).
9. `index.html` includes keywords and revisit-frequency metadata. Their presence is confirmed; their usefulness to major search engines is limited and should not substitute for route-level content and metadata.

## 5. Performance and asset overview

### Large media and images

Sizes below are file sizes as observed in the checkout, rounded to MiB. The ten root-level MP4 files sum to approximately **167.92 MiB**. `dist` contains the corresponding built media and is excluded from the tree above.

| File | Size |
|---|---:|
| `Crivorra Digitals.mp4` | 68.00 MiB |
| `Q5.mp4` | 19.20 MiB |
| `Q4.mp4` | 18.08 MiB |
| `Q6.mp4` | 16.85 MiB |
| `Q1.mp4` | 12.43 MiB |
| `Q3.mp4` | 11.50 MiB |
| `GOOGLE ADS RUN.mp4` | 7.99 MiB |
| `META AD RUN.mp4` | 5.55 MiB |
| `Q2.mp4` | 4.72 MiB |
| `digitalmarketing.mp4` | 3.60 MiB |
| `Crivorra Digitals.png` (root) | 0.58 MiB |
| `public/Crivorra Digitals.png` | 0.65 MiB |
| `thumbnail.webp` | 0.05 MiB |

### Duplicate detection and references

SHA-256 comparison of source image/video files found these byte-identical groups:

- `Crivorra Digitals.png` (root), `public/Crivorra Digitals original.png`, `public/favicon.png`, and `public/logo.png`.
- `public/Crivorra Digitals.png`, `public/crivorra-digitals-transparent.png`, and `public/crivorra-digitals.png`.
- Root `digitalmarketing.mp4` and `public/digitalmarketing.mp4`.

Identical bytes do not establish that any particular named asset is unused. No asset is classified as unused solely from a text-reference search.

`src/components/sections/DigitalGrowthEcosystem.tsx` and `src/components/sections/FrequentlyNotAskedQuestions.tsx` import local videos; FAQ and service videos are mounted when an item/modal is opened. `src/components/sections/IntroVideoSection.tsx` uses `preload="metadata"` and a WebP poster for the 68 MiB introduction file. The interactive service video `<video>` has no explicit `preload` attribute. The image elements use standard `<img>` rather than an optimization component; the hero wordmark has `srcSet`, and the three source `<img>` elements specify alt text. Explicit `loading="lazy"` was not found on these images; logo images use eager loading.

### Build output and code-loading observations

The existing excluded `dist/assets` output contained:

- `index-BFra0Fyi.js`: approximately **1.04 MiB**
- `index-d4Slc0MB.css`: approximately **0.08 MiB**
- Video assets matching the media listed above
- `thumbnail-1aOj1yer.webp`: approximately **0.05 MiB**

These are raw file sizes. The freshness of this pre-existing build relative to the current source, and gzip/Brotli transfer sizes, were not verified.

`React.lazy`, `import()`, and other dynamic-import patterns were not found in the inspected source. The app directly imports animation and Three.js canvas components from the app's section tree. No split-chunk evidence was present in the available build listing. The complete React interface is client-rendered from `src/main.tsx` using `createRoot`; no server rendering or hydration path was found. Therefore, a conventional SSR hydration mismatch is not applicable, but initial visible content depends on JavaScript execution.

### Fonts and animation

- Google Fonts are loaded from `fonts.googleapis.com` in `index.html`: Plus Jakarta Sans, Outfit, and Space Grotesk. Preconnect and DNS-prefetch hints are present. No local font files or `next/font` use was found.
- GSAP is imported by `src/components/CrivorraLoader.tsx`; `motion/react` is used by `src/components/sections/HeroSection.tsx`; Lenis is initialized in `src/App.tsx`; Three.js is imported by the five `src/components/3d/` modules; CSS animation utilities also appear in the component classes.
- Reduced-motion handling is present for Lenis initialization in `src/App.tsx`. Broader reduced-motion behavior across the other animation components was not assessed.

## 6. Configuration overview

| File | Purpose and audit notes |
|---|---|
| `package.json` | Dependency declarations and scripts. `dev` runs `tsx server.ts`; `build` runs `vite build` then bundles `server.ts` with esbuild; `start` runs `dist/server.cjs`; `lint` is `tsc --noEmit`. No test script is defined. |
| `bun.lock` | Bun lockfile with resolved versions; no npm, pnpm, or Yarn lockfile was found. |
| `vite.config.ts` | Enables React and Tailwind Vite plugins, defines `@` alias, and configures HMR/watch behavior. |
| `tsconfig.json` | TypeScript browser/ES2022 configuration, bundler module resolution, React JSX, path alias, and no emit. A `strict` option is not set. |
| `vercel.json` | Declares Vite framework, `npm run build`, `dist` output, clean URLs, no trailing slash, SPA rewrite, asset cache headers, and security headers. No redirects are configured. |
| `server.ts` | Express server for local/deployed Node execution; mounts `/api`, uses Vite middleware outside production, and serves the built SPA in production. |
| `api/[...path].ts` | Vercel function adapter that mounts the shared Express API router. |
| `index.html` | Vite HTML entry point, global title/meta/social cards/JSON-LD, font loading, and client root. It contains `<div id="root">` and loads `/src/main.tsx`. |
| `src/index.css` | Imports Tailwind v4 and defines base typography and global styles. |
| `public/robots.txt` | Crawler rules and sitemap URL. |
| `public/sitemap.xml` | Static one-URL sitemap. |
| `public/site.webmanifest` | PWA name, icons, display, colors, and categories. |
| `metadata.json` | Project/tool metadata; includes a Gemini capability declaration, but matching source implementation was not found. |
| `.gitignore` | Ignores dependencies, generated directories, logs, and `.env*`, while allowing `.env.example`. |
| `.vercelignore` | Excludes Git metadata, selected local env patterns, and logs. It explicitly lists `.env.local` and `.env.*.local`; whether plain `.env` should also be excluded from deployment inputs should be verified against the team's deployment policy. No environment file contents were inspected. |
| `README.md` | Present but empty (0 bytes). |

No `next.config.*`, `tailwind.config.*`, `postcss.config.*`, or `middleware.ts` was found. Tailwind is wired through its Vite plugin and CSS import rather than a checked-in Tailwind/PostCSS config. `dist` is ignored by Git and configured as the Vercel build output.

## 7. Important files for upcoming SEO work

1. `index.html` - all existing global title, description, canonical, robots, OG/Twitter, JSON-LD, font hints, and app-shell markup.
2. `src/App.tsx` - SPA view selection, hash handling, homepage composition, and About view insertion.
3. `src/components/pages/AboutCrivorraPage.tsx` - About content and its heading hierarchy; currently not a standalone pathname.
4. `public/sitemap.xml` - current static sitemap content and last-modified date.
5. `public/robots.txt` - crawler policy and sitemap declaration.

Other useful context files include `vercel.json` (rewrite/hosting behavior), `src/components/layout/Navbar.tsx` (internal section navigation), and the section components under `src/components/sections/` (homepage content, heading structure, and media).

## 8. Recommended next steps

1. Decide whether the site should remain a single-page experience or expose crawlable, independently addressable service/About/content routes. Resolve that before designing page-level SEO metadata.
2. If independent routes are required, implement route-aware metadata (title, description, canonical, robots, OG/Twitter) and ensure the production response/content strategy supports search crawlers. Do not treat the SPA fallback as proof a route exists.
3. Build or maintain the sitemap from canonical public routes, update `lastmod` only when content changes, and validate it against the deployed URL set.
4. Review the homepage's two `<h1>` elements and the loader heading; choose one descriptive page-level H1 and preserve logical heading order.
5. Reconcile JSON-LD with actual user-visible content and URLs: verify SearchAction behavior, breadcrumb hierarchy, FAQ answers, service offerings, and the Organization entity; validate the resulting JSON-LD before deployment.
6. Measure real-user and lab performance (LCP, INP, CLS) on mobile. Prioritize the 68 MiB intro video and other MP4 delivery: evaluate poster-first behavior, explicit preload strategy, responsive/optimized encodes, and whether every demonstration video needs to ship with the initial application.
7. Review image variants and Open Graph image dimensions; optimize only after confirming each asset's role and rendered dimensions. Preserve meaningful alt text.
8. Validate deployed redirects, canonical host/protocol behavior, robots/sitemap responses, HTTP cache headers, and Search Console verification. Repository configuration alone does not confirm production behavior.
9. Review `.vercelignore`'s environment-file patterns against the deployment team's policy without exposing or copying environment values.

## Audit limits

- No environment variable values, credentials, or API keys were read or included.
- No dependencies were installed, no build/test command was run, and no source/configuration file was changed.
- The live-site inspection confirmed that the homepage and hash-selected About view rendered in the browser at audit time, but did not establish that the deployed build exactly matches this checkout.
- Search-based asset reference checks are not proof that an asset is unused. Duplicate reporting is limited to byte-identical hashes.
- Lighthouse/Core Web Vitals, response headers, crawl/index status, structured-data validation, and compressed network transfer sizes were not measured.
