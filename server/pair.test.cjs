const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},scrollIntoView:noop,showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;

// April 19 is the sole changed decision. No network, device state or live account.
const run=()=>{
 const M=aprilModel, sample=fieldCases.sample.slice();
 assert.equal(sample.length,30);
 const picks=sample.slice(); picks[18]=choice;
 const through=day=>M.replay(picks.slice(0,day));
 const amount=choice===0?900:300;
 const spend=choice===0?4100:3500;
 const gap=choice===0?600:0;
 const profit=choice===0?540:1140;
 const owed=choice===0?4460:3860;
 const entries=h=>h.entries.map(({day,dr,cr,value})=>[day,dr,cr,value]);
 const pre=through(18), plan=pre.adPlan+900;
 assert.equal(through(2).scoped,false);
 assert.equal(through(7).adPlan,2600);
 assert.equal(through(8).limit,false);
 assert.deepEqual(entries(pre.history[10]),[[11,'wrong','card',3200]]);
 assert.equal(through(11).a.card,3560); // $360 in materials is outside the campaign.
 assert.equal(through(16).budgetError,true);
 assert.equal(pre.a.wrong,3200);
 assert.equal(pre.a.ads,0);
 assert.equal(pre.adCost-pre.adPlan,600);
 assert.equal(plan,3500);
 assert.equal(plan-pre.a.ads,3500);
 assert.equal(plan-pre.adCost,300);
 const event=M.event(pre);
 assert.equal(event.n,19);
 assert.equal(event.role,'mkt');
 assert.match(event.story,/\$3,500 left/);
 assert.equal(event.opts[choice].detail,M.money(amount)+' commitment');

 const committed=through(19), h=committed.history[18];
 assert.equal(committed.creative,amount);
 assert.equal(committed.adCost+committed.creative,spend);
 assert.equal(spend-plan,gap);
 assert.equal(Boolean(committed.open.over),gap>0);
 assert.deepEqual(entries(h),[]);
 assert.equal(h.before.cash,50000);
 assert.equal(h.after.cash,h.before.cash);
 assert.equal(h.before.profit,460);
 assert.equal(h.after.profit,h.before.profit);
 assert.equal(committed.a.creative,0);

 const cleared=through(28);
 assert.equal(cleared.late,amount);
 assert.equal(cleared.a.creative,0);
 assert.equal(cleared.a.card,3560);
 assert.equal(cleared.a.card+cleared.late,owed);
 assert.deepEqual(entries(cleared.history[27]),[]);
 assert.equal(M.amounts(cleared).profit,1440);
 const accrued=through(29);
 assert.equal(accrued.accrued,true);
 assert.deepEqual(entries(accrued.history[28]),[[29,'creative','owed',amount]]);
 assert.equal(accrued.a.wrong,3200);
 assert.equal(accrued.a.ads,0);
 assert.equal(M.amounts(accrued).profit,1440-amount);
 const state=through(30), a=state.a, m=M.amounts(state);
 assert.equal(state.closed,true);
 assert.deepEqual(entries(state.history[29]),[[30,'ads','wrong',3200]]);
 assert.equal(a.ads,3200);
 assert.equal(a.wrong,0);
 assert.equal(a.ads+a.creative,spend);
 for(const key of ['cash','profit','liabilities','assets','op']){
   assert.equal(m[key],M.amounts(accrued)[key],'Department correction affected '+key);
 }
 assert.equal(state.sold,1100);
 assert.equal(state.lost,550);
 assert.equal(a.revenue,13080);
 assert.equal(a.cost,5500);
 assert.equal(m.gross,7580);
 assert.equal(m.op,6140+amount);
 assert.equal(m.profit,profit);
 assert.equal(a.owed,amount);
 assert.equal(a.card,3560);
 assert.equal(m.liabilities,owed);
 assert.equal(a.ar,6000);
 assert.equal(a.stock,2500);
 assert.equal(m.minutes,190);
 assert.equal(m.assets,m.liabilities+m.capital);
 assert.equal(m.queue,0);

 // The two bills differ. The bank is unchanged in April.
 const cashOut=state.journal.filter(j=>j.cr==='cash');
 assert.deepEqual(cashOut.map(j=>[j.day,j.dr,j.value]),[[25,'ap',8000],[26,'wages',2400],[26,'employee',180]]);
 const paid=cashOut.reduce((sum,j)=>sum+j.value,0);
 assert.equal(paid,10580);
 const collected=state.journal.filter(j=>j.day&&j.dr==='cash').reduce((sum,j)=>sum+j.value,0);
 assert.equal(collected,7080);
 assert.equal(m.cash,50000+collected-paid);
 assert.equal(m.cash,46500);

 // The customer packet must describe the very same charge, report and decision.
 const media=fieldCases.company(picks).find(row=>row.key==='media');
 assert.equal(media.id,'coding');
 assert.match(media.example,/April 11.*\$3,200.*Sales/);
 assert.match(media.cause,/April 30/);
 assert.match(media.scale,/\$3,500.*\$3,500.*\$300/);
 assert(media.impact.includes(M.money(amount)+' on April 19'));
 assert.match(media.impact,gap?/\$600 over/:/exactly/);
 assert.deepEqual(media.records.map(r=>r[1]),['$2,600','Sales','$300',M.money(spend)]);

 // Exercise the production comparison control in both directions.
 const click=company=>{
   const el={dataset:{company},closest:sel=>sel==='[data-company]'?el:null};
   for(const fn of listeners.click) fn({target:el});
 };
 click('month');
 picks.forEach((value,index)=>{
   click('pick:'+value);
   if(index<29)click('next');
 });
 const before=companyLab.context().choices;
 assert.deepEqual(before,picks);
 for(const fn of listeners.change)fn({target:{id:'gtCompare',value:'19'}});
 const html=main.innerHTML;
 assert(html.includes('You earned '+M.money(profit)+'.'));
 assert.match(html,gap?/\$600 over plan/:/matched the plan/);
 assert(html.includes('Profit changes by '+(choice?'−$600':'+$600')+'.'));
 assert(html.includes('<td>Profit</td><td>'+M.money(profit)+'</td><td>'+(choice?'$540':'$1,140')+'</td>'));
 assert(html.includes('<td>Bank cash</td><td>$46,500</td><td>$46,500</td>'));
 assert.deepEqual(companyLab.context().choices,before);
 assert.deepEqual(fieldCases.sample,sample);
};
const test=new Function('assert','choice',mock+src+'\n('+run.toString()+')()');
for (const choice of [0,1])test(assert,choice);
console.log('Verified both April 19 choices, customer evidence, ledger timing, cash, operating profit and the two comparison views.');
