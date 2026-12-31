import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {publicPages,seoForPath,SITE_ORIGIN} from '../src/seo.js';
import {createTranslator} from '../src/i18n.js';
import {growthCopy,calculateProfit} from '../src/growth.js';
import {guides,templatePath} from '../src/guides.js';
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
  assert(html.includes('property="og:image" content="https://solopro.vercel.app/social/solopro-card.png"'));
  assert(html.includes('name="twitter:card" content="summary_large_image"'));
  assert(!titles.has(page.title));
  assert(!descriptions.has(page.description));
  titles.add(page.title);descriptions.add(page.description);
  for(const [,asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) await access('dist'+asset);
}
const initialHeadings={'/':'publicHero','/features':'publicFeatureHero','/pricing':'publicPlansHero','/faq':'publicFAQTitle','/resources':'publicResourcesTitle','/about':'publicAboutTitle','/contact':'publicContactTitle'};
for(const [path,key] of Object.entries(initialHeadings)) {
  const html=await read('dist/'+(path==='/'?'index':path.slice(1))+'.html');
  assert(html.includes('<h1>'+(path==='/pricing'?growthCopy('English').pricingTitle:t(key))+'</h1>'));
  assert(html.includes('href="/features"'));
  assert(html.includes('href="/app"'));
  assert(!/useragent|googlebot/i.test(html));
}
const home=await read('dist/index.html');
const calculator=await read('dist/profit-calculator.html');
assert(calculator.includes('<h1>'+growthCopy('English').calculatorTitle+'</h1>'));
assert(home.includes('href="/profit-calculator"'));
assert((await read('dist/resources.html')).includes('href="/profit-calculator"'));
const resources=await read('dist/resources.html');
for(const [path,guide] of Object.entries(guides)){
  const html=await read('dist'+path+'.html');
  assert(html.includes('<h1>'+guide.heading+'</h1>'));
  assert(resources.includes('href="'+path+'"'));
  assert(html.includes('href="/app"'));
  for(const section of guide.sections) assert(html.includes('<h2>'+section.heading+'</h2>'));
  for(const other of Object.keys(guides).filter(url=>url!==path)) assert(html.includes('href="'+other+'"'));
  if(guide.download) assert(html.includes('href="'+templatePath+'" download'));
}
assert.equal(await read('dist'+templatePath),'Date,Type,Client or vendor,Description,Category,Amount,Currency,Payment status,Reference\n');
const pricing=await read('dist/pricing.html');
for(const term of ['$0','$8.99','href="/premium"','href="/app"','7 genuinely new users']) assert(pricing.includes(term));
const social=await readFile('dist/social/solopro-card.png');
assert.equal(social.readUInt32BE(16),1200);assert.equal(social.readUInt32BE(20),630);
assert.equal(growthCopy('Italian').freeTitle,'Gratuito');
assert.equal(growthCopy('Italian').premiumTitle,'Premium');
assert.deepEqual(calculateProfit(3000,650,20),{profit:2350,reserve:470,available:1880});
assert.deepEqual(calculateProfit(100,300,50),{profit:-200,reserve:0,available:-200});
assert.deepEqual(calculateProfit(100,0,500),{profit:100,reserve:100,available:0});
assert.deepEqual(calculateProfit('','x',-5),{profit:0,reserve:0,available:0});
assert.deepEqual(calculateProfit(25.15,10.10,25),{profit:15.05,reserve:3.76,available:11.29});
assert(home.includes('rel="icon" type="image/png" sizes="96x96" href="/favicon.png"'));
assert(home.includes('rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"'));
const identity=JSON.parse(home.match(/<script[^>]*id="website-identity"[^>]*>([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(identity,{ '@context':'https://schema.org','@type':'WebSite',name:'SoloPro',alternateName:'solopro.vercel.app',url:SITE_ORIGIN+'/' });
assert(!((await read('dist/features.html')).includes('id="website-identity"')));
const png=await readFile('dist/favicon.png');
assert.equal(png.readUInt32BE(16),96);assert.equal(png.readUInt32BE(20),96);
for(const icon of ['favicon.png','apple-touch-icon.png','favicon.ico'])assert.deepEqual(await readFile('dist/'+icon),await readFile('public/'+icon));
const workspace=await read('dist/workspace.html');
assert(workspace.includes('name="robots" content="noindex,follow"'));
assert(!workspace.includes('rel="canonical"'));
assert(!workspace.includes('property="og:url"'));
assert(!workspace.includes('property="og:image"'));
assert(workspace.includes('<div id="root"></div>'));
for(const path of ['/app','/earnings','/clients','/tax','/referral','/planning','/premium','/settings','/admin','/not-a-real-page','/features.html','/constructor']) {
  assert.equal(seoForPath(path).robots,'noindex,follow');
  assert.equal(seoForPath(path).canonical,null);
}
assert.equal(seoForPath('/features/').canonical,SITE_ORIGIN+'/features');
assert.equal(seoForPath('/FEATURES').canonical,SITE_ORIGIN+'/features');
// A finite allowlist keeps existing deep links while making unknown URLs
// unmatched at the hosting layer (Vercel returns its actual 404 status).
const appRoutes = ['/app','/earnings','/clients','/tax','/referral','/planning','/premium','/settings','/admin'];
assert.equal(config.trailingSlash, false);
assert(config.redirects.some(r=>r.source==='/smart-messages'&&r.destination==='/planning'&&r.permanent));
assert(!pricing.toLowerCase().includes('smart messages'));
assert(pricing.includes('Monthly plan &amp; income goal')&&pricing.includes('Scenario forecasts &amp; CSV export'));
assert.deepEqual(config.rewrites.map(rule=>rule.source).sort(),[...expected,...appRoutes].sort());
for(const path of appRoutes) assert(config.rewrites.some(rule=>rule.source===path && rule.destination==='/workspace.html'));
assert(config.rewrites.every(rule=>!/[()*+?]/.test(rule.source)));
const routesFromApp = (await read('src/App.jsx')).matchAll(/<Route path="([^"]+)"/g);
const declaredAppPaths = [...new Set([...routesFromApp].map(match=>match[1]).filter(path=>path!=='*'))];
assert.deepEqual(declaredAppPaths.sort(),[...expected,...appRoutes].sort(),'All literal React routes are mapped');
const routeFor = url => {
  const path = new URL(url,SITE_ORIGIN).pathname.replace(/\/+$/,'').toLowerCase() || '/';
  return config.rewrites.find(rule=>rule.source===path)?.destination;
};
// Query strings and fragments are not route selectors. These are current
// referral, Supabase recovery, Stripe checkout return links.
for(const url of ['/?ref=synthetic','/#type=recovery&access_token=synthetic','/#access_token=synthetic&type=signup']) assert.equal(routeFor(url),'/index.html');
for(const url of ['/premium?checkout=success&session_id=synthetic','/premium/?checkout=cancelled','/planning','/app/','/CLIENTS']) assert.equal(routeFor(url),'/workspace.html');
assert.equal(routeFor('/features/'),'/features.html');
for(const path of ['/seo-check-nonexistent-20261228','/clients/missing','/constructor','/features/else','/api/telegram','/api/stripe-webhook','/src/main.jsx','/@vite/client','/assets/synthetic.js','/robots.txt','/sitemap.xml','/google69b85c451b4ab7e3.html','/404.html']) assert.equal(routeFor(path),undefined,path+' has no SPA rewrite');
const notFound=await read('dist/404.html');
assert(notFound.includes('name="robots" content="noindex,follow"'));
assert(notFound.includes('<h1>Page not found</h1>'));
assert(!notFound.includes('rel="canonical"'));
assert(!notFound.includes('id="root"'));
assert(notFound.includes('href="/"'));
assert(notFound.includes('href="/app"'));
for(const file of ['robots.txt','sitemap.xml','google69b85c451b4ab7e3.html','ads.txt','favicon.svg','icons.svg','404.html']) {
  assert.equal(await read('dist/'+file),await read('public/'+file),file+' unchanged');
}
console.log('PASS: '+expected.length+' distinct titles/descriptions/canonicals, public first-paint headings, calculator, three guides, CSV template and social previews, noindex workspace, all known routes & callback URLs mapped, unknown and API/static paths unmatched, custom 404, preserved sitemap/verification.');
