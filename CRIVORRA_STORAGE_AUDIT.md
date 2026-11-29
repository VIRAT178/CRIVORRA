# CRIVORRA Repository Storage Audit

**Audit date:** 2026-11-04  
**Scope:** Current local checkout only; read-only inspection. No application files or assets were changed. This report is the only file created.

## 1. Executive Summary

- In the refreshed audit snapshot, the checkout contained **1,554,959,842 bytes (1.45 GiB)** across 12,198 files, including `.git`, `node_modules`, and the existing `dist` output. This is local filesystem size, not Vercel Deployment Storage; the report itself is excluded from that baseline.
- The largest directory is `.git` at **965,419,717 bytes (920.70 MiB)**. Git reports six unrecognized temporary object files occupying **582,131,712 bytes (555.16 MiB)**; they were not altered. The recognized Git object store is about 365.49 MiB.
- `node_modules` occupies **222,455,397 bytes (212.15 MiB)**.
- Existing `dist` occupies **181,806,418 bytes (173.38 MiB)**. It includes **176,081,715 bytes** of video files and includes a server bundle and source map.
- The full on-disk media inventory is 38 files totaling **365,508,953 bytes**: 21 MP4s (**355,935,810 bytes**) and 17 PNGs (**9,573,143 bytes**). This total counts source files and their build-output copies.
- Current Git-tracked files total **185,278,079 bytes** (62 files); 20 tracked video/image assets account for **184,945,800 bytes**. Git history contains older media blobs no longer in the current tree, including a 106,038,081-byte `IMG_6520.MP4`.
- This is a **Vite + React + TypeScript** project, not Next.js. No `.next` directory exists. Vercel's configured output directory is `dist`; actual deployed-storage totals and retained-deployment usage are not available locally.

### Requested category summary

Sizes are measured file lengths in bytes. Public assets and media overlap; rows are not additive.

| Category | Total Files | Total Size | Source |
|---|---:|---:|---|
| Source Code | 31 | 249,274 B | Current checkout; TS/TSX/JS/JSX/CSS/SCSS/HTML outside `.git`, `node_modules`, and `dist` |
| Videos | 21 | 355,935,810 B | Root, `public`, and `dist`; includes build copies |
| Images | 17 | 9,573,143 B | PNG files across root, `public`, and `dist` |
| Audio | 0 | 0 B | No matching audio files found |
| Documents | 0 | 0 B | No matching PDF/Office files found |
| Fonts | 0 | 0 B | No local font files found |
| Public Assets | 13 | 8,255,517 B | `public/`, all file types |
| Animation Assets | 0 | 0 B | No standalone animation JSON/assets found; animation code is in source/dependencies |
| `node_modules` | 11,574 | 222,455,397 B | Measured installed dependency tree |
| `.next` | 0 | 0 B | Not present |
| `dist` | 27 | 181,806,418 B | Existing build output; not rebuilt for this audit |
| `.git` | 534 | 965,419,717 B | Local Git metadata and object files |
| Other | 52 | 1,575,775 B | Non-media files outside `.git` and `node_modules`, including source/build files; overlaps `dist` |

## 2. Project Technology Stack

- **Framework/UI:** React 19.3.0, TypeScript, single-page client application.
- **Build/development server:** Vite 6.4.3; `vite.config.ts` configures React and Tailwind CSS Vite plugins. TypeScript target is ES2022.
- **Backend:** Express 4.22.3 routes in `backend/`, a Vercel API adapter in `api/[...path].ts`, and a local Express/Vite server in `server.ts`. Inquiry mail is integrated through Brevo in `backend/brevo.ts`.
- **Package manager:** `bun.lock` indicates Bun; `package.json` has no `packageManager` declaration. The project also uses npm-compatible scripts.
- **Hosting:** `vercel.json` declares the Vite framework, `npm run build`, and `dist` as output.
- **Languages:** TypeScript/TSX, HTML, CSS, JSON, and XML/text configuration and SEO assets.
- **Installed notable packages:** React/React DOM 19.3.0, Vite 6.4.3, Three.js 0.186.0, Motion 12.43.0, GSAP 3.15.0, Lenis 1.3.26, lucide-react 0.546.0, Express 4.22.3, dotenv 17.4.2, and canvas-confetti 1.9.4. These are installed versions, which can differ from the ranges in `package.json`.

## 3. Complete Folder Structure

Generated and dependency directories are summarized rather than expanded.

