// 記事とデータファイルの整合性チェック（ビルド前に実行）。
// - ファイル名が YYYY-MM-DD-<company>-<slug>.md 形式か
// - frontmatter の date / company がファイル名と一致するか
// - 出典URLが記事間で重複していないか（同じ発表の二重掲載防止）
// - data/seen.json / data/sources.json が正しいJSONか、記事の出典がseen.jsonに記録されているか
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const newsDir = join(root, 'src/content/news');
const errors = [];
const warnings = [];

const sources = JSON.parse(readFileSync(join(root, 'data/sources.json'), 'utf8'));
const companyIds = new Set(sources.companies.map((c) => c.id));
const seen = JSON.parse(readFileSync(join(root, 'data/seen.json'), 'utf8'));
if (!Array.isArray(seen.items)) errors.push('data/seen.json: items must be an array');
const seenUrls = new Set();
for (const it of seen.items ?? []) {
  if (!it.url) errors.push(`data/seen.json: item without url: ${JSON.stringify(it)}`);
  if (seenUrls.has(it.url)) errors.push(`data/seen.json: duplicate url ${it.url}`);
  seenUrls.add(it.url);
}

const files = readdirSync(newsDir, { recursive: true }).filter((f) => String(f).endsWith('.md'));
const urlOwner = new Map();
const nameRe = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+)-[a-z0-9-]+\.md$/;

for (const rel of files) {
  const file = String(rel);
  const base = file.split('/').pop();
  const text = readFileSync(join(newsDir, file), 'utf8');
  const m = base.match(nameRe);
  if (!m) { errors.push(`${file}: file name must be YYYY-MM-DD-<company>-<slug>.md (lowercase ascii)`); continue; }
  const [, fdate, fcompany] = m;
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { errors.push(`${file}: missing frontmatter`); continue; }
  const front = fm[1];
  const date = front.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
  const company = front.match(/^company:\s*['"]?([a-z0-9]+)/m)?.[1];
  if (date !== fdate) errors.push(`${file}: date (${date}) does not match file name (${fdate})`);
  if (company !== fcompany) errors.push(`${file}: company (${company}) does not match file name (${fcompany})`);
  if (!companyIds.has(company)) errors.push(`${file}: unknown company "${company}" (add it to data/sources.json)`);
  const body = text.slice(fm[0].length).trim();
  if (body.length < 80) errors.push(`${file}: body is too short`);
  const urls = [...front.matchAll(/url:\s*['"]?(https?:\/\/[^\s'"]+)/g)].map((x) => x[1]);
  if (urls.length === 0) errors.push(`${file}: no source url`);
  for (const u of urls) {
    if (urlOwner.has(u)) errors.push(`${file}: source url already used by ${urlOwner.get(u)}: ${u}`);
    urlOwner.set(u, file);
    if (!seenUrls.has(u)) warnings.push(`${file}: source url not recorded in data/seen.json: ${u}`);
  }
}

for (const w of warnings) console.warn(`warn: ${w}`);
for (const e of errors) console.error(`error: ${e}`);
console.log(`checked ${files.length} articles, ${seenUrls.size} seen urls: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
