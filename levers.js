// All timings, costs and adoption effects are fictional. Each calculation uses minutes
// before display rounding. No wage value is deducted from payroll or treated as cash.
const levers=(()=>{
 const fields={
  size:['Employees next month',100,500,10,500,''],
  add:['Additional reviewers',0,4,1,0,''],
  stock:['Inventory signoff',1,15,1,3,'day'],
  match:['Receipt chases prevented',0,100,5,0,'%'],
  fix:['Coding fixes prevented',0,100,5,0,'%'],
  people:['Employees today',50,500,10,100,''],
  active:['Charges per employee',1,10,1,5,''],
  miss:['Missing receipts',0,60,1,20,'%'],
  misc:['Incorrect coding',0,50,1,10,'%'],
  check:['Basic review per charge',0.5,5,.5,1,'min'],
  chase:['Time per receipt chase',1,20,1,6,'min'],
  adjust:['Time per coding fix',1,20,1,4,'min'],
  team:['Current reviewers',1,8,1,2,''],
  hours:['Hours per reviewer before close',8,120,4,32,'h'],
  late:['Work arriving at close',0,60,5,15,'%'],
  daily:['Daily hours per reviewer at close',1,8,1,5,'h'],
  due:['Forecast meeting',1,15,1,4,'day'],
  cost:['Monthly cost per reviewer',3000,18000,250,8000,'$'],
  paid:['Paid hours per month',140,190,5,160,'h'],
  fee:['Monthly cost of the changes',0,5000,50,0,'$']
 };
 const initial=Object.fromEntries(Object.entries(fields).map(([key,v])=>[key,v[4]]));
 const presets=[
  ['Scale the team',{},'Set next month to 100 employees, then drag to 500. Watch where the same reviewers run out of hours.'],
  ['Test receipt matching',{match:60},'The receipt pilot removes some chases. Why does the time it returns differ from the change in close days?'],
  ['Hire one reviewer',{add:1},'One more reviewer can absorb work. Check whether the workload itself went down and who would pay for the extra capacity.'],
  ['Find the hidden delay',{match:60,fix:50,stock:8},'Set both prevention rates to zero. Now restore them. Why does the forecast still have to wait?']
 ];
 const fmt=(n,precision=1)=>n.toLocaleString('en-US',{maximumFractionDigits:precision});
 const usd=n=>'$'+fmt(n,0);
 const hr=n=>n>0&&n<0.05?'&lt;0.1 h':fmt(n)+' h';
 const day=n=>'Day '+n;
 const measure=(key,v)=>{const unit=fields[key][5];return unit==='day'?day(v):unit==='$'?usd(v):fmt(v)+(unit==='%'?'%':unit?' '+unit:'')};
 const label=(n,unit)=>fmt(n)+' '+unit+(n===1?'':'s');
 const roundUp=x=>Math.max(0,Math.ceil(x-1e-9));
 function restore(){
  const data=memory.levers||{},p={...initial};
  for(const [k,[,min,max,step]] of Object.entries(fields)){
   const v=data[k];if(Number.isFinite(v))p[k]=Math.max(min,Math.min(max,min+step*Math.round((v-min)/step)));
  }
  p.preset=Number.isInteger(data.preset)&&presets[data.preset]?data.preset:0;
  return p
 }
 let p=restore();
 function calculate(x,people,trial){
   const count=x.team+(trial?x.add:0),vol=people*x.active,fail=vol*x.miss/100*(1-(trial?x.match:0)/100),errors=vol*x.misc/100*(1-(trial?x.fix:0)/100);
   const basic=vol*x.check/60,proof=fail*x.chase/60,coding=errors*x.adjust/60,total=basic+proof+coding;
   const available=count*x.hours,batch=total*x.late/100,excess=Math.max(0,total-batch-available),queue=excess+batch;
   const cardDays=roundUp(queue/(count*x.daily)),close=Math.max(cardDays,x.stock);
   return {count,vol,fail,errors,basic,proof,coding,total,available,batch,excess,queue,cardDays,close,forecast:Math.max(x.due,close),delay:Math.max(0,close-x.due)}
 }
 const scenarios=x=>[calculate(x,x.people,false),calculate(x,x.size,false),calculate(x,x.size,true)];
 const pill=(key,value,txt)=>`<button type="button" class="lvQuick" data-lv="set:${key}:${value}">${txt}</button>`;
 function slider(key){
  const [name,min,max,step]=fields[key];
  return `<div class="lvSlider"><div><label for="lv_${key}">${name}</label><output for="lv_${key}" id="lvOut_${key}">${measure(key,p[key])}</output></div>
   <input type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}" aria-valuetext="${measure(key,p[key])}" data-lv-input="${key}" id="lv_${key}"></div>`
 }
 function controls(){
   return `<section class="lvBox lvControls"><div class="lvSection"><h2>${icon('people')}Company</h2>
   ${slider('size')}<div class="lvLinks">${pill('size',100,'100 people')}${pill('size',500,'500 people')}</div>
   ${slider('add')}${slider('stock')}<p>The warehouse signs off separately. Both inventory and cards must be ready to close.</p></div>
   <div class="lvSection"><h2>${icon('tools')}Test a Ramp workflow</h2>
   ${slider('match')}<div class="lvLinks">${pill('match',60,'Try 60%') }${btn('tour:card','Receipt tour','lvText')}</div>
   ${slider('fix')}<div class="lvLinks">${pill('fix',50,'Try 50%')}${btn('tour:coding','Coding tour','lvText')}</div>
   <p>How much of the chasing and fixing could go away? These are guesses until you check them with a small test.</p>
   <button class="lvQuick" data-lv="clear" type="button">Clear both rates</button></div></section>`
 }
 function metrics(c){
   const stat=(title,val)=>`<div><span>${title}</span><strong>${val}</strong></div>`;
   return stat('Charges',fmt(c.vol))+stat('Review work',hr(c.total))+stat('Books close',day(c.close))+stat('Forecast',day(c.forecast));
 }
 function chart(a,b,c){
   const value=Math.max(a.total,b.total,c.total);
   const names=['Today','Same process','Your plan'];
   const bars=[a,b,c].map((v,i)=>`<div class="lvBarLine"><div>${names[i]} <small>${fmt(i?p.size:p.people)} people</small></div><div class="lvBar" aria-hidden="true">${['basic','proof','coding'].map(k=>`<i class="lv${k}" style="width:${v[k]/value*100}%"></i>`).join('')}</div><b>${hr(v.total)}</b></div>`).join('');
   const keys=[['basic','Review'],['proof','Receipts'],['coding','Coding']];
   return `<h2>Where the hours go</h2><p>Compare two ways to handle next month’s volume. Each bar counts active staff time.</p>
    <div class="lvChart">${bars}</div><div class="lvLegend">${keys.map(([k,t])=>`<span><i class="lv${k}"></i>${t} · ${hr(c[k])}</span>`).join('')}</div>`
 }
 function clock(b,c){
   const max=Math.max(c.forecast,b.forecast,6);
   function track(label,span,tone){
     return `<div class="lvTime"><span>${label}</span><div aria-hidden="true"><i style="width:${span*100/max}%" class="${tone}"></i><em style="left:${p.due*100/max}%"></em></div><b>${span?day(span):'Ready'}</b></div>`
   }
   const hold=c.cardDays>p.stock?'Card work finishes last':c.cardDays<p.stock?'Inventory finishes last':'Both teams finish together';
   const where=c.excess>1e-9?`${hr(c.excess)} spill into close. Another ${hr(c.batch)} arrive at cutoff.`:`The team clears the early work. ${hr(c.batch)} arrive at cutoff.`;
   const delay=c.delay?`The forecast slips by ${label(c.delay,'working day')}.`:`The forecast meeting stays on day ${p.due}.`;
   return `<div class="lvSplit"></div><h2>${hold}</h2><p>${where} ${delay}</p>
     <div class="lvTimeline">${track('Card review',c.cardDays,'lvbasic')}${track('Inventory',p.stock,'lvStock')}${track('Forecast',c.forecast,c.delay?'lvproof':'lvbasic')}</div>
     <div class="lvKey"><span></span>Scheduled forecast · Day ${p.due}</div>`
 }
 function advice(b,c){
   const saved=b.total-c.total,days=b.close-c.close,forecast=b.forecast-c.forecast;
   let coaching;
   if(c.cardDays<p.stock)coaching=`Inventory signoff sets the earliest possible close at day ${p.stock}. Ask who owns the stock count before proposing more card automation.`;
   else if(c.cardDays===p.stock)coaching=`Both teams finish on day ${c.close}. Changing either workstream alone can’t pull the date forward. Check what blocks each owner.`;
   else if(c.excess<1e-9)coaching='All the early work fits. Investigate why records arrive at cutoff before suggesting more reviewer hours earlier in the month.';
   else if(c.proof>=c.coding&&c.proof>0)coaching='Trace one missing receipt. Check whether the receipt already exists in an accessible inbox before suggesting matching.';
   else if(c.coding>0)coaching='Inspect one incorrect department. If a valid default points to the wrong team, check who chose that default and when it is reviewed.';
   else coaching='Ordinary review is driving the queue. Ask whether every charge needs the same level of human review.';
   const observation=`${saved>1e-8?hr(saved)+' of review work avoided':'Same review workload'} · ${days?label(days,'day')+' earlier close':'Same close date'} · ${forecast?label(forecast,'day')+' earlier forecast':'Same forecast date'}`;
   return `<div class="lvReading"><h3>${icon('light',19)} Compared with keeping the same process</h3><strong>${observation}</strong><p>${coaching}</p></div>`
 }
 function business(b,c){
   const released=Math.max(0,b.total-c.total),value=released*p.cost/p.paid,delta=p.add*p.cost+p.fee;
   const statement=delta?`The plan adds ${usd(p.add*p.cost)} in staffing and ${usd(p.fee)} in monthly program costs. Workload relief alone doesn’t pay either bill.`:'Payroll stays the same. Before claiming savings, confirm a real change in paid overtime, outside spend or a planned hire.';
   const minCount=Math.max(roundUp(c.batch/(p.daily*p.due)),roundUp(c.total/(p.hours+p.daily*p.due)));
   const fte=Math.max(0,minCount-c.count);
   const requirement=p.stock>p.due?'Even unlimited card reviewers can’t move the inventory signoff ahead of the forecast.':fte?`At these rates you would need ${label(fte,'more reviewer')} beyond your plan to finish card work by day ${p.due}. Check whether work can move earlier before adding staff.`:`The plan has enough coverage for day ${p.due}. Confirm that the team can really dedicate ${hr(p.hours)} per person before close.`;
   return `<div class="lvBox lvEconomy"><h2>What should Finance budget?</h2>
    <div class="lvFigures"><div><b>${hr(released)}</b>Time released</div><div><b>${usd(value)}</b>Value of staff time</div><div><b>${usd(delta)}</b>Added monthly cost</div></div>
    <p>${statement} ${requirement}</p></div>`
 }
 function workings(a,b,c){
  const row=(title,f)=>`<tr><th scope="row">${title}</th>${[a,b,c].map(v=>`<td>${f(v)}</td>`).join('')}</tr>`;
  return `<table><thead><tr><th>Monthly figures</th><th>Today</th><th>Same process</th><th>Your plan</th></tr></thead><tbody>
   ${row('Card charges',v=>fmt(v.vol))}${row('Receipt chases',v=>fmt(v.fail,2))}${row('Coding fixes',v=>fmt(v.errors,2))}
   ${row('Basic review',v=>hr(v.basic))}${row('Receipt work',v=>hr(v.proof))}${row('Coding work',v=>hr(v.coding))}${row('Total work',v=>hr(v.total))}
   ${row('Reviewers',v=>v.count)}${row('Available before close',v=>hr(v.available))}${row('Spillover',v=>hr(v.excess))}${row('Final batch',v=>hr(v.batch))}${row('At close',v=>hr(v.queue))}
   ${row('Card days',v=>v.cardDays)}${row('Books close',v=>day(v.close))}${row('Forecast',v=>day(v.forecast))}
   </tbody></table><h3>How your plan works</h3>
   <p><b>Volume.</b> ${fmt(p.size)} employees × ${p.active} charges per employee = ${fmt(c.vol)} charges. Assume every charge needs evidence. ${p.miss}% lack proof and ${p.misc}% need recoding before your changes.</p>
   <p><b>Exceptions.</b> ${fmt(c.vol)} × ${p.miss}% × ${100-p.match}% remaining gives ${fmt(c.fail,2)} expected receipt chases. ${fmt(c.vol)} × ${p.misc}% × ${100-p.fix}% remaining gives ${fmt(c.errors,2)} expected corrections. Counts may overlap. Each task takes separate time.</p>
   <p><b>Work.</b> Allow ${p.check} min per charge, ${p.chase} min per missing receipt and ${p.adjust} min per coding correction. Sum all three workloads and divide by 60 for ${hr(c.total)}.</p>
   <p><b>Queue.</b> Reserve ${p.late}% of work for cutoff. Before close, ${c.count} reviewers × ${hr(p.hours)} covers up to ${hr(c.available)}. Unfinished early work plus the final batch leaves ${hr(c.queue)} at close.</p>
   <p><b>Calendar.</b> Divide the remaining work by ${hr(c.count*p.daily)} of daily team capacity. Round up to ${label(c.cardDays,'working day')}. Card review and inventory run in parallel. The later finish determines close. Assume the forecast needs final books and can run that same day, starting on day ${p.due} at the earliest.</p>
   <p><b>Staffing.</b> Each reviewer can cover ${hr(p.daily*p.due)} during close by day ${p.due}, and ${hr(p.hours+p.daily*p.due)} including earlier work. Both the final batch and total workload must fit. Round reviewer needs up to whole people.</p>
   <p><b>Value.</b> Multiply hours released versus the same process by ${usd(p.cost)} monthly staff cost ÷ ${p.paid} paid hours. Added spending equals ${p.add} extra reviewers × ${usd(p.cost)} plus ${usd(p.fee)} in monthly program costs. Values exclude overtime, transition costs and any other effects.</p>
   <p>All assumptions are illustrative. Calculations use unrounded averages and show rounded estimates. Time before close and the following close window are separate allocations.</p>`
 }
 function conversation(b,c){
   const focus=c.proof>=c.coding&&c.proof>0?'receipt':c.coding>0?'coding':'review';
   const accounting=focus==='receipt'?'Tell me about the last receipt you chased.':focus==='coding'?'Where did the wrong one come from on the last charge you fixed?':'Which charges really need you?';
   const finance=c.delay?'When final numbers arrive after the meeting, what decision has to wait?':'If the reporting date stayed the same, what would you do with more time on the team?';
   const bridge=c.cardDays<p.stock?'If every card was ready tomorrow, who would we still be waiting on?':'When those items pile up, what else gets pushed back, if anything?';
   return `<div class="lvBox lvTalk"><h2>Take it into discovery</h2><p>These are estimates. Let the customer replace them with facts from the last close.</p>
     <div class="lvQuotes"><div><h3>${avatar('am',32)}Senior Accounting Manager</h3><blockquote>“${accounting}”</blockquote><p>Then ask “${bridge}”</p></div>
     <div><h3>${avatar('vp',32)}VP of Finance</h3><blockquote>“${finance}”</blockquote><p>Check whether the real stake is forecast timing, a hiring decision or time for other work.</p></div></div>
     <div class="lvFooter">${btn('nav:investigate','Investigate a customer','dark')}${btn('nav:words','Look up a finance word','outline')}</div></div>`
 }
 function assumptions(){
  const groups=[
    ['Volume and timing',['people','active','miss','misc','check','chase','adjust']],
    ['Team capacity',['team','hours','late','daily','due']],
    ['Costs in USD',['cost','paid','fee']]
  ];
  return `<details class="lvBox lvExpand"><summary>${icon('filter',19)}Edit model assumptions</summary>
   <p>These fictional inputs apply to all three columns. Only your plan includes additional reviewers, prevention rates and any cost of the changes. Use your own estimates for staffing and program costs.</p>
   <div class="lvEdits">${groups.map(([title,keys])=>`<section><h3>${title}</h3>${keys.map(slider).join('')}</section>`).join('')}</div></details>`
 }
 function chunk(x){
  const [a,b,c]=scenarios(x);
  return {
    Stats:metrics(c),Chart:chart(a,b,c)+clock(b,c)+advice(b,c),
    Economy:business(b,c),Work:workings(a,b,c),Talk:conversation(b,c)
  }
 }
 function draw(){
   p=restore();
   const content=chunk(p);
   main.innerHTML=`<div class="lvWrap">
    <div class="lvTitle"><div><span>Grove &amp; Tide · Fictional scenario</span><h1>Growth lab</h1></div>
    <button class="outline" data-lv="reset" type="button">${icon('replay',17)}Reset model</button></div>
    <p class="lvIntro">Can the same Accounting team support a bigger company? Change one thing and watch what happens to the forecast.</p>
    <div class="lvPresets">${presets.map(([name],i)=>`<button type="button" data-lv="try:${i}" aria-pressed="${p.preset===i}">${name}</button>`).join('')}</div>
    <p class="lvHint">${icon('light',20)}${presets[p.preset][2]}</p>
    <div class="lvStats" aria-live="polite" aria-atomic="true" id="lvStats">${content.Stats}</div>
    <div class="lvGrid">${controls()}<section class="lvBox lvChartBox" id="lvChart">${content.Chart}</section></div>
    ${assumptions()}<div id="lvEconomy">${content.Economy}</div>
    <details class="lvBox lvExpand"><summary>${icon('chart',19)}Compare the numbers and see the math</summary><div id="lvWork">${content.Work}</div></details>
    <div id="lvTalk">${content.Talk}</div>
   </div>`
 }
 function set(k,value){
   p[k]=value;
   const e=$('lv_'+k);
   e.value=String(value);e.setAttribute('aria-valuetext',measure(k,value));
   $('lvOut_'+k).textContent=measure(k,value)
 }
 function save(){memory.levers={...p};persist()}
 function update(){
  const output=chunk(p);for(const [k,v] of Object.entries(output))$('lv'+k).innerHTML=v;
 }
 document.addEventListener('input',e=>{
   const k=e.target.dataset?.lvInput;
   if(view!=='levers'||!Object.hasOwn(fields,k))return;
   set(k,Number(e.target.value));update()
 });
 document.addEventListener('change',e=>{
   if(view==='levers'&&Object.hasOwn(fields,e.target.dataset?.lvInput))save()
 });
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-lv]');if(!el||view!=='levers')return;
   const [act,key,v]=el.dataset.lv.split(':');
   if(act==='try'||act==='reset'){
    const n=act==='try'?Number(key):0;
    p={...initial,...presets[n][1],preset:n};save();draw();
    main.querySelector('[data-lv="'+el.dataset.lv+'"]')?.focus({preventScroll:true});
    return
   }
   if(act==='clear'){set('match',0);set('fix',0)}
   if(act==='set')set(key,Number(v));
   save();update()
 });
 return {draw}
})();