```text
CRIVORRA/
|-- .env                         [231 B; ignored by Git; contents not inspected]
|-- .git/                        [534 files; 965,419,717 B]
|-- .gitignore
|-- .vercelignore
|-- bun.lock
|-- package.json
|-- README.md                    [empty]
|-- tsconfig.json
|-- vite.config.ts
|-- vercel.json
|-- index.html
|-- metadata.json
|-- server.ts
|-- api/
|   `-- [...path].ts
|-- backend/
|   |-- brevo.ts
|   |-- routes.ts
|   `-- types.ts
|-- public/                      [13 files; 8,255,517 B]
|   |-- Crivorra Digitals original.png
|   |-- Crivorra Digitals.png
|   |-- crivorra-digitals-transparent.png
|   |-- crivorra-digitals.png
|   |-- crivorra-wordmark.png
|   |-- crivorra-wordmark@2x.png
|   |-- digitalmarketing.mp4
|   |-- favicon.png
|   |-- google968443b88408792f.html
|   |-- logo.png
|   |-- robots.txt
|   |-- site.webmanifest
|   `-- sitemap.xml
|-- src/
|   |-- App.tsx
|   |-- assets.d.ts
|   |-- index.css
|   |-- main.tsx
|   |-- types.ts
|   `-- components/
|       |-- CrivorraLoader.tsx
|       |-- 3d/
|       |   |-- EcosystemCanvas.tsx
|       |   |-- HeroCrivorraCanvas.tsx
|       |   |-- OurApproachCanvas3D.tsx
|       |   |-- RotatingCSymbol.tsx
|       |   `-- Step3DCanvas.tsx
|       |-- common/BrandLogo.tsx
|       |-- layout/
|       |   |-- Footer.tsx
|       |   `-- Navbar.tsx
|       |-- modals/ProjectPlannerModal.tsx
|       |-- pages/AboutCrivorraPage.tsx
|       `-- sections/
|           |-- ApproachPipelineAnimation.tsx
|           |-- DigitalGrowthEcosystem.tsx
|           |-- FinalCTASection.tsx
|           |-- FrequentlyNotAskedQuestions.tsx
|           |-- HeroSection.tsx
|           |-- IntroVideoSection.tsx
|           `-- OurApproachSection.tsx
|-- node_modules/                 [11,574 files; 222,455,397 B]
|-- dist/                         [27 files; 181,806,418 B; ignored by Git]
|   |-- assets/                   [11 files; 173,488,413 B]
|   |-- public-file copies
|   |-- server.cjs
|   `-- server.cjs.map
|-- Crivorra Digitals.mp4
|-- Crivorra Digitals.png
|-- digitalmarketing.mp4
|-- GOOGLE ADS RUN.mp4
|-- META AD RUN.mp4
|-- Q1.mp4 ... Q6.mp4
```

No separate `pages/`, `app/`, `assets/`, or `fonts/` directory was found. The `AboutCrivorraPage` is a client-side hash-selected view, not a Next.js route. `.git` and `node_modules` were not expanded in the tree.

## 4. Folder-wise Storage Breakdown

| Path | Files | Bytes | MiB |
|---|---:|---:|---:|
| `.git` | 534 | 965,419,717 | 920.70 |
| `node_modules` | 11,574 | 222,455,397 | 212.15 |
| `dist` | 27 | 181,806,418 | 173.38 |
| `src` | 23 | 213,089 | 0.20 |
| `public` | 13 | 8,255,517 | 7.87 |
| `api` | 1 | 187 | <0.01 |
| `backend` | 3 | 19,747 | 0.02 |

Largest measured directories (subdirectories overlap their parents):

| Directory | Bytes |
|---|---:|
| `.git` | 965,419,717 |
| `.git/objects` | 965,372,310 |
| `.git/objects/83` | 688,194,188 |
| `node_modules` | 222,455,397 |
| `dist` | 181,806,418 |
| `dist/assets` | 173,488,413 |
| `.git/objects/f4` | 75,948,230 |
| `node_modules/lucide-react` | 35,295,360 |
| `node_modules/lucide-react/dist` | 30,915,392 |
| `.git/objects/3f` | 24,843,360 |
| `node_modules/typescript` | 22,867,703 |
| `node_modules/typescript/lib` | 22,811,474 |
| `.git/objects/cb` | 20,472,255 |
| `node_modules/three` | 20,443,175 |
| `.git/objects/12` | 20,118,884 |
| `.git/objects/5d` | 19,666,145 |
| `.git/objects/4f` | 18,752,872 |
| `.git/objects/7a` | 17,978,866 |
| `.git/objects/f8` | 17,451,879 |
| `node_modules/.vite` | 14,408,808 |
| `.git/objects/01` | 12,856,215 |
| `node_modules/tsx` | 12,376,790 |
| `.git/objects/fb` | 11,879,864 |
| `node_modules/tsx/node_modules` | 11,843,982 |
| `node_modules/tsx/node_modules/@esbuild/win32-x64` | 11,695,109 |
| `node_modules/@google/genai` | 11,647,116 |

## 5. Top 100 Largest Files

Measured current filesystem file lengths. This includes Git object files, generated output, and dependencies; names under `.git/objects` are object IDs, not normal asset paths. Only 87 files are at least 1 MiB; the remainder are retained to satisfy the requested top-100 inventory.

| # | Bytes | Relative path |
|---:|---:|---|
| 1 | 106,062,476 | `.git/objects/83/eb6d273af937221cae9e4a6d57da08a0e2816c` |
| 2 | 102,936,576 | `.git/objects/83/tmp_obj_qoVxPp` |
| 3 | 102,342,656 | `.git/objects/83/tmp_obj_byKAkU` |
| 4 | 99,119,104 | `.git/objects/83/tmp_obj_L6CPou` |
| 5 | 98,017,280 | `.git/objects/83/tmp_obj_YadlDK` |
| 6 | 90,451,968 | `.git/objects/83/tmp_obj_pQC0IV` |
| 7 | 89,264,128 | `.git/objects/83/tmp_obj_447OQ7` |
| 8 | 71,298,573 | `dist/assets/Crivorra Digitals-BGx4ESvi.mp4` |
| 9 | 71,298,573 | `Crivorra Digitals.mp4` |
| 10 | 71,158,381 | `.git/objects/f4/4db1c615371d6a9e018a14357648d1f6638813` |
| 11 | 24,843,177 | `.git/objects/3f/129af28c1fe814ded824e5ec41950a261fb859` |
| 12 | 20,472,255 | `.git/objects/cb/f8bde61099a9b72660b4b3c7d1a6bab46275e0` |
| 13 | 20,133,252 | `Q5.mp4` |
| 14 | 20,133,252 | `dist/assets/Q5-TayGLhog.mp4` |
| 15 | 20,118,884 | `.git/objects/12/489e67898c9d3900604bd96f908df72d2bde25` |
| 16 | 19,665,702 | `.git/objects/5d/1961792fc250303f9b49bde4568e30bcff8b39` |
| 17 | 18,962,628 | `Q4.mp4` |
| 18 | 18,962,628 | `dist/assets/Q4-DSrQ9xAT.mp4` |
| 19 | 18,752,675 | `.git/objects/4f/24acc1e13eee095f0d7e72e426d1d89dd4d69e` |
| 20 | 17,978,866 | `.git/objects/7a/feb94f1b243b2e0607de6ad0524a22679b8357` |
| 21 | 17,670,227 | `dist/assets/Q6-D03YzJb6.mp4` |
| 22 | 17,670,227 | `Q6.mp4` |
| 23 | 17,450,916 | `.git/objects/f8/8e133b1706f3acbe1ffe21e85150581b8b147b` |
| 24 | 13,036,871 | `dist/assets/Q1-Df8beMEJ.mp4` |
| 25 | 13,036,871 | `Q1.mp4` |
| 26 | 12,856,215 | `.git/objects/01/f9c80cd8940b9dd8fbc4b21a0014687a59a13c` |
| 27 | 12,059,307 | `Q3.mp4` |
| 28 | 12,059,307 | `dist/assets/Q3-DBq8c1wG.mp4` |
| 29 | 11,877,836 | `.git/objects/fb/3ac6fa0b2491afe5a92d4e827100a5ea2b4adb` |
| 30 | 11,694,592 | `node_modules/tsx/node_modules/@esbuild/win32-x64/esbuild.exe` |
| 31 | 10,617,344 | `node_modules/@esbuild/win32-x64/esbuild.exe` |
| 32 | 9,497,600 | `node_modules/lightningcss-win32-x64-msvc/lightningcss.win32-x64-msvc.node` |
| 33 | 9,066,411 | `node_modules/typescript/lib/typescript.js` |
| 34 | 8,378,044 | `dist/assets/GOOGLE ADS RUN-BIm1Lbxi.mp4` |
| 35 | 8,378,044 | `GOOGLE ADS RUN.mp4` |
| 36 | 8,375,109 | `.git/objects/dc/be29f3b82f630c74635ce8c7903325ca9a2f97` |
| 37 | 6,172,356 | `node_modules/typescript/lib/_tsc.js` |
| 38 | 5,824,345 | `dist/assets/META AD RUN-C0ePOIDo.mp4` |
| 39 | 5,824,345 | `META AD RUN.mp4` |
| 40 | 5,822,425 | `.git/objects/9a/0a4820470302c1fb65d56aa2bd28f9bcb88820` |
| 41 | 5,701,510 | `.git/objects/7f/e78edb647bb30b8c8678b69d79e1b29986e222` |
| 42 | 5,405,192 | `node_modules/lucide-react/dist/umd/lucide-react.js.map` |
| 43 | 5,306,418 | `node_modules/lucide-react/dist/cjs/lucide-react.js.map` |
| 44 | 4,946,088 | `dist/assets/Q2-CoPP9EMQ.mp4` |
| 45 | 4,946,088 | `Q2.mp4` |
| 46 | 4,787,482 | `.git/objects/f4/e9b2e66c6c4ac5b6b4d03fb9ebfb4db519c121` |
| 47 | 4,509,194 | `.git/objects/b0/facab4f4e1534b07bdcb98d40e815cab4fef4d` |
| 48 | 4,211,785 | `node_modules/lucide-react/dist/umd/lucide-react.min.js.map` |
| 49 | 3,772,380 | `public/digitalmarketing.mp4` |
| 50 | 3,772,380 | `dist/digitalmarketing.mp4` |
| 51 | 3,772,380 | `digitalmarketing.mp4` |
| 52 | 3,768,617 | `.git/objects/42/53e41513c179d78bd3fd98f6f70dcf31a23d08` |
| 53 | 3,190,272 | `node_modules/@tailwindcss/oxide-win32-x64-msvc/tailwindcss-oxide.win32-x64-msvc.node` |
| 54 | 3,163,756 | `node_modules/.vite/deps/three.js.map` |
| 55 | 3,151,471 | `node_modules/.vite/deps/lucide-react.js.map` |
| 56 | 2,665,984 | `node_modules/@rollup/rollup-win32-x64-msvc/rollup.win32-x64-msvc.node` |
| 57 | 2,367,892 | `.git/objects/9b/ce449b994cc8fe02a21fd51aa40ef8969dbf6b` |
| 58 | 2,284,823 | `node_modules/three/build/three.webgpu.js` |
| 59 | 2,276,182 | `node_modules/three/build/three.webgpu.nodes.js` |
| 60 | 2,187,092 | `node_modules/lucide-react/dynamic.d.ts` |
| 61 | 2,185,880 | `node_modules/lucide-react/dynamicIconImports.d.ts` |
| 62 | 2,124,936 | `.git/objects/57/96828dd1e1b7f1898aaf6fc6f5e6911862fc4c` |
| 63 | 2,099,482 | `node_modules/lucide-react/dist/lucide-react.d.ts` |
| 64 | 2,084,352 | `node_modules/@rollup/rollup-win32-x64-gnu/rollup.win32-x64-gnu.node` |
| 65 | 2,052,394 | `node_modules/@dimforge/rapier3d-compat/rapier.cjs.js` |
| 66 | 2,050,249 | `node_modules/@dimforge/rapier3d-compat/rapier.es.js` |
| 67 | 2,015,933 | `node_modules/lucide-react/dist/lucide-react.prefixed.d.ts` |
| 68 | 2,012,207 | `node_modules/lucide-react/dist/lucide-react.suffixed.d.ts` |
| 69 | 1,971,285 | `.git/objects/61/6a42c7f426011cbefa55554182ffa1aa29f2d4` |
| 70 | 1,729,841 | `node_modules/.vite/deps/react-dom_client.js.map` |
| 71 | 1,694,841 | `node_modules/.vite/deps/three.js` |
| 72 | 1,526,691 | `node_modules/jiti/dist/babel.cjs` |
| 73 | 1,504,267 | `node_modules/vite/dist/node/chunks/dep-Dm0c1Wj2.js` |
| 74 | 1,458,113 | `node_modules/three/build/three.core.js` |
| 75 | 1,440,651 | `node_modules/@dimforge/rapier3d-compat/rapier_wasm3d_bg.wasm` |
| 76 | 1,436,340 | `node_modules/@babel/parser/lib/index.js.map` |
| 77 | 1,383,175 | `node_modules/typescript/lib/lib.dom.d.ts` |
| 78 | 1,199,917 | `node_modules/react-dom/cjs/react-dom-profiling.development.js` |
| 79 | 1,182,785 | `node_modules/react-dom/cjs/react-dom-client.development.js` |
| 80 | 1,144,798 | `node_modules/.vite/deps/motion_react.js.map` |
| 81 | 1,113,550 | `node_modules/.vite/deps/react-dom_client.js` |
| 82 | 1,100,955 | `node_modules/@google/genai/dist/node/index.cjs` |
| 83 | 1,096,471 | `node_modules/@google/genai/dist/node/index.mjs` |
| 84 | 1,095,585 | `dist/assets/index-C5c_GQR_.js` |
| 85 | 1,078,628 | `node_modules/@google/genai/dist/index.cjs` |
| 86 | 1,076,748 | `node_modules/@google/genai/dist/web/index.mjs` |
| 87 | 1,074,793 | `node_modules/@google/genai/dist/index.mjs` |
| 88 | 1,005,010 | `node_modules/.vite/deps/lucide-react.js` |
| 89 | 964,481 | `node_modules/rollup/dist/es/shared/node-entry.js` |
| 90 | 963,674 | `node_modules/rollup/dist/shared/rollup.js` |
| 91 | 928,500 | `node_modules/lucide-react/dist/umd/lucide-react.js` |
| 92 | 881,916 | `node_modules/lucide-react/dist/cjs/lucide-react.js` |
| 93 | 846,077 | `node_modules/@google/genai/dist/node/index.mjs.map` |
| 94 | 835,810 | `node_modules/motion-dom/dist/cjs/index.js.map` |
| 95 | 832,141 | `node_modules/@google/genai/dist/web/index.mjs.map` |
| 96 | 830,185 | `node_modules/@google/genai/dist/index.mjs.map` |
| 97 | 808,273 | `node_modules/gsap/dist/all.js` |
| 98 | 720,941 | `node_modules/framer-motion/dist/framer-motion.dev.js` |
| 99 | 719,410 | `node_modules/three/examples/jsm/libs/draco/draco_decoder.js` |
| 100 | 710,909 | `node_modules/@dimforge/rapier3d-compat/rapier.cjs.js.map` |

Threshold counts across the full checkout: **87 files ≥1 MiB**, **43 ≥5 MiB**, **31 ≥10 MiB**, **10 ≥25 MiB**, and **10 ≥50 MiB**. The report's largest files include non-project Git objects and installed dependency files as well as assets.

## 6. Complete Media Asset Inventory

No audio, PDF, DOC/DOCX, or PPT/PPTX files were found. No local font files were found. Media is local; no external video URL is configured for the service-card or FAQ videos. Git status showed no worktree changes during inspection; `git ls-files` confirms the source/root and `public` media below are tracked. `dist` media is generated and not tracked.

### 6.1 Video storage analysis

Every current video is MP4. **Duration, resolution, video codec, and audio codec were not available**: no local `ffprobe`, `ffmpeg`, MediaInfo, or ExifTool executable was present. Sizes are exact file lengths.

| Relative path | Bytes | Git tracked | Application reference/status | Build copy |
|---|---:|---|---|---|
| `Crivorra Digitals.mp4` | 71,298,573 | Yes | Used by intro video and service 08 | `dist/assets/Crivorra Digitals-BGx4ESvi.mp4` |
| `digitalmarketing.mp4` | 3,772,380 | Yes | No direct code reference found; apparently unreferenced | Public copy below is copied to `dist/digitalmarketing.mp4` |
| `GOOGLE ADS RUN.mp4` | 8,378,044 | Yes | Service 06, Google Ad run | `dist/assets/GOOGLE ADS RUN-BIm1Lbxi.mp4` |
| `META AD RUN.mp4` | 5,824,345 | Yes | Service 05, Meta Ad run | `dist/assets/META AD RUN-C0ePOIDo.mp4` |
| `Q1.mp4` | 13,036,871 | Yes | Service 02; FAQ question 01 | `dist/assets/Q1-Df8beMEJ.mp4` |
| `Q2.mp4` | 4,946,088 | Yes | Service 03; FAQ question 02 | `dist/assets/Q2-CoPP9EMQ.mp4` |
| `Q3.mp4` | 12,059,307 | Yes | Service 04; FAQ question 03 | `dist/assets/Q3-DBq8c1wG.mp4` |
| `Q4.mp4` | 18,962,628 | Yes | Service 01; FAQ question 04 | `dist/assets/Q4-DSrQ9xAT.mp4` |
| `Q5.mp4` | 20,133,252 | Yes | Service 07; FAQ question 05 | `dist/assets/Q5-TayGLhog.mp4` |
| `Q6.mp4` | 17,670,227 | Yes | FAQ question 06; not mapped to a service card | `dist/assets/Q6-D03YzJb6.mp4` |
| `public/digitalmarketing.mp4` | 3,772,380 | Yes | No current `FNAQ_DATA` item points to this URL; apparently unreferenced | `dist/digitalmarketing.mp4` |
| `dist/assets/Crivorra Digitals-BGx4ESvi.mp4` | 71,298,573 | No | Build copy of intro/service video | — |
| `dist/assets/GOOGLE ADS RUN-BIm1Lbxi.mp4` | 8,378,044 | No | Build copy of service 06 | — |
| `dist/assets/META AD RUN-C0ePOIDo.mp4` | 5,824,345 | No | Build copy of service 05 | — |
| `dist/assets/Q1-Df8beMEJ.mp4` | 13,036,871 | No | Build copy of Q1 | — |
| `dist/assets/Q2-CoPP9EMQ.mp4` | 4,946,088 | No | Build copy of Q2 | — |
| `dist/assets/Q3-DBq8c1wG.mp4` | 12,059,307 | No | Build copy of Q3 | — |
| `dist/assets/Q4-DSrQ9xAT.mp4` | 18,962,628 | No | Build copy of Q4 | — |
| `dist/assets/Q5-TayGLhog.mp4` | 20,133,252 | No | Build copy of Q5 | — |
| `dist/assets/Q6-D03YzJb6.mp4` | 17,670,227 | No | Build copy of Q6 | — |
| `dist/digitalmarketing.mp4` | 3,772,380 | No | Copy of `public/digitalmarketing.mp4` | — |

The 10 root video files total **176,081,715 bytes**; the extra tracked `public/digitalmarketing.mp4` adds 3,772,380 bytes. The existing build contains 9 imported MP4 assets under `dist/assets/` plus `dist/digitalmarketing.mp4`, totaling **176,081,715 bytes**.

### 6.2 Image storage analysis

All 17 image files are PNG. Dimensions were read from PNG headers; no JPEG, WebP, AVIF, GIF, SVG, or ICO file was found.

| Relative path | Dimensions | Bytes | Git tracked | Reference / role |
|---|---:|---:|---|---|
| `Crivorra Digitals.png` | 1024×890 | 610,267 | Yes | No direct reference to the root file; byte-identical to public logo copies |
| `public/Crivorra Digitals original.png` | 1024×890 | 610,267 | Yes | No direct code reference found |
| `public/Crivorra Digitals.png` | 1024×890 | 686,639 | Yes | Site logo used by `BrandLogo`, footer, and 3D canvas |
| `public/crivorra-digitals-transparent.png` | 1024×890 | 686,639 | Yes | No direct code reference found; duplicate bytes of neighboring variant |
| `public/crivorra-digitals.png` | 1024×890 | 686,639 | Yes | No direct code reference found; duplicate bytes of neighboring variant |
| `public/crivorra-wordmark.png` | 901×134 | 128,629 | Yes | Hero responsive wordmark `srcSet` |
| `public/crivorra-wordmark@2x.png` | 1802×268 | 462,091 | Yes | Hero responsive wordmark `srcSet` |
| `public/favicon.png` | 1024×890 | 610,267 | Yes | HTML favicon and PWA manifest icon |
| `public/logo.png` | 1024×890 | 610,267 | Yes | Apple touch icon, Open Graph/Twitter image, and PWA icon |
| `dist/Crivorra Digitals original.png` | 1024×890 | 610,267 | No | Copied public asset |
| `dist/Crivorra Digitals.png` | 1024×890 | 686,639 | No | Copied public asset |
| `dist/crivorra-digitals-transparent.png` | 1024×890 | 686,639 | No | Copied public asset |
| `dist/crivorra-digitals.png` | 1024×890 | 686,639 | No | Copied public asset |
| `dist/crivorra-wordmark.png` | 901×134 | 128,629 | No | Copied public asset |
| `dist/crivorra-wordmark@2x.png` | 1802×268 | 462,091 | No | Copied public asset |
| `dist/favicon.png` | 1024×890 | 610,267 | No | Copied public asset |
| `dist/logo.png` | 1024×890 | 610,267 | No | Copied public asset |

SHA-256 comparison identified exact duplicate groups: the 610,267-byte logo image occurs as root `Crivorra Digitals.png`, `public/Crivorra Digitals original.png`, `public/favicon.png`, and `public/logo.png` (plus build copies); the 686,639-byte logo occurs under three public names (plus build copies); both wordmarks are copied byte-for-byte from `public` to `dist`. The `public` image files are copied into Vite output, so not every filename should be removed without checking runtime and direct URL usage.

## 7. Service Cards and Video Popup

The service definitions, click-to-open modal, and video player are in `src/components/sections/DigitalGrowthEcosystem.tsx`. Card video mapping:

| # | Service name | Component | Video source | Local size | Loading / thumbnail |
|---:|---|---|---|---:|---|
| 01 | Social Media Management | `DigitalGrowthEcosystem.tsx` | `Q4.mp4` | 18,962,628 B | Local import; modal `<video>` mounts on selection; no poster or explicit `preload` |
| 02 | Brand Management | `DigitalGrowthEcosystem.tsx` | `Q1.mp4` | 13,036,871 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 03 | Search Engine Optimisation | `DigitalGrowthEcosystem.tsx` | `Q2.mp4` | 4,946,088 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 04 | Google my business | `DigitalGrowthEcosystem.tsx` | `Q3.mp4` | 12,059,307 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 05 | Meta Ad run | `DigitalGrowthEcosystem.tsx` | `META AD RUN.mp4` | 5,824,345 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 06 | Google Ad run | `DigitalGrowthEcosystem.tsx` | `GOOGLE ADS RUN.mp4` | 8,378,044 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 07 | GEO I AEO | `DigitalGrowthEcosystem.tsx` | `Q5.mp4` | 20,133,252 B | Local import; modal mounts on selection; no poster or explicit `preload` |
| 08 | Google Analytics | `DigitalGrowthEcosystem.tsx` | `Crivorra Digitals.mp4` | 71,298,573 B | Local import; modal mounts on selection; no poster or explicit `preload` |

The modal provides a responsive aspect-ratio player, native controls, `autoPlay`/`playsInline`, overlay click and close-button dismissal, and Escape-key handling. The service video element is conditionally rendered only after selecting a service. Thus, the videos are all present in deployment output, but the service-card player elements are not all initialized at initial page load; video bytes ordinarily are requested when a player is mounted/played, subject to browser behavior and caching.

The FAQ section (`src/components/sections/FrequentlyNotAskedQuestions.tsx`) separately maps Q1–Q6. Its inline player and popup are conditionally rendered when a question is opened; video elements use controls, `autoPlay`, and `playsInline`, with no explicit `preload` or poster. A `crivorra:video-play` event pauses other players.

`src/components/sections/IntroVideoSection.tsx` uses the 71,298,573-byte `Crivorra Digitals.mp4` in the initial page content and sets `preload="metadata"`. This can cause an initial metadata/range request before the visitor presses play. No video thumbnail/poster is defined. The 3D service orbit animation, service hover/tap behavior, responsive layout, and reduced-motion preference handling are in the same service component and `src/components/3d/EcosystemCanvas.tsx`.

**Click-to-load opportunity:** keep player mounting on user action, explicitly set a no-preload policy for non-active videos, consider a lightweight poster, and serve video through a streaming-capable external CDN. These are recommendations only; no changes were made.

## 8. Animation and Frontend Dependency Analysis

| Package | Installed footprint (approx. on disk) | Observed use |
|---|---:|---|
| `three` 0.186.0 | 20,443,175 B | Local imports in five 3D canvas components |
| `motion` 12.43.0 | 683,139 B (`motion` package only; `motion-dom` is separate) | `motion/react` in `HeroSection.tsx` |
| `motion-dom` (installed package) | 3,459,174 B | Motion runtime dependency |
| `gsap` 3.15.0 | 6,258,071 B | `CrivorraLoader.tsx` |
| `lenis` 1.3.26 | 457,528 B | Smooth scrolling initialized in `App.tsx` |
| `lucide-react` 0.546.0 | 35,295,360 B | Named icon imports across UI components; Vite output is tree-shaken |
| `canvas-confetti` 1.9.4 | 92,370 B | Project planner success effect |

No Lottie, AOS, or React Spring package usage was found. Motion, GSAP, Three.js, and Lenis serve different primary roles, though Motion/GSAP can overlap for DOM animation. No local Lottie/animation JSON assets were found. `dist/assets/index-C5c_GQR_.js` is **1,095,585 bytes**, and `dist/assets/index-CbGsCoWD.css` is **83,493 bytes**. The JS chunk is already minified and contains bundled application dependencies; package-directory sizes are not browser download sizes.

`@google/genai` is installed (11,647,116 B) but no application import/reference was found in the inspected source. This is an **apparently unused direct dependency**, not confirmed safe to remove. `vite` appears in both `dependencies` and `devDependencies` in `package.json`; it is a duplicate declaration. Verify dependency intent before any cleanup.

## 9. Git Repository Analysis

- **Tracked files:** 62.
- **Current tracked file lengths:** 185,278,079 bytes.
- **Tracked media/image files:** 20, totaling 184,945,800 bytes (10 root MP4s, one public MP4, and nine PNGs).
- **Git directory:** approximately 965,419,717 bytes (920.70 MiB). `git count-objects -vH` reported 466 objects and a recognized object size of 365.49 MiB; no packed objects were reported.
- Five additional ~16 KB loose Git objects appeared between 17:26 and 17:34 during this audit. Their creation was not initiated by the audit, and tracked-file count/content remained unchanged; the measurements in this report reflect the refreshed post-appearance snapshot. If another Git operation is running, allow it to finish before using these figures for cleanup decisions.
- **Reachable history:** 158 blob objects with a combined uncompressed/logical size of 385,513,253 bytes. This is not equivalent to disk size.
- **Garbage/temp objects:** Git reported six garbage files, totaling 582,131,712 bytes (555.16 MiB), all under `.git/objects/83/` with `tmp_obj_` names. They are included in the filesystem measurement but not valid reachable history. They were left untouched; verify no Git process is active and preserve a backup before considering Git-supported cleanup.
- **Large historical media:** reachable old blobs include `IMG_6520.MP4` (106,038,081 B), `whatisDM (1).mov` (24,855,078 B), `whatisDM (1).mp4` (19,679,180 B), `whatisseo.mp4` (5,716,905 B), `WhatIsSMM.mp4` (2,385,862 B), `HowToGML.mp4` (2,143,573 B), and `WhatIsGEO&SEO.mp4` (1,990,170 B). Current tree does not contain these paths. Historical Q3 and Q6 versions also exist.
- **Git LFS:** `git lfs ls-files` returned no entries.
- **Ignore rules:** `.gitignore` excludes `node_modules/`, `build/`, `dist/`, `coverage/`, logs, and `.env*` (except `.env.example`). `.vercelignore` excludes `.git`, `.github`, `.env.local`, `.env.*.local`, logs, and `.DS_Store`.
- `.env` exists locally (231 B), is ignored by `.gitignore`, and is not Git-tracked. Its contents were not inspected or included.
- Local checkout size, tracked-file size, Git history logical size, and `.git` on-disk size are distinct metrics. `.git` is exceptionally large primarily because of the reported temp files and historical blobs.

## 10. Vercel Deployment Configuration

`vercel.json` specifies `framework: "vite"`, `buildCommand: "npm run build"`, and `outputDirectory: "dist"`. It also defines SPA rewrites, caching headers for assets and media, and response security headers. `api/[...path].ts` exports an Express-backed Vercel handler; `backend/routes.ts` provides health, Brevo status, and inquiry endpoints.

`.vercelignore` excludes Git metadata but does not explicitly list `.env`; `.gitignore` does exclude `.env*`, and the local `.env` is not tracked. Avoid exposing or uploading local environment files; confirm the actual Vercel deployment source/include behavior in project settings.

The inspected `dist` directory contains all public-file copies, all imported service/FAQ MP4 assets, hashed JS/CSS, plus `server.cjs` (20,557 B) and `server.cjs.map` (27,369 B). The local `build` script emits the server bundle into `dist`, while the Vercel config declares the whole directory as output and the API adapter is separately under `api/`. These server files are a small potential output cleanup, but inspect the actual Vercel build artifact before excluding them.

**Not available locally:** Vercel Dashboard deployment storage, retained deployment count, per-deployment artifact totals, deployment retention policy, build cache/storage, or the exact remote artifact. Local `dist` size must not be presented as Vercel Deployment Storage.

## 11. Existing React/Vite Build Analysis

An existing `dist` was present and inspected without rebuilding:

- **Total:** 181,806,418 B (27 files).
- **`dist/assets/`:** 173,488,413 B (11 files), including nine MP4s, JS (1,095,585 B), and CSS (83,493 B).
- **All output videos:** 176,081,715 B including `dist/digitalmarketing.mp4`.
- **Server output:** `server.cjs` 20,557 B; `server.cjs.map` 27,369 B.
- Public assets are copied into `dist`; files in that folder are build output, not extra Git-tracked source.
- `.next`, Next.js server bundles, standalone output, and Next build cache are not present/applicable.
- The built client JS is ~1.05 MiB and CSS ~81.5 KiB. Existing build metadata noted a Vite warning that a minified chunk exceeds 500 kB. No build was triggered for this audit.
- `node_modules/.vite` exists and occupies 14,408,808 B; it is local cache, not a production asset.

## 12. SEO and Website Performance Audit

- `index.html` includes title, description, keywords, canonical `https://crivorra.com/`, robots directives, Google verification, Open Graph, and Twitter/X metadata.
- JSON-LD structured data is present in `index.html` (including Organization and WebSite data and other schema blocks).
- `public/robots.txt` allows the website and disallows `/api/`; `public/sitemap.xml` lists the home page only. A Google verification HTML file and `site.webmanifest` are present.
- External Google Fonts (Plus Jakarta Sans, Outfit, Space Grotesk) are loaded from Google Fonts with preconnect/dns-prefetch; no local font files exist.
- The social image is `/logo.png`, whose measured dimensions are 1024×890, while Open Graph width/height metadata declares 1200×630. Validate/update metadata and preview dimensions without changing SEO-critical content.
- Sitemap has only `/`; the About view is selected via a URL hash. Whether that view needs its own crawlable URL is a content/routing decision.
- Intro MP4 uses `preload="metadata"`; service/FAQ players are conditionally rendered after interaction. No poster is set on these videos.
- Logo usage includes eager image loads in `BrandLogo`, footer, and hero; hero also uses responsive wordmark `srcSet`. No `<picture>` or responsive-format image variants were found.
- No analytics/tracking integration was identified in the inspected app source and HTML.
- Preserve canonical, robots, sitemap, verification, structured data, and social metadata during any storage work.

