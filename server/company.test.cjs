const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`
 const listeners={};const noop=()=>{},element={style:{},dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>element,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},showModal:noop,close:noop};
 const document={body:element,addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>id==='simMic'?null:element,querySelectorAll:()=>[]},window={addEventListener:noop,scrollTo:noop},setInterval=noop, ResizeObserver=class {observe(){}};
 const localStorage={getItem:noop,setItem:noop};
`;
const run=()=>{
 const M=aprilModel,T=groveTours,check=(label)=>{
  assert(main.innerHTML.length>240,label);const error=main.innerHTML.match(/.{0,30}(?:undefined|NaN|\[object Object\]|>null<).{0,30}/);
  assert.equal(error,null,label+' '+error)
 };
 const click=company=>{
   let el={dataset:{company},closest:x=>x==='[data-company]'?el:null};
   for(const fn of listeners.click)fn({target:el});check(company)
 };
 const change=(id,value)=>{for(const fn of listeners.change)fn({target:{id,value}});check(id)};
 check('start');
 const ids=Object.keys(T.all);
 for(const id of ids){
   const t=T.all[id];assert(roles[t.role]&&tools[t.tool]&&productStudy[t.tool]&&paths[t.icon],id);
   click('tour:'+id);change('gtTour',id);
   for(const i of [0,1]){
    click('toggle:'+i);
    for(let j=0;j<4;j++){
     click('stage:'+j);
     const v=t.make(i)[j];
     assert(main.innerHTML.includes(v.record));assert(main.innerHTML.includes(v.explain));
    }
   }
 }
 click('month');
 for(const pattern of [0,1,2,3]){
   const s=M.start(),decisions=[];
   for(let day=1;day<=30;day++){
    const e=M.event(s);
    assert.equal(day,e.n);assert(roles[e.role]&&fcase(e.caseId)&&T.all[e.tour],day);
    assert(main.innerHTML.includes(e.title));
    const choice=e.opts.length===1?0:pattern<2?pattern:(day+pattern)%2;
    if(e.opts.length===2)decisions.push(day);
    M.apply(s,choice);click('pick:'+choice);
    if(day<30){assert(main.innerHTML.includes(s.history.at(-1).result));assert(groveJourney(s).every(line=>main.innerHTML.includes(line)));click('next')}
    else{assert.equal(s.closed,true);assert(main.innerHTML.includes('What if you chose differently?'))}
   }
   for(const v of decisions){change('gtCompare',String(v));assert(main.innerHTML.includes('Alternate'))}
   for(const k of ['issues','guide','books','calendar','past:0','past:9','past:29','reset:9','rewind:9','reset','rewind:0'])click(k)
 }
 console.log('Rendered all 80 tour stages, 4 months, 4 sets of alternate runs, books, calendar, rewinds and daily handoffs.');
 const copy=s=>({...s,a:{...s.a},open:{...s.open},journal:[...s.journal],history:[...s.history]});
 let pathsChecked=0;
 function visit(s){
   if(s.day<30){
     let opts=M.event(s).opts;
     if(opts.length>1)visit(M.apply(copy(s),1));
     return visit(M.apply(s,0));
   }
   pathsChecked++;
   const a=s.a,m=M.amounts(s),repay=s.personal?180:0,credit=s.credit||0;
   assert(s.closed);assert.equal(m.queue,0);
   assert.equal(a.stock,5*(s.order-s.sold));assert.equal(a.cost,5*s.sold);
   assert.equal(s.sold+s.lost,800+s.demand);
   assert.equal(a.revenue,12*s.sold-credit);
   assert.equal(a.ar,12*s.sold-s.first*(credit?12:6));
   assert.equal(a.cash,50000+12*s.sold-credit-a.ar-5*s.order-s.people*2400-repay);
   assert.equal(m.profit,7*s.sold-credit-s.people*2400-360-s.adCost-s.creative-180-(s.rush?400:0));
   assert.equal(m.assets,m.capital+m.liabilities);
   assert.equal(a.card+a.owed,360+s.adCost+s.creative+180-repay+(s.rush?400:0));
   for(const k of ['goods','ap','deposit','employee','wrong'])assert.equal(a[k],0);
 }
 visit(M.start());assert.equal(pathsChecked,73728);
 console.log(pathsChecked,'April paths verified');
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert);
