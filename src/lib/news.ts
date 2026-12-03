import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'news'>;

export async function getAllNews(): Promise<NewsEntry[]> {
  const items = await getCollection('news');
  return items.sort((a, b) => {
    const d = b.data.date.getTime() - a.data.date.getTime();
    return d !== 0 ? d : b.id.localeCompare(a.id);
  });
}

const fmt = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'short',
});

export function formatDate(d: Date): string {
  return fmt.format(d);
}

export function dateKey(d: Date): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(d);
}

export function groupByDate(items: NewsEntry[]): [string, NewsEntry[]][] {
  const map = new Map<string, NewsEntry[]>();
  for (const it of items) {
    const k = dateKey(it.data.date);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(it);
  }
  return [...map.entries()];
}
