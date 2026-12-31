import {useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {useApp,currencyCodeFor} from '../context/AppState';
import Icon from '../components/Icon';
import {DEFAULT_PLAN,normalizePlan,monthlyPlan,scenarioPlan,planCsv} from '../planner.js';
import {plannerCopy} from '../planner-copy.js';
import '../planner.css';

const memory = new Map();
const keyFor=(scope,currency)=>'solopro-finance-plan-v1:'+scope+':'+currency;
function loadPlan(key,persist){
  if(memory.has(key)) return memory.get(key);
  if(persist)try{
    const previous=JSON.parse(localStorage.getItem(key)||'null');
    if(previous&&typeof previous==='object')return normalizePlan({...DEFAULT_PLAN,...previous});
  }catch{}
  return {...DEFAULT_PLAN};
}
function Field({label,value,onChange,min=0,max=1e9,step=.01}){
  return <label className="planner-field"><span>{label}</span><input type="number" inputMode="decimal" min={min} max={max} step={step} value={value}
    onChange={event=>{const v=event.target.value;const n=Number(v);onChange(v===''?'':Number.isFinite(n)?Math.min(max,Math.max(min,n)):'')}}
  /></label>
}
function Figure({label,value,className=''}){
  return <div className={'planner-figure '+className}><span>{label}</span><strong>{value}</strong></div>
}
function downloadCsv(plan,currency){
  const blob=new Blob(['\uFEFF',planCsv(plan,currency)],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='solopro-financial-plan.csv';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function FinancePlanner(){
  const app=useApp(),currency=currencyCodeFor(app.country),scope=app.authSession?.user?.id;
  const key=keyFor(scope||'guest',currency);
  return <Plan key={key} app={app} currency={currency} storageKey={key} persist={Boolean(scope&&app.account?.authenticated)} />;
}
function Plan({app,currency,storageKey,persist}){
  const copy=plannerCopy(app.language);
  const [values,setValues]=useState(()=>loadPlan(storageKey,persist));
  const [copied,setCopied]=useState(false);
  const plan=useMemo(()=>normalizePlan({...DEFAULT_PLAN,...values}),[values]);
  const result=useMemo(()=>monthlyPlan(plan.income,plan.expenses,plan.reservePercent,plan.target,plan.hours),[plan]);
  const premium=Boolean(app.securityReady&&app.premiumActive);
  const scenarios=useMemo(()=>premium?scenarioPlan(plan):[],[premium,plan]);
  const money=n=>new Intl.NumberFormat(app.country.locale,{style:'currency',currency,maximumFractionDigits:2}).format(n);
  useEffect(()=>{
    memory.set(storageKey,values);
    if(persist)try{localStorage.setItem(storageKey,JSON.stringify(plan));}catch{}
  },[storageKey,persist,values,plan]);
  const edit=(key,value)=>{setValues(prev=>({...prev,[key]:value}));setCopied(false)};
  const field=(key,label,opts={})=><Field key={key} label={label} value={values[key]??''} onChange={v=>edit(key,v)} {...opts}/>;
  const copyMonth=()=>{setValues(prev=>({...prev,income:Math.min(1e9,Math.max(0,Number(app.totals?.gross)||0)),expenses:Math.min(1e9,Math.max(0,Number(app.totals?.expenses)||0))}));setCopied(true)};
  const goalReached=result.target>0&&result.available>=result.target;
  const statusClass=result.available<0?'negative':'positive';
  return <div className="page planner-page">
    <div className="page-top"><div><div className="eyebrow">{copy.nav}</div><h1>{copy.heading}</h1><p className="sub">{copy.intro}</p></div><div className="planner-currency">{copy.currency}: <strong>{currency}</strong></div></div>
    <section className="planner-overview">
      <div className="panel planner-inputs"><div className="panel-head"><div><h2>{copy.inputTitle}</h2><p>{copy.free}</p></div><Icon name="chart" size={22}/></div>
        <div className="planner-input-grid">
          {field('income',copy.income)}{field('expenses',copy.expenses)}
          {field('reservePercent',copy.reserve,{max:100,step:.1})}{field('target',copy.target)}
        </div>
        <p className="planner-note">{copy.reserveHint}</p>
        <button type="button" className="ghost-btn planner-copy" onClick={copyMonth}><Icon name={copied?'check':'copy'} size={15}/>{copy.fill}</button>
        <p className="planner-note">{copy.actual}</p>
      </div>
      <div className="panel planner-result">
        <div className="planner-result-main"><span>{copy.available}</span><strong className={statusClass}>{money(result.available)}</strong></div>
        <div className="planner-figures"><Figure label={copy.before} value={money(result.profit)}/><Figure label={copy.reserved} value={money(result.reserve)}/></div>
        <div className="planner-goal">
          <div className="planner-goal-top"><strong>{copy.progress}</strong>{result.progress!==null&&<span>{Math.round(result.progress)}%</span>}</div>
          {result.progress===null?<p>{copy.setTarget}</p>:<><div className="planner-track" role="progressbar" aria-label={copy.progress} aria-valuenow={Math.round(result.progress)} aria-valuemin={0} aria-valuemax={100}><div style={{width:result.progress+'%'}}/></div><p>{goalReached?copy.goalReached:copy.gap+': '+money(result.shortfall)}</p></>}
        </div>
      </div>
    </section>
    {premium?<section className="panel planner-pro">
      <div className="panel-head planner-pro-head"><div><span className="planner-pill"><Icon name="crown" size={14}/> Premium</span><h2>{copy.premiumTitle}</h2><p>{copy.premiumLead}</p></div><button className="ghost-btn" type="button" onClick={()=>downloadCsv(plan,currency)}><Icon name="file" size={16}/>{copy.csv}</button></div>
      <div className="planner-input-grid planner-premium-inputs">
        {field('hours',copy.hours,{max:744,step:.5})}{field('opening',copy.opening,{min:-1e9})}
        {field('down',copy.down,{max:100,step:1})}{field('up',copy.up,{max:100,step:1})}
        {field('costChange',copy.change,{min:-100,max:100,step:1})}
        <label className="planner-field"><span>{copy.period}</span><select value={plan.months} onChange={e=>edit('months',Number(e.target.value))}>{[3,6,12].map(m=><option key={m} value={m}>{m}</option>)}</select></label>
      </div>
      <div className="planner-figures planner-rate"><Figure label={copy.needed} value={result.goalRevenue===null?copy.notPossible:money(result.goalRevenue)}/><Figure label={copy.hourly} value={result.hourly!==null?money(result.hourly):result.goalRevenue===null?copy.notPossible:copy.addHours}/></div>
      <h3 className="planner-h3">{copy.scenarios}</h3>
      <div className="planner-scenarios">{scenarios.map(s=><article key={s.id} className={'planner-scenario planner-'+s.id}><h4>{copy[s.id]}</h4><div className="planner-scenario-net"><span>{copy.monthly}</span><strong className={s.available<0?'negative':'positive'}>{money(s.available)}</strong></div><dl><div><dt>{copy.income}</dt><dd>{money(s.income)}</dd></div><div><dt>{copy.expenses}</dt><dd>{money(s.expenses)}</dd></div><div><dt>{copy.reserved}</dt><dd>{money(s.reserve)}</dd></div><div><dt>{copy.ending}</dt><dd className={s.ending<0?'negative':''}>{money(s.ending)}</dd></div></dl><p>{s.firstNegative?copy.firstNegative+' '+s.firstNegative:copy.noNegative}</p></article>)}</div>
      <h3 className="planner-h3">{copy.forecast}</h3><div className="planner-table-wrap"><table className="planner-table"><thead><tr><th scope="col">{copy.month}</th>{scenarios.map(s=><th key={s.id} scope="col">{copy[s.id]}</th>)}</tr></thead><tbody>{Array.from({length:plan.months},(_,i)=><tr key={i}><th scope="row">{i+1}</th>{scenarios.map(s=><td key={s.id} className={s.months[i]<0?'negative':''}>{money(s.months[i])}</td>)}</tr>)}</tbody></table></div>
    </section>:<section className="panel planner-locked"><div className="planner-premium-icon"><Icon name="crown" size={25}/></div><div><span className="planner-pill">Premium</span><h2>{copy.lockedTitle}</h2><p>{copy.lockedText}</p></div><Link className="primary" to="/premium">{copy.upgrade}<Icon name="arrow" size={15}/></Link></section>}
    <div className="planner-disclaimer"><Icon name="file" size={16}/><div><p>{copy.disclaimer}</p><p>{persist?copy.local:copy.guest}</p></div></div>
  </div>
}
