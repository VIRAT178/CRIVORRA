import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import type {SeoHeadProps} from './src/components/common/SeoHead';
import {
  ABOUT_SEO,
  CONTACT_SEO,
  QUESTIONS_SEO,
  SERVICES_SEO,
  SEO_SERVICES_SEO,
} from './src/seo/routes';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applySeoToHtml(html: string, seo: SeoHeadProps): string {
  const escapedTitle = escapeHtmlAttr(seo.title);
  const escapedDesc = escapeHtmlAttr(seo.description);
  const escapedUrl = escapeHtmlAttr(seo.canonicalUrl);
  const escapedOgTitle = escapeHtmlAttr(seo.ogTitle ?? seo.title);
  const escapedOgDesc = escapeHtmlAttr(seo.ogDescription ?? seo.description);
  const escapedOgUrl = escapeHtmlAttr(seo.ogUrl ?? seo.canonicalUrl);
  const escapedTwitterTitle = escapeHtmlAttr(seo.twitterTitle ?? seo.title);
  const escapedTwitterDesc = escapeHtmlAttr(
    seo.twitterDescription ?? seo.description,
  );

  return html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="description" content="${escapedDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      () => `<link rel="canonical" href="${escapedUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:title" content="${escapedOgTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:description" content="${escapedOgDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      () => `<meta property="og:url" content="${escapedOgUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="twitter:title" content="${escapedTwitterTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      () =>
        `<meta name="twitter:description" content="${escapedTwitterDesc}" />`,
    );
}

/** Emits route-specific static HTML files so crawlers (WhatsApp, social, search) receive accurate meta tags without JS. */
function staticRouteHtmlPlugin(): Plugin {
  return {
    name: 'static-route-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const staticRoutes: Array<{dir: string; seo: SeoHeadProps}> = [
        {dir: 'about', seo: ABOUT_SEO},
        {dir: 'services', seo: SERVICES_SEO},
        {dir: 'questions', seo: QUESTIONS_SEO},
        {dir: 'contact', seo: CONTACT_SEO},
        {dir: path.join('services', 'seo'), seo: SEO_SERVICES_SEO},
      ];

      for (const route of staticRoutes) {
        const targetDir = path.join(distDir, route.dir);
        fs.mkdirSync(targetDir, {recursive: true});
        fs.writeFileSync(
          path.join(targetDir, 'index.html'),
          applySeoToHtml(baseHtml, route.seo),
          'utf-8',
        );
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), staticRouteHtmlPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
