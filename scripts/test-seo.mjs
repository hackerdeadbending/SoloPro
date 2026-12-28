import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {publicPages,seoForPath,SITE_ORIGIN} from '../src/seo.js';
import {createTranslator} from '../src/i18n.js';
const t=createTranslator('English');
const read = file=>readFile(file,'utf8');
const config=JSON.parse(await read('vercel.json'));
const sitemap=await read('dist/sitemap.xml');
const expected=Object.keys(publicPages);
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),expected.map(path=>SITE_ORIGIN+path));
const titles=new Set(), descriptions=new Set();
for (const path of expected) {
  const page=seoForPath(path);
  const local=(path==='/' ? 'index' : path.slice(1))+'.html';
  const html=await read('dist/'+local);
  assert.equal((html.match(/<title>/g)||[]).length,1);
  assert.equal((html.match(/name="description"/g)||[]).length,1);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert(html.includes('href="'+page.canonical+'"'));
  assert(html.includes('name="robots" content="index,follow"'));
  assert(html.includes('name="google-site-verification" content="rdq4g49LP1gsseZr4aKetYDsH8ZraK7GdXllO5AXKms"'));
  assert(config.rewrites.some(rule=>rule.source===path && rule.destination==='/'+local));
  assert(!titles.has(page.title));
  assert(!descriptions.has(page.description));
  titles.add(page.title);descriptions.add(page.description);
  for(const [,asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) await access('dist'+asset);
}
const initialHeadings={'/':'publicHero','/features':'publicFeatureHero','/pricing':'publicPlansHero','/faq':'publicFAQTitle','/resources':'publicResourcesTitle','/about':'publicAboutTitle','/contact':'publicContactTitle'};
for(const [path,key] of Object.entries(initialHeadings)) {
  const html=await read('dist/'+(path==='/'?'index':path.slice(1))+'.html');
  assert(html.includes('<h1>'+t(key)+'</h1>'));
  assert(html.includes('href="/features"'));
  assert(html.includes('href="/app"'));
  assert(!/useragent|googlebot/i.test(html));
}
const workspace=await read('dist/workspace.html');
assert(workspace.includes('name="robots" content="noindex,follow"'));
assert(!workspace.includes('rel="canonical"'));
assert(!workspace.includes('property="og:url"'));
assert(workspace.includes('<div id="root"></div>'));
for(const path of ['/app','/earnings','/clients','/tax','/referral','/smart-messages','/premium','/settings','/admin','/not-a-real-page','/features.html','/constructor']) {
  assert.equal(seoForPath(path).robots,'noindex,follow');
  assert.equal(seoForPath(path).canonical,null);
}
assert.equal(seoForPath('/features/').canonical,SITE_ORIGIN+'/features');
assert.equal(seoForPath('/FEATURES').canonical,SITE_ORIGIN+'/features');
assert.equal(config.rewrites.at(-1).destination,'/workspace.html');
const excluded=new RegExp('^'+config.rewrites.at(-1).source+'$');
assert(!excluded.test('/api/telegram'));
assert(!excluded.test('/src/main.jsx'));
assert(!excluded.test('/@vite/client'));
for(const file of ['robots.txt','sitemap.xml','google69b85c451b4ab7e3.html','ads.txt','favicon.svg','icons.svg']) {
  assert.equal(await read('dist/'+file),await read('public/'+file),file+' unchanged');
}
console.log('PASS: 10 distinct titles/descriptions/canonicals, 7 visible initial headings, noindex workspace, assets/API exclusions, preserved sitemap/verification.');
