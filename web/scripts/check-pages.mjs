import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const local = 'http://127.0.0.1:3302';
const xml = await readFile('public/sitemap.xml', 'utf8');
const pages = Array.from(
  xml.matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => new URL(m[1]),
);
assert.ok(pages.length >= 24);
const paths = new Set(pages.map((page) => page.pathname));
for (let retry = 0; retry < 30; retry++) {
  if (
    await fetch(local).then(
      (r) => r.ok,
      () => false,
    )
  )
    break;
  await sleep(500);
}
const assets = new Set();
for (const page of pages) {
  const response = await fetch(local + page.pathname + page.search, {
    redirect: 'error',
    headers: { 'User-Agent': 'Twitterbot/1.0' },
  });
  assert.equal(response.status, 200, page.href);
  const html = await response.text();
  const head = html.split('</head>')[0];
  const lang = page.searchParams.get('lang') || 'es';
  assert.ok(head.includes('<html lang="' + lang + '"'), page.href);
  assert.ok(
    head.includes('rel="canonical" href="' + page.href + '"'),
    page.href,
  );
  assert.ok(!head.includes('noindex'), page.href);
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(image, page.href);
  assets.add(new URL(image).pathname);
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const target = new URL(href, page);
    if (target.origin === page.origin && !target.pathname.includes('.')) {
      assert.ok(paths.has(target.pathname), page.href + ' -> ' + href);
    }
  }
  for (const [, path] of html.matchAll(
    /(\/home-proposals\/news\/[\w-]+-\d+\.webp) \d+w/g,
  ))
    assets.add(path);
}
assert.ok(assets.size >= 8);
for (const path of assets) {
  const response = await fetch(local + path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get('content-type') || '', /^image\//, path);
}
console.log(pages.length, 'pages checked,', assets.size, 'images checked');
