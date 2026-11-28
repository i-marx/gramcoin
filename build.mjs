// Build gramcoin.io: static multi-page site in dist/, plus a single-file click-through preview.
// Usage: node build.mjs [--refresh]   (--refresh pulls a new price snapshot)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pages, NAV, CURRENCIES, REVIEWED } from './src/pages.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const SITE = 'https://gramcoin.io';
const CUR = CURRENCIES.map(x => x.c);
const snapFile = path.join(ROOT, 'snapshot.json');

function fetchSnapshot() {
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=the-open-network&vs_currencies=${CUR.join(',')}&include_24hr_change=true&include_last_updated_at=true`;
  const q = JSON.parse(execFileSync('curl', ['-sS', '-m', '20', url], { encoding: 'utf8' }))['the-open-network'];
  if (!q || !(q.usd > 0.01 && q.usd < 1000)) throw new Error('snapshot failed sanity check');
  const rates = {}, chg = {};
  for (const c of CUR) { rates[c] = q[c]; chg[c] = q[c + '_24h_change']; }
  return { ts: q.last_updated_at, rates, chg };
}
if (process.argv.includes('--refresh') || !fs.existsSync(snapFile)) fs.writeFileSync(snapFile, JSON.stringify(fetchSnapshot(), null, 1));
const SNAP = JSON.parse(fs.readFileSync(snapFile, 'utf8'));

/* formatting, mirrored in src/site.js */
const digits = v => v >= 1000 ? 0 : v >= 1 ? 2 : v >= 0.01 ? 4 : 6;
const money = (v, c, fixed) => { const d = fixed ?? digits(Math.abs(v)); return new Intl.NumberFormat('en', { style: 'currency', currency: c.toUpperCase(), minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }).format(v); };
const gram = v => new Intl.NumberFormat('en', { maximumFractionDigits: v >= 100 ? 2 : 4 }).format(v) + ' GRAM';
const stampText = ts => { const d = new Date(ts * 1000); const m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]; const p = n => String(n).padStart(2, '0'); const yr = d.getUTCFullYear() === new Date().getUTCFullYear() ? '' : ' ' + d.getUTCFullYear(); return `${d.getUTCDate()} ${m}${yr}, ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const nameOf = c => CURRENCIES.find(x => x.c === c).plural;

const COIN = `<img class="coin" src="/assets/gram.svg" alt="Gram logo" width="28" height="28">`;
const ARROW = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;
const h = {
  arrow: ARROW,
  coin: COIN,
  price: c => `<span class="num" data-price="${c}">${money(SNAP.rates[c], c)}</span>`,
  chg: c => { const v = SNAP.chg[c]; return `<span class="chg${v < 0 ? ' down' : ''}" data-chg="${c}">${v >= 0 ? '+' : ''}${v.toFixed(2)}% 24h</span>`; },
  g2c: (a, c) => `<span class="num" data-g2c="${a}" data-cur="${c}">${money(a * SNAP.rates[c], c)}</span>`,
  c2g: (a, c) => `<span class="num" data-c2g="${a}" data-cur="${c}">${gram(a / SNAP.rates[c])}</span>`,
  stamp: () => `<p class="stamp" data-stamp><span class="dot"></span>Snapshot, ${stampText(SNAP.ts)}</p>`,
  stampInline: () => `<span class="small muted">Price data by CoinGecko.</span>`,
  converter: (cur, id) => `
<div class="conv" data-converter data-dir="g2c" role="group" aria-label="Gram converter">
  <div class="row">
    <div><label for="amt-${id}" data-amt-label>Amount in GRAM</label><input id="amt-${id}" data-amt inputmode="decimal" autocomplete="off" value="100"></div>
    <button type="button" class="swap" data-swap aria-label="Swap direction" title="Swap direction">&#8646;</button>
    <div><label for="cur-${id}">Currency</label><select id="cur-${id}" data-cur-select>${CURRENCIES.map(x => `<option value="${x.c}"${x.c === cur ? ' selected' : ''}>${x.c.toUpperCase()}, ${x.name}</option>`).join('')}</select></div>
  </div>
  <p class="out" data-out aria-live="polite">${gram(100)} is about <strong>${money(100 * SNAP.rates[cur], cur)}</strong></p>
</div>`,
  instrument: (cur, id) => { const alt = cur === 'usd' ? 'eur' : 'usd'; return `
<div class="inst${id === 'home' ? ' enter-r' : ''}" id="converter">
  <div class="in">
    <div class="row1"><span class="coinname">${COIN}Gram<i>GRAM</i></span>${h.stamp()}</div>
    <span class="lbl" style="display:block;margin-top:22px">1 Gram in ${cur.toUpperCase()}</span>
    <div class="big" style="margin-top:12px">${h.price(cur)}${h.chg(cur)}</div>
    <div class="alt">${h.price(alt)} in ${nameOf(alt)}</div>
  </div>
  <div class="scale"><canvas data-scale="${cur}" aria-hidden="true"></canvas></div><div class="needle" aria-hidden="true"></div>
  ${h.converter(cur, id)}
  <p class="credit">Price data by <a href="https://www.coingecko.com/en/coins/toncoin" rel="noopener">CoinGecko</a>. A market average, not an offer.</p>
</div>`; },
};

const MARK = `<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M9.2 8.6a3.8 3.8 0 1 1 7.6 0" fill="none" stroke="#a9ccff" stroke-width="1.8" stroke-linecap="round"/><path d="M6.6 9.8h12.8l2.4 12.4H4.2z" fill="#3d8bff"/></svg>`;
const isCur = (cur, p) => cur.startsWith(p);
const header = cur => `
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/" aria-label="Gram Coin, home">Gram Coin</a>
  <button class="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button>
  <nav class="nav" id="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${p}"${isCur(cur, p) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="btn sm" href="/convert/">Convert Gram</a></nav>
</div></header>`;
const footer = `
<footer class="foot"><div class="wrap">
  <div class="close">
    <h2>Whether and when is your call. <em class="gold">What and how is ours.</em></h2>
    <a class="btn" href="/convert/">Convert Gram${ARROW}</a>
  </div>
  <div class="cols">
    <div><p>A plain guide to Gram: the live price, a converter and the checks that keep you away from fakes.</p>
    <p>Price data by <a href="https://www.coingecko.com/en/coins/toncoin" rel="noopener">CoinGecko</a>.</p></div>
    <div><h3>Guides</h3><ul>${NAV.map(([p, t]) => `<li><a href="${p}">${t}</a></li>`).join('')}</ul></div>
    <div><h3>Site</h3><ul><li><a href="/">Gram price</a></li><li><a href="/convert/">Converter</a></li><li><a href="/about/">About and disclosure</a></li></ul>
    <p class="fine">Independent site. Not affiliated with Telegram or the TON Foundation. Not financial advice.</p></div>
  </div>
  <div class="wordmark" aria-hidden="true">Gram Coin</div>
</div></footer>`;

const slugify = s => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function mainHtml(pg) {
  if (pg.kind === 'home') return pg.body;
  const crumb = `<p class="crumb"><a href="/">gramcoin.io</a> / ${pg.parent ? `<a href="${pg.parent[0]}">${pg.parent[1]}</a> / ` : ''}${pg.crumb}</p>`;
  const toc = [];
  const body = pg.body.replace(/<h2>(.*?)<\/h2>/g, (m, t) => { const id = 's-' + slugify(t); toc.push([id, t.replace(/<[^>]+>/g, '')]); return `<h2 id="${id}">${t}</h2>`; });
  const src = pg.sources ? `<div class="sources"><h2>Sources</h2><ul>${pg.sources.map(([t, u]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>${pg.note ? `<p>${pg.note}</p>` : ''}<p>Last checked ${REVIEWED}.</p></div>` : `<div class="sources"><p style="margin:0">Last checked ${REVIEWED}.</p></div>`;
  const rail = `<aside class="rail">
    <div class="box"><span class="coinname">${COIN}Gram<i>GRAM</i></span><span class="lbl" style="display:block;margin-top:16px">1 Gram right now</span>${h.price('eur')}<p class="alt">${h.price('usd')} in US dollars</p><a class="link" href="/convert/"><span>Open the converter</span>${ARROW}</a></div>
    ${toc.length > 1 ? `<nav aria-label="On this page"><span class="lbl" style="display:block;margin-bottom:12px">On this page</span>${toc.map(([id, t]) => `<a href="#${id}" data-toc>${t}</a>`).join('')}</nav>` : ''}
  </aside>`;
  return `<header class="phead"><canvas class="gl" data-guilloche data-small aria-hidden="true"></canvas><div class="wrap">${crumb}<h1>${pg.h1}</h1></div></header>
<article class="article"><div class="wrap"><div class="prose">${body}${src}</div>${rail}</div></article>`;
}

const ISO_REVIEWED = '2026-11-28', ISO_PUBLISHED = '2026-11-27';
function jsonld(pg) {
  const strip = s => s.replace(/<[^>]+>/g, '');
  const out = [];
  const org = { '@type': 'Organization', name: 'Gram Coin', url: SITE + '/' };
  if (pg.kind === 'home') out.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Gram Coin', alternateName: 'gramcoin.io', url: SITE + '/', description: pg.desc, publisher: org });
  else if (pg.crumb && pg.path !== '/404.html') {
    const items = [['Gram Coin', SITE + '/']];
    if (pg.parent) items.push([pg.parent[1], SITE + pg.parent[0]]);
    items.push([pg.crumb, SITE + pg.path]);
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
    if (pg.sources && !pg.path.startsWith('/convert/')) out.push({ '@context': 'https://schema.org', '@type': 'Article', headline: strip(pg.h1), description: pg.desc, datePublished: ISO_PUBLISHED, dateModified: ISO_REVIEWED, author: org, publisher: org, mainEntityOfPage: SITE + pg.path, image: SITE + '/assets/share.jpg' });
  }
  if (pg.faq) out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pg.faq.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  return out.map(d => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n');
}

const FONTS = [
  ['Instrument Serif', '400', 'normal', 'InstrumentSerif-400-normal.woff2'],
  ['Instrument Serif', '400', 'italic', 'InstrumentSerif-400-italic.woff2'],
  ['Instrument Sans', '400 700', 'normal', 'InstrumentSans-400_700-normal.woff2'],
  ['DM Mono', '400', 'normal', 'DMMono-400-normal.woff2'],
  ['DM Mono', '500', 'normal', 'DMMono-500-normal.woff2'],
];
const fontCss = inline => FONTS.map(([fam, w, st, f]) => `@font-face{font-family:"${fam}";font-style:${st};font-weight:${w};font-display:swap;src:url(${inline ? 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'src/fonts', f)).toString('base64') : '/assets/fonts/' + f}) format("woff2")}`).join('\n');

const head = (pg, css) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.desc)}">
<link rel="canonical" href="${SITE}${pg.path}">
<meta property="og:type" content="${pg.kind === 'home' ? 'website' : 'article'}">
<meta property="og:site_name" content="Gram Coin">
<meta property="og:title" content="${esc(pg.title)}">
<meta property="og:description" content="${esc(pg.desc)}">
<meta property="og:url" content="${SITE}${pg.path}">
<meta property="og:image" content="${SITE}/assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#060a13">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/InstrumentSerif-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/InstrumentSans-400_700-normal.woff2" as="font" type="font/woff2" crossorigin>
${css}`;

const cssSrc = fs.readFileSync(path.join(ROOT, 'src/site.css'), 'utf8');
const css = cssSrc.replace('/*__FONTS__*/', fontCss(false));
const js = fs.readFileSync(path.join(ROOT, 'src/site.js'), 'utf8')
  .replace('/*__SNAPSHOT__*/ null', JSON.stringify(SNAP))
  .replace('/*__CURRENCIES__*/ []', JSON.stringify(CUR));

const all = pages(h);
const dist = path.join(ROOT, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets/fonts'), { recursive: true });
fs.writeFileSync(path.join(dist, 'assets/site.css'), css);
fs.writeFileSync(path.join(dist, 'assets/site.js'), js);
fs.copyFileSync(path.join(ROOT, 'src/gram-badge.svg'), path.join(dist, 'assets/gram.svg'));
if (fs.existsSync(path.join(ROOT, 'src/share.jpg'))) fs.copyFileSync(path.join(ROOT, 'src/share.jpg'), path.join(dist, 'assets/share.jpg'));
for (const [, , , f] of FONTS) fs.copyFileSync(path.join(ROOT, 'src/fonts', f), path.join(dist, 'assets/fonts', f));

const shell = (pg, cur) => `<!DOCTYPE html>
<html lang="en">
<head>
${head(pg, '<link rel="stylesheet" href="/assets/site.css">')}
${jsonld(pg)}
</head>
<body>
${header(cur)}
<main id="main">${mainHtml(pg)}</main>
${footer}
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
for (const pg of all) {
  const dir = path.join(dist, pg.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), shell(pg, pg.path));
}
const nf = { path: '/404.html', kind: 'article', title: 'Page not found | Gram Coin', desc: 'This page does not exist.', crumb: 'Not found', h1: 'This page does not exist.', body: `<p class="answer">The address may be mistyped, or the page may have moved.</p><p style="margin-top:28px"><a class="btn" href="/">Go to the Gram price${ARROW}</a></p>` };
fs.writeFileSync(path.join(dist, '404.html'), shell(nf, '/404').replace(/<link rel="canonical"[^>]+>\n/, '').replace('index,follow,max-image-preview:large', 'noindex'));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(p => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'CNAME'), 'gramcoin.io\n');
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
fs.writeFileSync(path.join(dist, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26"><rect width="26" height="26" rx="6" fill="#060a13"/><path d="M9.2 8.6a3.8 3.8 0 1 1 7.6 0" fill="none" stroke="#a9ccff" stroke-width="1.8" stroke-linecap="round"/><path d="M6.6 9.8h12.8l2.4 12.4H4.2z" fill="#3d8bff"/></svg>\n`);

const BADGE_URI = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'src/gram-badge.svg')).toString('base64');
/* ---------- single-file preview: every page in one document, routed on the hash ---------- */
const slugOf = Object.fromEntries(all.map(p => [p.path, p.slug]));
const router = `
(function(){
  var MAP=${JSON.stringify(slugOf)};
  var main=document.getElementById('main'),shown=null;
  function show(){
    var slug=(location.hash||'#home').slice(1);
    var t=document.getElementById('p-'+slug);
    if(!t){ if(shown) return; t=document.getElementById('p-home'); slug='home'; }
    if(shown===slug) return; shown=slug;
    main.innerHTML=t.innerHTML;
    document.title=t.getAttribute('data-title');
    var path=t.getAttribute('data-path');
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'),function(a){
      var p=a.getAttribute('href');
      if(!a.classList.contains('btn')&&path.indexOf(p)===0)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    window.scrollTo(0,0);
    if(window.GRAM){window.GRAM.bind();if(window.GRAM.fx)window.GRAM.fx();}
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="/"]');
    if(!a)return;
    var slug=MAP[a.getAttribute('href')];
    if(!slug)return;
    e.preventDefault();
    if(location.hash==='#'+slug){shown=null;show();}else location.hash=slug;
  });
  window.addEventListener('hashchange',show);
  show();
})();`;
const preview = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<title>gramcoin.io preview</title>
<style>${cssSrc.replace('/*__FONTS__*/', fontCss(true))}</style>
</head>
<body>
${header('/')}
<main id="main"></main>
${footer}
<div class="previewbar">Private preview. Prices are a snapshot here; they load live on the real site.</div>
${all.map(p => `<template id="p-${p.slug}" data-path="${p.path}" data-title="${esc(p.title)}">${mainHtml(p)}</template>`).join('\n').split('/assets/gram.svg').join(BADGE_URI)}
<script>${router}</script>
<script>${js}</script>
</body>
</html>
`;
fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'preview/index.html'), preview);

console.log(`built ${all.length} pages + 404, snapshot ${stampText(SNAP.ts)}, usd ${SNAP.rates.usd}, eur ${SNAP.rates.eur}, preview ${(preview.length / 1024).toFixed(0)} KB`);