## 13. Unused and Duplicate Asset Analysis

**Referenced:** all six Q videos are used by FAQ; Q1–Q5 are also mapped to service cards. Meta and Google Ads run videos map to their respective cards. `Crivorra Digitals.mp4` is used by both the intro and service 08. `Crivorra Digitals.png`, wordmarks, favicon, and logo have direct site/metadata references.

**Apparently unreferenced in source text (not confirmed safe to remove):**

- `digitalmarketing.mp4` and `public/digitalmarketing.mp4` (byte-identical 3,772,380 B copies) have no current data item or direct app URL reference. `dist/digitalmarketing.mp4` is copied from `public`; the FAQ's URL-detection helper alone is not evidence that a specific asset is in use. Direct URL, CMS, or external linking could still use it.
- `public/Crivorra Digitals original.png`, `public/crivorra-digitals-transparent.png`, and `public/crivorra-digitals.png` are not directly referenced in the inspected source. These images are still copied into `dist` and could be linked directly.
- Root `Crivorra Digitals.png` is not directly referenced by source; `public/Crivorra Digitals.png` is the referenced file.

The audit did not find non-media duplicate files by content search outside the identified image/video copies. Vite's output duplicates are expected source-to-build copies; they do not prove duplicate delivery within one deployment. Dynamic paths, external links, runtime-generated URLs, and CMS references were not available for inspection, so the assets above are not labeled definitely unused.

