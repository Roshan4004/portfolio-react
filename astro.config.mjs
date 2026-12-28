import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://roshangtm.com.np',
  integrations: [mdx(), sitemap()],
  // file: projects/thefabgen.html, so links open without an extra redirect. always: styles inside the page, so it shows sooner
  build: { format: 'file', inlineStylesheets: 'always' },
  // Addresses from the old site keep working
  redirects: {
    '/projects/bookmyfutsal-booking-engine': '/projects/bookmyfutsal',
    '/projects/xano-saas-rbac-architecture': '/projects/xano-backend',
    '/projects/neptravelblog-ai-avatar': '/projects/neptravelblog',
    '/projects/thefabgen-community-platform': '/projects/thefabgen',
    '/projects/django-vendor-management-system': '/#projects',
    '/projects/drive-viewer-pdf-streaming': '/#projects',
    '/projects': '/#projects',
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
