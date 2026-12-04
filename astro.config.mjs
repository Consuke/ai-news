// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages の本番URL。プロジェクト名が異なる場合は環境変数 SITE_URL で上書きする。
const site = process.env.SITE_URL ?? 'https://ai-news-45v.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
