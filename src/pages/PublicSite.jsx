import {Link} from 'react-router-dom';
import {guides,templatePath} from '../guides.js';
import {plannerCopy} from '../planner-copy.js';
import {useState} from 'react';
import {growthCopy,calculateProfit,calculatorLocale} from '../growth.js';
import Layout from '../components/Layout';
import Dashboard from './Dashboard';
import {useApp} from '../context/AppState';
import {createTranslator} from '../i18n';

const featureKeys=[['publicIncome','publicIncomeText'],['publicExpense','publicExpenseText'],['publicProfit','publicProfitText'],['publicTax','publicTaxText'],['publicClients','publicClientsText'],['publicReports','publicReportsText']];
const faqKeys=Array.from({length:10},(_,i)=>[`publicFAQ${i+1}Q`,`publicFAQ${i+1}A`]);


function usePublicT(){const app=useApp();return createTranslator(app.language)}

function Shell({children}){
  const app=useApp(); const t=createTranslator(app.language); const g=growthCopy(app.language);
  return <div className="public-site">
    <header className="public-nav">
      <Link className="public-brand" to="/"><img className="public-mark" src="/favicon.png" alt="" width="27" height="27"/>SoloPro</Link>
      <nav aria-label="Public pages"><Link to="/features">{t('publicFeatures')}</Link><Link to="/pricing">{t('publicPricing')}</Link><Link to="/faq">{t('publicFAQ')}</Link><Link to="/resources">{t('publicResources')}</Link><Link to="/profit-calculator">{g.calculator}</Link></nav>
      <Link className="public-nav-cta" to="/app">{t('publicTry')}</Link>
    </header>
    <main>{children}</main>
    <footer className="public-footer">
      <div><strong>SoloPro</strong><span>{t('publicTagline')}</span></div>
      <nav><Link to="/about">{t('publicAbout')}</Link><Link to="/contact">{t('publicContact')}</Link><Link to="/privacy">{t('publicPrivacy')}</Link><Link to="/terms">{t('publicTerms')}</Link><Link to="/cookies">{t('publicCookies')}</Link></nav>
      <small>© {new Date().getFullYear()} SoloPro</small>
    </footer>
    <style>{`
      .public-site{min-height:100vh;background:#121214;color:#f5f7fb;font-family:inherit}
      .public-nav{height:72px;display:flex;align-items:center;gap:28px;padding:0 5vw;border-bottom:1px solid rgba(255,255,255,.08);position:sticky;top:0;z-index:20;background:rgba(18,18,20,.94);backdrop-filter:blur(14px)}
      .public-brand{display:flex;align-items:center;gap:9px;color:#fff;text-decoration:none;font-weight:750;font-size:19px;margin-right:auto}
      .public-mark{display:grid;place-items:center;width:27px;height:27px;border-radius:8px;background:#121214;object-fit:cover;font-size:13px}
      .public-nav nav,.public-footer nav{display:flex;align-items:center;gap:20px}
      .public-nav a,.public-footer a{color:rgba(255,255,255,.72);text-decoration:none;font-size:13px}
      .public-nav a:hover,.public-footer a:hover{color:#fff}
      .public-site a:focus-visible,.public-site input:focus-visible,.public-site select:focus-visible{outline:2px solid #aebeff;outline-offset:3px}
      .public-nav nav a{white-space:nowrap}
      .public-nav-cta{background:#fff!important;color:#121214!important;border-radius:10px;padding:10px 15px;font-weight:700}
      .public-hero{max-width:980px;margin:0 auto;padding:92px 24px 76px;text-align:center}
      .public-kicker{text-transform:uppercase;letter-spacing:.16em;font-size:11px;color:#8fa4e8;font-weight:700}
      .public-hero h1{font-size:clamp(40px,7vw,72px);line-height:1.02;letter-spacing:-.045em;margin:15px 0 20px}
      .public-hero p{max-width:700px;margin:0 auto;color:rgba(255,255,255,.68);font-size:18px;line-height:1.65}
      .public-actions{display:flex;justify-content:center;gap:12px;margin-top:30px;flex-wrap:wrap}
      .public-btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 18px;border-radius:11px;text-decoration:none;font-weight:700;font-size:14px}
      .public-btn.primary{background:#fff;color:#121214}.public-btn.secondary{border:1px solid rgba(255,255,255,.14);color:#fff}
      .public-section{max-width:1060px;margin:0 auto;padding:72px 24px}
      .public-section h1{font-size:clamp(34px,5vw,52px);line-height:1.08;letter-spacing:-.035em;margin:12px 0 16px}.public-section h2{font-size:32px;letter-spacing:-.025em;margin:0 0 12px}.public-section>p{color:rgba(255,255,255,.65);line-height:1.7;max-width:760px}
      .public-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:30px}
      .public-card{border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.025);border-radius:16px;padding:23px}
      .public-card h3{font-size:16px;margin:0 0 9px}.public-card p{color:rgba(255,255,255,.62);line-height:1.6;font-size:14px;margin:0}
      .public-prose{max-width:820px}.public-prose p,.public-prose li{color:rgba(255,255,255,.68);line-height:1.8;font-size:16px}.public-prose h2{margin-top:34px}
      .public-list{display:grid;gap:12px;margin-top:26px}.public-faq{border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:20px 22px}.public-faq h3{margin:0 0 8px;font-size:15px}.public-faq p{margin:0;color:rgba(255,255,255,.64);line-height:1.65;font-size:14px}
      .public-footer{border-top:1px solid rgba(255,255,255,.08);padding:30px 5vw;display:flex;align-items:center;gap:25px;flex-wrap:wrap}.public-footer>div{display:grid;gap:3px;margin-right:auto}.public-footer span,.public-footer small{color:rgba(255,255,255,.45);font-size:12px}
      .public-note{color:rgba(255,255,255,.62);font-size:13px;line-height:1.6;margin:18px 0 0}
      .public-site .public-example{max-width:760px;margin:0 auto 30px;padding:0 24px}
      .public-example-panel{border:1px solid rgba(143,164,232,.23);border-radius:20px;padding:26px;background:linear-gradient(135deg,#202434,#17181e);box-shadow:0 20px 70px rgba(0,0,0,.25)}
      .public-example-panel h2{margin:8px 0 24px;font-size:26px;letter-spacing:-.035em}
      .public-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
      .public-metric{padding:16px;border:1px solid rgba(255,255,255,.09);background:rgba(12,13,20,.4);border-radius:12px;min-width:0}
      .public-metric span{display:block;color:#a7adbc;font-size:12px;line-height:1.4;margin-bottom:8px}
      .public-metric strong{display:block;font-size:clamp(19px,3vw,30px);letter-spacing:-.035em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      .public-metric.highlight{border-color:rgba(143,164,232,.35);background:rgba(97,116,188,.12)}
      .public-metric.highlight strong{color:#b4c3ff}
      .public-example-bottom{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:22px;flex-wrap:wrap}
      .public-example-bottom p{margin:0;color:#a7adbc;max-width:400px;font-size:13px}
      .public-pricing-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:30px}
      .public-plan{display:flex;flex-direction:column;gap:14px;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:26px;background:rgba(255,255,255,.025)}
      .public-plan.premium{border-color:rgba(143,164,232,.45);background:linear-gradient(145deg,rgba(49,75,145,.23),rgba(255,255,255,.028))}
      .public-plan h2{font-size:21px;margin:0}.public-plan p{color:#b9bdc9;line-height:1.6;font-size:14px;margin:0}.public-price{font-size:40px;font-weight:750;line-height:1.1;letter-spacing:-.045em}.public-price small{font-size:13px;color:#b9bdc9;letter-spacing:0;font-weight:500}
      .public-plan ul{padding:0;margin:0;display:grid;gap:10px;list-style:none;color:#d9dce6;font-size:14px}
      .public-plan li{line-height:1.4}.public-plan li::before{content:'✓';display:inline-block;margin-right:8px;color:#aebeff}
      .public-plan .public-btn{margin-top:auto;min-height:44px}
      .public-referral,.public-resource-tool{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;border:1px solid rgba(255,255,255,.12);padding:24px;border-radius:16px;margin-top:20px}
      .public-referral>div,.public-resource-tool>div{flex:1;min-width:210px}
      .public-referral h2,.public-resource-tool h2{font-size:22px;margin:0 0 8px}.public-referral p,.public-resource-tool p{color:#b9bdc9;line-height:1.6;font-size:14px;margin:0}
      .public-calc{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:26px 0 18px;border:1px solid rgba(143,164,232,.22);padding:24px;border-radius:20px;background:#1a1b22}
      .public-calc-inputs,.public-calc-results{display:grid;gap:14px;align-content:start;min-width:0}
      .public-calc label{display:grid;gap:7px;font-size:13px;color:#d8dce8}
      .public-calc input,.public-calc select{width:100%;min-height:46px;padding:10px 12px;border:1px solid rgba(255,255,255,.19);border-radius:9px;color:#f5f7fb;background:#111217;font:inherit;box-sizing:border-box}
      .public-calc-results .public-metric{padding:18px}.public-calc-results .public-metric strong{font-size:clamp(25px,4vw,36px)}
      .public-heading-compact{padding-bottom:44px}
      .public-site .public-plan .public-btn,.public-site .public-example .public-btn,.public-resource-tool .public-btn{white-space:normal;text-align:center}
      @media(max-width:950px){.public-nav{height:auto;min-height:72px;padding:12px 18px;gap:12px;flex-wrap:wrap}.public-nav nav{order:3;flex:0 0 100%;width:100%;overflow:auto;gap:18px;padding:4px 0 6px;scrollbar-width:thin}}
      @media(max-width:760px){.public-grid,.public-pricing-grid,.public-calc{grid-template-columns:1fr}.public-hero{padding:50px 20px 48px}.public-section{padding:48px 20px}.public-footer nav{width:100%;flex-wrap:wrap;gap:14px}.public-example-panel,.public-plan,.public-calc{padding:18px}.public-metrics{grid-template-columns:1fr}.public-example-panel h2{font-size:24px;margin-bottom:16px}.public-metric{display:flex;justify-content:space-between;align-items:center;gap:10px}.public-metric span{margin:0}.public-metric strong{text-align:right}.public-calc-results .public-metric strong{font-size:24px}}
      @media(max-width:340px){.public-nav{padding:10px 10px}.public-brand{font-size:16px}.public-nav-cta{padding:10px}.public-metric{display:block}.public-metric strong{text-align:left;margin-top:5px}}
    `}</style>
  </div>
}

