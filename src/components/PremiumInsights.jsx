import {useMemo} from 'react';
import {useApp,currencyCodeFor} from '../context/AppState';
import Icon from './Icon';
import {createTranslator} from '../i18n';
import {plannerCopy} from '../planner-copy.js';

export default function PremiumInsights(){
 const app=useApp();
 const t=createTranslator(app.language);
 const plan=plannerCopy(app.language);
 const money=n=>new Intl.NumberFormat(app.country.locale,{style:'currency',currency:currencyCodeFor(app.country),maximumFractionDigits:2}).format(Number(n)||0);
 const services=app.services||[];
 const monthServices=app.monthlyServices||[];
 const clients=app.clients||[];
 const customIncome=Array.isArray(app.financialIncome)?app.financialIncome:[];
 const customExpenses=Array.isArray(app.financialExpenses)?app.financialExpenses:[];
 const insights=useMemo(()=>{
  const now=new Date();
  const revenue=Number(app.totals?.gross||0);
  const net=Number(app.totals?.net||0);
  const tax=Number(app.totals?.tax||0);
  const previousStart=new Date(now.getFullYear(),now.getMonth()-1,1);
  const previousEnd=new Date(now.getFullYear(),now.getMonth(),1);
  const previousServices=services.filter(s=>{const d=new Date(s.date);return d>=previousStart&&d<previousEnd;});
  const previousServiceRevenue=previousServices.reduce((sum,s)=>sum+Number(s.amount||0),0);
  const previousRevenue=previousServiceRevenue+customIncome.filter(x=>{const d=new Date(x.date);return d>=previousStart&&d<previousEnd;}).reduce((sum,x)=>sum+Number(x.amount||0),0);
  const previousAvg=previousServices.length?previousServiceRevenue/previousServices.length:0;
  const avg=monthServices.length?monthServices.reduce((sum,s)=>sum+Number(s.amount||0),0)/monthServices.length:0;
  const change=previousRevenue?((revenue-previousRevenue)/previousRevenue)*100:null;
  const avgChange=previousAvg?((avg-previousAvg)/previousAvg)*100:null;
  const monthly=Array.from({length:6},(_,index)=>{
   const d=new Date(now.getFullYear(),now.getMonth()-(5-index),1);
   const rows=services.filter(s=>{const x=new Date(s.date);return x.getMonth()===d.getMonth()&&x.getFullYear()===d.getFullYear();});
   const inBucket=x=>{const z=new Date(x.date);return z.getFullYear()===d.getFullYear()&&z.getMonth()===d.getMonth();};
   const gross=rows.reduce((sum,s)=>sum+Number(s.amount||0),0)+customIncome.filter(inBucket).reduce((sum,x)=>sum+Number(x.amount||0),0);
   const materials=rows.reduce((sum,s)=>sum+Number(s.materialCost||0)+Number(s.extraExpense||0),0)+customExpenses.filter(inBucket).reduce((sum,x)=>sum+Number(x.amount||0),0);
   const reserve=app.taxMode==='reserve'?Math.max(0,gross-materials)*Number(app.taxRate||0):0;
   return {label:d.toLocaleDateString(app.country.locale,{month:'short'}),gross,materials,reserve,net:gross-materials-reserve,count:rows.length};
  });
  const serviceStats=Object.entries(monthServices.reduce((acc,s)=>{
   const name=String(s.service||s.name||'Service');
   acc[name]=(acc[name]||0)+Number(s.amount||0);
   return acc;
  },{})).map(([name,total])=>({name,total})).sort((a,b)=>b.total-a.total);
  const clientStats=clients.map(c=>{
   const rows=services.filter(s=>s.clientId===c.id).sort((a,b)=>new Date(b.date)-new Date(a.date));
   const total=rows.reduce((sum,s)=>sum+Number(s.amount||0),0);
   return {...c,rows,total,last:rows[0]?new Date(rows[0].date):null,visits:rows.length,average:rows.length?total/rows.length:0};
  });
  const dormant=clientStats.filter(c=>c.last&&((Date.now()-c.last.getTime())/86400000)>=45).sort((a,b)=>b.total-a.total);
  const top=[...clientStats].sort((a,b)=>b.total-a.total)[0];
  const highestService=serviceStats[0];
  const expenseTotal=Number(app.totals?.expenses||0);
  const expenseRatio=revenue?expenseTotal/revenue:0;
  const recommendations=[];
  if(!revenue) recommendations.push(t('recRecordFirst'));
  if(change!==null&&change<-5) recommendations.push(t('recRevenueDown').replace('{pct}',Math.abs(change).toFixed(0)));
  if(avgChange!==null&&avgChange<-5) recommendations.push(t('recAvgDown').replace('{pct}',Math.abs(avgChange).toFixed(0)));
  if(dormant.length) recommendations.push(t('recDormant').replace('{n}',String(dormant.length)));
  if(expenseRatio>.35&&revenue) recommendations.push(t('recExpensesHigh').replace('{pct}',String(Math.round(expenseRatio*100))));
  if(highestService) recommendations.push(t('recStrongest').replace('{name}',highestService.name).replace('{amount}',money(highestService.total)));
  if(!recommendations.length) recommendations.push(t('recSteady'));
  return {revenue,net,tax,change,avg,avgChange,monthly,serviceStats,clientStats,dormant,top,highestService,expenseRatio,recommendations};
 },[app.totals,app.services,app.clients,app.country,monthServices,app.language,app.financialIncome,app.financialExpenses,app.taxMode,app.taxRate]);
 const numberStyle={display:'block',minHeight:20,width:'100%',minWidth:0,whiteSpace:'normal',fontVariantNumeric:'tabular-nums',fontFeatureSettings:'"tnum"',letterSpacing:'-.1px',lineHeight:1.35,overflowWrap:'anywhere'};
 const trendStyle={fontVariantNumeric:'tabular-nums',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',minWidth:0,width:'100%'};
 if(!app.premiumActive) return null;
 return <section className="panel premium-insights">
  <div className="panel-head"><div><div className="eyebrow">{t('premiumIntelligence')}</div><h2>{plan.businessReview}</h2><p>{plan.nextSteps}</p></div><Icon name="spark" size={21}/></div>
  <div className="premium-insights-grid">
   <article className="feature-card"><div className="feature-icon"><Icon name="chart" size={20}/></div><h3>{t('profitIntelligence')}</h3><p>{insights.change===null?t('buildFirstMonth'):t('revenueVsLast').replace('{pct}',Math.abs(insights.change).toFixed(0)).replace('{dir}',insights.change>=0?t('higher'):t('lower'))}</p><strong>{money(insights.net)} {t('estimatedNet')}</strong></article>
   <article className="feature-card"><div className="feature-icon"><Icon name="users" size={20}/></div><h3>{t('clientIntelligence')}</h3><p>{insights.dormant.length?t('dormantReady').replace('{n}',String(insights.dormant.length)):t('noDormantClients')}</p>{insights.top&&<strong>{t('topClient')}: {insights.top.name} · {money(insights.top.total)}</strong>}</article>
   <article className="feature-card"><div className="feature-icon"><Icon name="spark" size={20}/></div><h3>{plan.businessActivity}</h3><p>{insights.revenue===0?t('recordServicesCompare'):insights.avg?t('currentAvgService').replace('{amount}',money(insights.avg)):t('recordServicesCompare')}</p><strong>{monthServices.length} {t('servicesThisMonth')}</strong></article>
   <article className="feature-card"><div className="feature-icon"><Icon name="file" size={20}/></div><h3>{t('taxAssistant')}</h3><p>{t('planningReserveNote')}</p><strong>{money(insights.tax)} {t('estimatedReserve')} · {Math.round(Number(app.taxMode==='reserve'?app.taxRate:0)*100)}%</strong></article>
  </div>

  <div className="premium-message-tool">
   <div><div className="eyebrow">{t('advancedEarnings')}</div><h3>{t('businessPerformance')}</h3><p>{t('businessPerformanceSub')}</p></div>
   <div className="premium-insights-grid">
    <article className="feature-card"><h3>{t('sixMonthTrend')}</h3><p style={trendStyle}>{insights.monthly.map(m=>`${m.label}: ${money(m.gross)}`).join(' · ')}</p><strong style={numberStyle}>{money(insights.revenue)} {t('thisMonth')}</strong></article>
    <article className="feature-card"><h3>{t('averageService')}</h3><p>{insights.avgChange===null?t('moreHistoryNeeded'):t('avgVsLast').replace('{pct}',Math.abs(insights.avgChange).toFixed(0)).replace('{dir}',insights.avgChange>=0?t('higher'):t('lower'))}</p><strong style={numberStyle}>{money(insights.avg)} {t('average')}</strong></article>
    <article className="feature-card"><h3>{t('topService')}</h3><p>{insights.highestService?t('topServiceText').replace('{name}',insights.highestService.name):t('recordServicesCompare')}</p><strong style={numberStyle}>{insights.highestService?money(insights.highestService.total):'—'}</strong></article>
    <article className="feature-card"><h3>{t('taxPosition')}</h3><p>{t('taxPositionSub')}</p><strong style={numberStyle}>{money(insights.tax)} {t('reserve')} · {money(insights.net)} {t('net')}</strong></article>
   </div>
  </div>

  <div className="premium-message-tool">
   <div><div className="eyebrow">{plan.businessReview}</div><h3>{t('yourNextBestMoves')}</h3><p>{t('recommendationsSub')}</p></div>
   <div className="premium-insights-grid">
    {insights.recommendations.slice(0,4).map((item,index)=><article className="feature-card" key={index}><div className="feature-icon"><Icon name="spark" size={20}/></div><p>{item}</p></article>)}
   </div>
  </div>

 </section>;
}
