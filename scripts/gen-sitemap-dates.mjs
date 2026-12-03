// Generates app/sitemap-dates.json: route -> last git commit date (YYYY-MM-DD)
// for every page. Never fails the build: on any error it keeps the existing file.
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'app/sitemap-dates.json';

function pages(dir, prefix) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name === 'components') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...pages(full, `${prefix}/${e.name}`));
    else if (e.name === 'page.tsx') out.push(prefix || '');
  }
  return out;
}

try {
  const routes = pages('app', '');
  const dates = {};
  for (const r of routes) {
    const file = `app/${r ? r + '/' : ''}page.tsx`;
    try {
      const d = execFileSync('git', ['log', '-1', '--format=%ad', '--date=short', '--', file], { encoding: 'utf8' }).trim();
      if (d) dates[r || '/'] = d;
    } catch { /* file not in git yet, skip */ }
  }
  if (Object.keys(dates).length === 0) throw new Error('no dates collected');
  writeFileSync(OUT, JSON.stringify(dates, null, 2) + '\n');
  console.log(`sitemap-dates: wrote ${Object.keys(dates).length} routes`);
} catch (err) {
  console.warn(`sitemap-dates: skipped (${err.message}); keeping existing ${OUT}`);
  if (!existsSync(OUT)) writeFileSync(OUT, '{}\n');
}