export function PublicHome(){
  const app=useApp(); const t=createTranslator(app.language); const g=growthCopy(app.language);
  if(app.account?.authenticated)return <Layout><Dashboard/></Layout>;
  return <Shell><section className="public-hero"><div className="public-kicker">{t('publicKicker')}</div><h1>{t('publicHero')}</h1><p>{t('publicHeroText')}</p><div className="public-actions"><Link className="public-btn primary" to="/app">{t('publicTry')}</Link><Link className="public-btn secondary" to="/profit-calculator">{g.tryCalculator}</Link></div><p className="public-note" style={{fontSize:13,marginTop:16}}>{g.noAccount}</p></section>
    <section className="public-example" aria-label={g.example}><div className="public-example-panel"><div className="public-kicker">{g.example}</div><h2>{g.exampleLabel}</h2><div className="public-metrics"><Metric label={g.revenue} value="$3,000"/><Metric label={g.expenses} value="$650"/><Metric label={g.profitBefore} value="$2,350" highlight/></div><div className="public-example-bottom"><p>{g.formula}</p><Link className="public-btn secondary" to="/profit-calculator">{g.calculatorLink}</Link></div></div></section>
    <section className="public-section"><h2>{t('publicEverything')}</h2><p>{t('publicEveryday')}</p><div className="public-grid">{featureKeys.map(([h,p])=><article className="public-card" key={h}><h3>{t(h)}</h3><p>{t(p)}</p></article>)}</div></section>
    <section className="public-section"><div className="public-prose"><h2>{t('publicBuilt')}</h2><p>{t('publicBuilt1')}</p><p>{t('publicBuilt2')}</p><p>{t('publicDisclaimer')}</p><Link className="public-btn primary" to="/app">{g.freeCTA}</Link> <Link className="public-btn secondary" to="/pricing">{t('publicPricing')}</Link></div></section></Shell>
}

