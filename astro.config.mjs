import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://roshangtm.com.np',
  integrations: [mdx(), sitemap()],
  // Addresses from the old site keep working
  redirects: {
    '/projects/bookmyfutsal-booking-engine': '/projects/bookmyfutsal',
    '/projects/xano-saas-rbac-architecture': '/projects/xano-backend',
    '/projects/neptravelblog-ai-avatar': '/projects/neptravelblog',
    '/projects/thefabgen-community-platform': '/projects/thefabgen',
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