## 14. Storage Optimization Opportunities

Savings below refer to measured local bytes where available. They are not promises of Vercel Dashboard savings; live deployments, shared assets, compression, and retention affect actual Vercel usage.

| Category / recommendation | Relevant paths and current size | Potential savings | Risk | SEO impact | UX impact | Code changes? | Approach |
|---|---|---:|---|---|---|---|---|
| A. Recover deployment storage | Vercel project/deployment settings; remote usage not available | Not measured | Low if only confirmed obsolete deployments are pruned | None when current/live deployment retained | None when current deployment retained | No code; dashboard action | Inspect Vercel Deployment Storage/retention and remove only verified obsolete deployments according to rollback policy. |
| B. Move/stream videos from Vercel | `dist/assets/*.mp4` and `dist/digitalmarketing.mp4`: 176,081,715 B | Up to 176,081,715 B per output copy if all are externalized; depends on delivery architecture | Medium | Preserve crawlable video landing-page metadata/URLs | Can improve initial transfer; use CDN/player with stable playback | Yes, URL/config changes | Host media on object storage/video CDN, serve adaptive/byte-range media, keep lazy player mounting, and validate URLs before removal. |
| C. Optimize/reconcile images | `public/`: 8,255,517 B; all on-disk image copies: 9,573,143 B | Up to 2,593,812 B of repeated bytes inside `public` (610,267-B and 686,639-B images duplicated under aliases), if URLs can be consolidated; root has another identical 610,267-B file | Low–Medium | Keep favicon, social/PWA icons, and logos; verify metadata dimensions | Usually neutral or improved with responsive optimized images | Yes, after reference verification | Consolidate exact duplicate files, update references/aliases, and use appropriately sized responsive formats/CDN transformations. |
| D. Reduce Git checkout/history footprint | `.git`: 965,419,717 B; six garbage temp files: 582,131,712 B; historical media includes 106,038,081-B blob | Up to 582,131,712 B locally from confirmed stale temp files, subject to Git-safe recovery; historical cleanup savings not calculated | Medium for temp cleanup; High for history rewrite | None | None | No app changes; Git maintenance/rewrite for history | First ensure no active Git operation and back up; use documented Git maintenance for garbage. Only consider history rewriting for old media with team coordination and a fresh clone plan. |
| E. Trim build output | `dist`: 181,806,418 B; includes two server output files totaling 47,926 B and copied public files | Server bundle/map at most 47,926 B if confirmed unnecessary; bigger savings only via media/assets | Low–Medium | None if needed files retained | None | Yes, build config/scripts | Inspect actual Vercel artifact and remove local-server output from Vercel build only if API routing is unaffected. |
| F. Check dependencies/animation payload | `three` 20,443,175 B on disk; `lucide-react` 35,295,360 B; `@google/genai` 11,647,116 B | Not measured for deployment; application JS is 1,095,585 B | Medium | None | Potentially less JS if unused dependency confirmed | Possibly | Confirm whether `@google/genai` and duplicate Vite declarations are needed; retain used Three/Motion/GSAP/Lenis. Use bundle analysis before any removal. |
| G. Frontend media performance | Intro video 71,298,573 B; all output video bytes 176,081,715 B | No deployment-storage reduction from lazy playback alone | Low | Maintain accessible video content/metadata | Less initial media transfer with click-to-load, poster, and explicit preload policy | Yes | Keep the current conditional modal pattern; consider `preload="none"` for non-active players, an optimized poster, and CDN range/adaptive streaming. |
| H. SEO-safe assets/config | `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/logo.png`, manifest | No safe savings estimated | Low if metadata preserved | High importance; don't remove SEO assets | Neutral | Potentially | Keep schema/robots/sitemap/canonical/social metadata; verify actual Open Graph image dimensions and sitemap coverage. |
| I. Scalable low-cost layout | Vercel `dist` contains 176,081,715 B video | Not measured; depends on provider and retained deployments | Medium | Keep stable public media URLs and metadata | CDN/streaming can improve playback; test carefully | Yes | Keep app/API deployment small; move large immutable media to an appropriately priced object store/CDN, with cache and retention policy. |