export function Features(){
  const t=usePublicT(); return <Shell><section className="public-section"><div className="public-kicker">{t('publicFeatureKicker')}</div><h1>{t('publicFeatureHero')}</h1><p>{t('publicFeatureIntro')}</p><div className="public-grid">{featureKeys.map(([h,p])=><article className="public-card" key={h}><h3>{t(h)}</h3><p>{t(p)}</p></article>)}</div><div className="public-prose"><h2>{t('publicWorkflow')}</h2><p>{t('publicWorkflowText')}</p><p>{t('publicWorkflowEnd')}</p></div></section></Shell>
}

export function Pricing(){
  const app=useApp(); const t=createTranslator(app.language); const g=growthCopy(app.language);
  const plan=plannerCopy(app.language);
  const free=['publicIncome','publicExpense','publicProfit','publicTax','publicClients','publicReports'];
  const premium=['advancedAnalytics','clientIntelligence','taxAssistant','allStylesUnlocked','noAds'];
  return <Shell><section className="public-section">
    <div className="public-kicker">{t('publicPlans')}</div><h1>{g.pricingTitle}</h1><p>{g.pricingLead}</p>
    <div className="public-pricing-grid">
      <article className="public-plan"><h2>{g.freeTitle}</h2><div className="public-price">$0 <small>{g.freeForever}</small></div><p>{g.freePlanText}</p><ul>{free.map(key=><li key={key}>{t(key)}</li>)}<li>{plan.free}</li></ul><Link className="public-btn secondary" to="/app">{g.freeCTA}</Link></article>
      <article className="public-plan premium"><h2>{g.premiumTitle}</h2><div className="public-price">$8.99 <small>USD {g.perMonth}</small></div><p>{g.premiumPlanText}</p><ul>{premium.map(key=><li key={key}>{t(key)}</li>)}<li>{plan.premium}</li></ul><Link className="public-btn primary" to="/premium">{g.premiumCTA}</Link></article>
    </div>
    <p className="public-note">{g.pricingNote}</p>
    <aside className="public-referral"><div><h2>{g.referralTitle}</h2><p>{g.referralDetails}</p></div><Link className="public-btn secondary" to="/referral">{g.referralCTA}</Link></aside>
    <div className="public-prose"><h2>{g.beforeSubscribe}</h2><p>{g.subscribeDisclaimer}</p></div>
  </section></Shell>
}

