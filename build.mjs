// Builds Workout Quest from src/ into three outputs:
//   dist/         the website for GitHub Pages: pixel font built in, offline cache, "new version" prompt
//   dist-claude/  the Claude artifact: one self-contained index.html
//   dist-test/    the website plus a test hook (window.__wq) that the unit tests call
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const jsFiles = readdirSync(new URL('./src/js/', import.meta.url)).filter(f => f.endsWith('.js')).sort();
const modules = jsFiles.map(f => read('./src/js/' + f)).join('');
const assemble = extraJs =>
  read('./src/shell.html')
    .replace(/\/\*@css (.+?)\*\//g, (_, f) => read('./src/css/' + f).replace(/\n$/, ''))
    .replace('/*@js*/', () => "{\n'use strict';\n" + modules + extraJs + '}');

// Claude artifact: exactly the assembled page, fonts from Google Fonts.
const claude = assemble('');

// Website: swap the Google Fonts link for an embedded font and add home-screen and offline support.
const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jersey+15&display=swap" rel="stylesheet">
<style>`;
const font = readFileSync(new URL('./site/fonts/jersey-15-latin-400-normal.woff2', import.meta.url)).toString('base64');
const SITE_HEAD = `<meta name="description" content="A pixel-art workout tracker with a gym buddy who lifts with you.">
<meta name="theme-color" content="#74C3FF">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Workout Quest">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<style>
/* Jersey 15 by Sarah Cadigan-Fried, SIL Open Font License 1.1 (fonts/OFL.txt), built in so the app works offline */
@font-face{font-family:'Jersey 15';font-style:normal;font-weight:400;font-display:block;src:url(data:font/woff2;base64,${font}) format('woff2')}`;
// Registers the offline cache, checks for a new version whenever the app comes back to the
// foreground, and shows a "tap to refresh" button once the new version is ready.
const SITE_TAIL = `<script>
if('serviceWorker' in navigator&&isSecureContext&&/^https?:$/.test(location.protocol)){addEventListener('load',()=>{
 const had=!!navigator.serviceWorker.controller;
 const ask=()=>{if(document.getElementById('upd'))return;const b=document.createElement('button');b.id='upd';b.type='button';b.className='upd';b.textContent='New version ready · Tap to refresh';b.onclick=()=>location.reload();document.body.appendChild(b)};
 navigator.serviceWorker.register('sw.js').then(reg=>{
  reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='activated'&&had)ask()})});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{})});
 }).catch(()=>{});
})}
</script>
</body>`;
const toSite = html => {
  if (!html.includes(FONT_LINKS)) throw new Error('font links not found in src/shell.html');
  return html.replace(FONT_LINKS, () => SITE_HEAD).replace('</body>', () => SITE_TAIL);
};
const site = toSite(claude);

// Test build: the website plus a handle on the pure logic, for tests/unit.
const TEST_HOOK = `window.__wq={EX,SPLITS,ROLES,WEEKS,genPlan,rx,cands,normPlan,normSetup,normCustom,applyCustom,suggest,plateText,wStr,
 parse:s=>normP(s),restSecs,csvOut,setProfile:p=>{S.profile=normP(p);render()}};\n`;
const test = toSite(assemble(TEST_HOOK));

const version = createHash('sha256').update(site).digest('hex').slice(0, 10);
const sw = read('./site/sw.js').replace('__VERSION__', version);

const out = (dir, files) => {
  rmSync(new URL(dir, import.meta.url), { recursive: true, force: true });
  mkdirSync(new URL(dir, import.meta.url), { recursive: true });
  for (const [name, body] of Object.entries(files)) writeFileSync(new URL(dir + name, import.meta.url), body);
};
const assets = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const copyAssets = dir => assets.forEach(a => copyFileSync(new URL('./site/' + a, import.meta.url), new URL(dir + a, import.meta.url)));

out('./dist/', { 'index.html': site, 'sw.js': sw, '.nojekyll': '' }); copyAssets('./dist/');
out('./dist-test/', { 'index.html': test }); copyAssets('./dist-test/');
out('./dist-claude/', { 'index.html': claude });
console.log(`built ${jsFiles.length} modules · website ${(site.length / 1024).toFixed(0)} KB · version ${version}`);
