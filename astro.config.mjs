import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://roshangtm.com.np',
  integrations: [sitemap()],
  // Addresses from the old site keep working
  redirects: { '/projects/bookmyfutsal-booking-engine': '/projects/bookmyfutsal' },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
