// Run after Vite emits the original SPA shell. Every public URL receives its
// own metadata; any other route keeps the same JS application with noindex.
import {readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {publicPages, seoForPath} from '../src/seo.js';
import {createTranslator} from '../src/i18n.js';
import {growthCopy} from '../src/growth.js';
import {guides,templatePath} from '../src/guides.js';
import {plannerCopy} from '../src/planner-copy.js';

const output = resolve(process.argv[2] || 'dist');
const original = await readFile(join(output, 'index.html'), 'utf8');
const t = createTranslator('English');
const g = growthCopy('English');
const plan = plannerCopy('English');
const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const tr = key => escape(t(key));
const p = key => '<p>' + tr(key) + '</p>';
const h2 = key => '<h2>' + tr(key) + '</h2>';
const heading = key => '<h1>' + tr(key) + '</h1>';
const card = (title, body) => '<article><h3>' + tr(title) + '</h3>' + p(body) + '</article>';
const features = ['Income','Expense','Profit','Tax','Clients','Reports'].map(key => card('public'+key, 'public'+key+'Text')).join('');
const link = (path, text) => '<a href="' + path + '">' + tr(text) + '</a>';
const growthLink = (path,text) => '<a href="' + path + '">' + escape(text) + '</a>';
const gp = text => '<p>' + escape(text) + '</p>';
const gh2 = text => '<h2>' + escape(text) + '</h2>';
const gheading = text => '<h1>' + escape(text) + '</h1>';
const nav = '<nav aria-label="Public pages">' + [['/','backToSoloPro'],['/features','publicFeatures'],['/pricing','publicPricing'],['/faq','publicFAQ'],['/resources','publicResources'],['/about','publicAbout'],['/contact','publicContact'],['/privacy','publicPrivacy'],['/terms','publicTerms'],['/cookies','publicCookies'],['/app','publicTry']].map(([path,key]) => link(path,key)) .join(' · ') + ' · ' + growthLink('/profit-calculator',g.calculator) + '</nav>';

// This visible first-paint content is generated from the same translation
// strings already shown by the corresponding public React page. Everyone
// receives it (no user-agent detection). The existing React createRoot
// replaces it normally, including signed-in users and localized visitors.
const initialContent = {
  '/': heading('publicHero') + p('publicHeroText') + gp(g.noAccount) + gh2(g.exampleLabel) + gp(g.example + ': ' + g.revenue + ' $3,000; ' + g.expenses + ' $650; ' + g.profitBefore + ' $2,350.') + gp(g.formula) + growthLink('/profit-calculator',g.calculatorLink) + h2('publicEverything') + p('publicEveryday') + features + h2('publicBuilt') + p('publicBuilt1') + p('publicBuilt2') + p('publicDisclaimer'),
  '/features': heading('publicFeatureHero') + p('publicFeatureIntro') + features + h2('publicWorkflow') + p('publicWorkflowText') + p('publicWorkflowEnd'),
  '/pricing': gheading(g.pricingTitle) + gp(g.pricingLead) + gh2(g.freeTitle + ' — $0') + gp(g.freePlanText) + '<ul>' + ['publicIncome','publicExpense','publicProfit','publicTax','publicClients','publicReports'].map(k=>'<li>'+tr(k)+'</li>').join('') + '<li>'+escape(plan.free)+'</li></ul>' + growthLink('/app',g.freeCTA) + gh2(g.premiumTitle+' — $8.99 USD '+g.perMonth) + gp(g.premiumPlanText) + '<ul>' + ['advancedAnalytics','clientIntelligence','taxAssistant','allStylesUnlocked','noAds'].map(k=>'<li>'+tr(k)+'</li>').join('') + '<li>'+escape(plan.premium)+'</li></ul>' + growthLink('/premium',g.premiumCTA) + gp(g.pricingNote) + gh2(g.referralTitle) + gp(g.referralDetails) + growthLink('/referral',g.referralCTA) + gh2(g.beforeSubscribe) + gp(g.subscribeDisclaimer),
  '/faq': heading('publicFAQTitle') + p('publicFAQIntro') + Array.from({length:10},(_,i)=>card('publicFAQ'+(i+1)+'Q','publicFAQ'+(i+1)+'A')).join(''),
  '/resources': heading('publicResourcesTitle') + p('publicResourcesIntro') + gh2(g.calculatorTitle) + gp(g.calculatorIntro) + growthLink('/profit-calculator',g.calculatorLink) + Object.entries(guides).map(([path,guide])=>'<article>'+gh2(guide.heading)+gp(guide.description)+growthLink(path,'Read guide: '+guide.heading)+'</article>').join('') + h2('publicResourcesWhy') + p('publicResourcesWhyText'),
  '/profit-calculator': gheading(g.calculatorTitle) + gp(g.calculatorIntro) + gp(g.formula) + gp(g.disclaimer) + gp(g.calculatorPrivate) + gh2(g.calculatorNext) + gp(g.calculatorNextText) + growthLink('/app',g.freeCTA),
  ...Object.fromEntries(Object.entries(guides).map(([path, guide]) => [path, gheading(guide.heading) + gp(guide.intro) + (guide.download ? '<a href="'+templatePath+'" download>Download free CSV</a>' : '') + guide.sections.map(section=>gh2(section.heading)+(section.text?gp(section.text):'')+(section.items?'<ul>'+section.items.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul>':'')).join('') + growthLink('/app',g.freeCTA) + ' · ' + growthLink('/profit-calculator',g.calculatorLink) + gh2('More free resources') + '<ul>'+Object.entries(guides).filter(([url])=>url!==path).map(([url,item])=>'<li>'+growthLink(url,item.heading)+'</li>').join('')+'</ul>'])),
  '/about': heading('publicAboutTitle') + p('publicAboutText1') + p('publicAboutText2') + h2('publicAboutWhat') + p('publicAboutText3'),
  '/contact': heading('publicContactTitle') + p('publicContactText1') + p('publicContactText2')
};

function replaceOne(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error('Expected HTML marker not found: ' + pattern);
  return html.replace(pattern, () => replacement);
}
function htmlForPath(path) {
  const seo = seoForPath(path);
  let html = replaceOne(original, /<title>[^<]*<\/title>/, '<title>'+escape(seo.title)+'</title>');
  html = replaceOne(html, /<meta name="description" content="[^"]*"\s*\/?>/, '<meta name="description" content="'+escape(seo.description)+'">');
  html = replaceOne(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, '<meta property="og:title" content="'+escape(seo.title)+'">');
  html = replaceOne(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, '<meta property="og:description" content="'+escape(seo.description)+'">');
  html = replaceOne(html, /<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="'+seo.robots+'">');
  html = replaceOne(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, seo.canonical ? '<link rel="canonical" href="'+seo.canonical+'"><meta property="og:url" content="'+seo.canonical+'">' : '');
  if (seo.canonical) {
    const image = 'https://solopro.vercel.app/social/solopro-card.png';
    const social = '<meta property="og:image" content="'+image+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="SoloPro — track freelance income, expenses and profit"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escape(seo.title)+'"><meta name="twitter:description" content="'+escape(seo.description)+'"><meta name="twitter:image" content="'+image+'">';
    html = replaceOne(html, /<\/head>/, social+'</head>');
  }
  if(path !== '/') html = html.replace(/<script[^>]*id="website-identity"[^>]*>[\s\S]*?<\/script>/, '');
  if (Object.hasOwn(initialContent,path)) {
    const body = '<div id="root"><div class="seo-initial" style="max-width:980px;margin:0 auto;padding:24px;color:#f5f7fb;background:#121214;line-height:1.55;font-family:system-ui,sans-serif"><header><strong>SoloPro</strong>' + nav + '</header><main>' + initialContent[path] + '</main></div></div>';
    html = replaceOne(html, /<div id="root"><\/div>/, body);
  }
  return html;
}

for (const path of Object.keys(publicPages)) {
  await writeFile(join(output, path === '/' ? 'index.html' : path.slice(1)+'.html'), htmlForPath(path));
}
await writeFile(join(output,'workspace.html'),htmlForPath('/app'));
console.log('SEO HTML generated for ' + Object.keys(publicPages).length + ' public routes + noindex workspace.');
