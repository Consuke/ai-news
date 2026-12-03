import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllNews } from '../lib/news';
import { companyName } from '../lib/companies';

export async function GET(context: APIContext) {
  const items = (await getAllNews()).slice(0, 50);
  return rss({
    title: 'AI News Watch',
    description: '主要AI企業の公式発表をもとにした生成AIの最新ニュース',
    site: context.site!,
    items: items.map((n) => ({
      title: `[${companyName(n.data.company)}] ${n.data.title}`,
      pubDate: n.data.date,
      description: n.data.summary,
      link: `/news/${n.id}/`,
      categories: [n.data.category, ...n.data.tags],
    })),
    customData: '<language>ja</language>',
  });
}
