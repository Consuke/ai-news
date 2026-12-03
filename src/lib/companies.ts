import sources from '../../data/sources.json';

export type Company = (typeof sources.companies)[number];

export const companies: Company[] = sources.companies;
export const companyIds = companies.map((c) => c.id) as [string, ...string[]];

export function companyName(id: string): string {
  return companies.find((c) => c.id === id)?.name ?? id;
}

export const categories = {
  'model-release': 'モデル発表',
  'open-weights': 'オープンモデル',
  api: 'API・開発者',
  pricing: '価格・提供条件',
  product: '製品・機能',
  research: '研究',
  partnership: '提携・事業',
  policy: '安全性・ポリシー',
} as const;

export type Category = keyof typeof categories;
export const categoryIds = Object.keys(categories) as [Category, ...Category[]];