## 15. Risk Assessment

| Finding | Level | Reason |
|---|---|---|
| Large Vercel media output | High storage/performance concern; actual Vercel storage unmeasured | Existing output contains about 176 MB of video. Changing hosting/URLs can affect playback and indexing. |
| `.git/objects` temporary garbage | High local-storage anomaly; cleanup action medium risk | Six files identified as Git garbage occupy 555.16 MiB. Do not manually delete them during active Git operations. |
| Historical videos in Git | Medium | Removed media remains in history. History rewrite is disruptive and not necessary to reduce current Vercel output. |
| Duplicate/unreferenced public images/video | Low–Medium | Some assets are byte-identical and not text-referenced, but may be addressed by public URL or external content. |
| `.env` in local checkout | Medium handling concern | It is ignored and not tracked, but `.vercelignore` does not explicitly list `.env`; never expose its contents and verify deployment include settings. |
| Build output has server bundle/map | Low | 47,926 B total, but confirm Vercel API and local server deployment architecture before excluding. |
| SEO image metadata mismatch | Low | `/logo.png` dimensions differ from declared Open Graph dimensions; validate social preview while preserving metadata. |

## 16. Recommended Next Steps

1. Review Vercel Dashboard storage by deployment and retention before attributing local checkout size to Vercel.
2. Verify whether `digitalmarketing.mp4` and unreferenced logo variants are linked externally or by CMS/runtime paths before removing anything.
3. Evaluate hosting the largest videos off the Vercel deployment and estimate recurring egress/storage cost before migrating.
4. Back up the repository and investigate the six `.git` temporary object files with Git-safe maintenance only after confirming no Git process is active.
5. Confirm the Vercel deployment artifact contents, including `dist/server.cjs`/map and public copies; make no changes until reviewed.
6. Preserve SEO essentials and validate the Open Graph image dimensions, sitemap scope, and social preview after any future asset changes.

## 17. Measurement Limitations

- Sizes are exact file lengths observed on the current Windows checkout, not allocated disk blocks or compressed archive sizes.
- Five loose Git objects appeared during inspection, so the final checkout and `.git` measurements use the later refreshed snapshot. Further concurrent Git activity can change those figures.
- No Vercel API/Dashboard data, remote deployment artifacts, GitHub server-side storage data, CMS/database references, or full production browser network trace was available.
- Video container metadata (duration, resolution, codecs) was not measured because no supported local media inspection utility was installed.
- Apparent unreferenced status comes from repository text/reference inspection only; it does not prove that public URLs, external pages, CMS content, or runtime-generated links never use an asset.
- No dependency installation, rebuild, media conversion, deployment, code change, Git history rewrite, or cleanup was performed.
