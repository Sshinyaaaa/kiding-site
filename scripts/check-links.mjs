// Crawls the served build and checks every internal link and #anchor.
// Usage: npm run preview, then npm run check:links [start URL]
const start = new URL(process.argv[2] ?? 'http://localhost:4321/kiding-site/');
const base = start.pathname;
const pages = new Map();
const problems = [];
let checked = 0;

async function load(path) {
  if (!pages.has(path)) {
    const res = await fetch(new URL(path, start), { redirect: 'manual' });
    const html = res.ok ? await res.text() : '';
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    pages.set(path, { status: res.status, html, ids });
  }
  return pages.get(path);
}

const queue = [base, `${base}search/`, `${base}404.html`];
const seen = new Set(queue);
while (queue.length) {
  const from = queue.shift();
  const page = await load(from);
  // The 404 page itself is served with status 404.
  if (page.status !== 200 && !from.endsWith('404.html')) continue;
  for (const [slot] of page.html.matchAll(/\[(?:WRITE|CHECK):[^\]]*\]?/g)) problems.push(`${from}: unfilled slot ${slot.slice(0, 60)}`);
  for (const [, raw] of page.html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const link = new URL(raw, new URL(from, start));
    if (link.origin !== start.origin) continue;
    checked++;
    if (!link.pathname.startsWith(base)) { problems.push(`${from}: ${raw} is outside the base path`); continue; }
    const target = await load(link.pathname);
    if (target.status !== 200) problems.push(`${from}: ${raw} returns ${target.status}`);
    else if (link.hash && !target.ids.has(decodeURIComponent(link.hash.slice(1)))) problems.push(`${from}: ${raw} has no matching id`);
    if (link.pathname.endsWith('/') && !seen.has(link.pathname)) { seen.add(link.pathname); queue.push(link.pathname); }
  }
}

console.log(`${seen.size} pages, ${checked} internal links checked, ${problems.length} problems`);
console.log([...new Set(problems)].join('\n'));
process.exit(problems.length ? 1 : 0);