function Metric({label,value,highlight=false}){
  return <div className={'public-metric'+(highlight?' highlight':'')}><span>{label}</span><strong>{value}</strong></div>
}

export function ProfitCalculator(){
  const app=useApp(); const g=growthCopy(app.language);
  const [income,setIncome]=useState(''); const [expense,setExpense]=useState(''); const [rate,setRate]=useState('0'); const [currency,setCurrency]=useState('USD');
  const result=calculateProfit(income,expense,rate);
  const money=n=>new Intl.NumberFormat(calculatorLocale(app.language),{style:'currency',currency}).format(n);
  return <Shell><section className="public-section public-heading-compact">
    <div className="public-kicker">SoloPro</div><h1>{g.calculatorTitle}</h1><p>{g.calculatorIntro}</p>
    <div className="public-calc">
      <div className="public-calc-inputs">
        <label>{g.currency}<select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option></select></label>
        <label>{g.revenue}<input type="number" inputMode="decimal" min="0" max="999999999" step="0.01" value={income} placeholder="3000" onChange={e=>setIncome(e.target.value)}/></label>
        <label>{g.expenses}<input type="number" inputMode="decimal" min="0" max="999999999" step="0.01" value={expense} placeholder="650" onChange={e=>setExpense(e.target.value)}/></label>
        <label>{g.reserveRate}<input type="number" inputMode="decimal" min="0" max="100" step="0.1" value={rate} onChange={e=>setRate(e.target.value)}/></label>
      </div>
      <div className="public-calc-results" aria-live="polite">
        <Metric label={g.profitBefore} value={money(result.profit)}/><Metric label={g.reserve} value={money(result.reserve)}/><Metric label={g.netAfter} value={money(result.available)} highlight/>
      </div>
    </div>
    <p className="public-note">{g.formula}</p><p className="public-note">{g.disclaimer}</p><p className="public-note">{g.calculatorPrivate}</p>
    <aside className="public-resource-tool"><div><h2>{g.calculatorNext}</h2><p>{g.calculatorNextText}</p></div><Link to="/app" className="public-btn primary">{g.freeCTA}</Link></aside>
  </section></Shell>
}

