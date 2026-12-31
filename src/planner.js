// Local, illustrative planning calculations; no tax or investment advice.
export const DEFAULT_PLAN = Object.freeze({income:0,expenses:0,reservePercent:0,target:0,hours:0,down:15,up:15,costChange:0,opening:0,months:6});
const cap = (value,min,max) => {
  const num=Number(value);
  return Number.isFinite(num)?Math.max(min,Math.min(max,num)):Math.max(min,Math.min(max,0));
};
export const roundMoney = n => Math.round((n + Math.sign(n)*Number.EPSILON)*100)/100;
export function normalizePlan(value={}){
  return {
    income:cap(value.income,0,1e9),expenses:cap(value.expenses,0,1e9),
    reservePercent:roundMoney(cap(value.reservePercent,0,100)),target:cap(value.target,0,1e9),
    hours:cap(value.hours,0,744),down:cap(value.down,0,100),
    up:cap(value.up,0,100),costChange:cap(value.costChange,-100,100),
    opening:cap(value.opening,-1e9,1e9),months:[3,6,12].includes(Number(value.months))?Number(value.months):6
  };
}
export function monthlyPlan(income,expenses,reservePercent,target=0,hours=0){
  return calculatePlan(normalizePlan({income,expenses,reservePercent,target,hours}));
}
function calculatePlan(n){
  const profit=roundMoney(n.income-n.expenses);
  const reserve=roundMoney(Math.max(0,profit)*n.reservePercent/100);
  const available=roundMoney(profit-reserve);
  const shortfall=roundMoney(Math.max(0,n.target-available));
  const progress=n.target>0?Math.min(100,Math.max(0,available/n.target*100)):null;
  // At 100% reserve a positive take-home target is impossible; use null,
  // not Infinity. At zero target break-even is simply expected expenses.
  const goalRevenue=n.target===0?n.expenses:n.reservePercent===100?null:Math.ceil((n.expenses+n.target/(1-n.reservePercent/100))*100-1e-8)/100;
  const hourly=goalRevenue!==null&&n.hours>0?Math.ceil(goalRevenue/n.hours*100-1e-8)/100:null;
  return {income:n.income,expenses:n.expenses,profit,reserve,available,target:n.target,shortfall,progress,goalRevenue,hourly};
}
export function scenarioPlan(value){
  const n=normalizePlan({...DEFAULT_PLAN,...value});
  const assumptions=[
    {id:'downside',income:n.income*(1-n.down/100),expenses:n.expenses*(1+n.costChange/100)},
    {id:'base',income:n.income,expenses:n.expenses},
    {id:'upside',income:n.income*(1+n.up/100),expenses:n.expenses*(1+n.costChange/100)}
  ];
  return assumptions.map(s=>{
    const result=calculatePlan({...n,income:roundMoney(s.income),expenses:roundMoney(s.expenses)});
    const months=Array.from({length:n.months},(_,i)=>roundMoney(n.opening+result.available*(i+1)));
    return {...result,id:s.id,months,ending:months.at(-1),firstNegative:months.findIndex(balance=>balance<0)+1||null};
  });
}
export function planCsv(plan,currency){
  const n=normalizePlan({...DEFAULT_PLAN,...plan});
  const safeCurrency=/^[A-Z]{3}$/.test(currency)?currency:'USD';
  const lines=['Scenario,Currency,Month,Revenue,Costs,Reserve,Available,Projected balance'];
  for(const s of scenarioPlan(n)){
    s.months.forEach((balance,index)=>lines.push([s.id,safeCurrency,index+1,s.income.toFixed(2),s.expenses.toFixed(2),s.reserve.toFixed(2),s.available.toFixed(2),balance.toFixed(2)].join(',')));
  }
  return lines.join('\r\n')+'\r\n';
}
