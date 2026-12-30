import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [mdx()],
  // Türkçe: /   İngilizce: /en/
  i18n: { defaultLocale: 'tr', locales: ['tr', 'en'] },
  vite: { plugins: [tailwindcss()] },
});