export function FAQ(){
  const t=usePublicT(); return <Shell><section className="public-section"><div className="public-kicker">{t('publicHelp')}</div><h1>{t('publicFAQTitle')}</h1><p>{t('publicFAQIntro')}</p><div className="public-list">{faqKeys.map(([q,a])=><article className="public-faq" key={q}><h3>{t(q)}</h3><p>{t(a)}</p></article>)}</div></section></Shell>
}

export function About(){
  const t=usePublicT(); return <Shell><section className="public-section"><div className="public-kicker">{t('publicAboutKicker')}</div><h1>{t('publicAboutTitle')}</h1><div className="public-prose"><p>{t('publicAboutText1')}</p><p>{t('publicAboutText2')}</p><h2>{t('publicAboutWhat')}</h2><p>{t('publicAboutText3')}</p></div></section></Shell>
}

export function Contact(){
  const t=usePublicT(); return <Shell><section className="public-section"><div className="public-kicker">{t('publicContactKicker')}</div><h1>{t('publicContactTitle')}</h1><div className="public-prose"><p>{t('publicContactText1')}</p><p>{t('publicContactText2')}</p></div></section></Shell>
}

export function Resources(){
  const app=useApp(); const t=createTranslator(app.language); const g=growthCopy(app.language); return <Shell><section className="public-section"><div className="public-kicker">{t('publicResourcesKicker')}</div><h1>{t('publicResourcesTitle')}</h1><p>{t('publicResourcesIntro')}</p><aside className="public-resource-tool"><div><h2>{g.calculatorTitle}</h2><p>{g.calculatorIntro}</p></div><Link className="public-btn primary" to="/profit-calculator">{g.calculatorLink}</Link></aside><div className="public-grid">{Object.entries(guides).map(([path,guide])=><article className="public-card" lang="en" key={path}><h3>{guide.heading}</h3><p>{guide.description}</p><Link className="public-btn secondary" style={{marginTop:16}} to={path}>Read guide</Link></article>)}</div><div className="public-prose"><h2>{t('publicResourcesWhy')}</h2><p>{t('publicResourcesWhyText')}</p></div></section></Shell>
}
export function GuidePage({path}){
  const app=useApp();const g=growthCopy(app.language);const t=createTranslator(app.language);const guide=guides[path];
  return <Shell><section className="public-section public-prose" lang="en">
    <Link className="public-btn secondary" to="/resources">{t('publicResources')}</Link>
    <h1>{guide.heading}</h1><p>{guide.intro}</p>
    {guide.download && <a className="public-btn primary" href={templatePath} download>Download free CSV</a>}
    {guide.sections.map(section=><article key={section.heading}><h2>{section.heading}</h2>{section.text && <p>{section.text}</p>}{section.items && <ul>{section.items.map(item=><li key={item}>{item}</li>)}</ul>}</article>)}
    <div className="public-actions" style={{justifyContent:'flex-start'}}><Link className="public-btn primary" to="/app">{g.freeCTA}</Link><Link className="public-btn secondary" to="/profit-calculator">{g.calculatorLink}</Link></div>
    <h2>More free resources</h2><ul>{Object.entries(guides).filter(([url])=>url!==path).map(([url,item])=><li key={url}><Link style={{color:'#aebeff'}} to={url}>{item.heading}</Link></li>)}</ul>
  </section></Shell>
}
