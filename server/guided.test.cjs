const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},scrollIntoView:noop,showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;
const run=()=>{
 let draws=0;
 const good=(str,label)=>{assert(str.length>160,label);assert(!/undefined|\[object Object\]|NaN|>null</.test(str),label+' '+str.match(/.{0,40}(undefined|\[object Object\]|NaN|>null<).{0,40}/)?.[0]);draws++};
 const click=guide=>{
   const button={dataset:{guide},closest:q=>q==='[data-guide]'?button:null};
   for(const f of listeners.click)f({target:button});good(main.innerHTML,guide);
 };
 const panels=ctx=>{
   good(customerMap.render(ctx),'org map '+ctx.id);
   for(const k of ['money','product','explain'])good(caseTools.render(k,ctx),k+' '+ctx.id)
 };
 const G=guidedCourse;
 for(const c of G.cards){
   G.start(c.key);
   const ctx=G.context();
   assert.equal(ctx.key,c.key);
   panels(ctx);
   assert(discoveryRoom.closing(ctx.c,c.next).ok,c.next);
   for(const i of [1,0]){click('flip:'+i);assert(main.innerHTML.includes(c.stats[i][1]))}
   click('step:1');click('reveal');assert(main.innerHTML.includes(c.answer));
   click('step:2');
   for(const n of [0,1,2]){
     click('pick:'+n);assert(main.innerHTML.includes(c.notes[n]));click('retry')
   }
   for(const n of [0,1,2]){
     click('own');$('clCustom').value=c.asks[n].slice(1,-2).replaceAll('’',"'");click('send');
     assert.equal(G.state().free.good,c.best===n,c.key);
     assert.equal(G.state().free.a,c.reacts[n].slice(1,-1),c.key);
     assert.equal(G.state().free.tip,c.notes[n],c.key);
     click('retry')
   }
   click('own');$('clCustom').value=c.asks[c.best];click('send');assert(G.state().free.good);
   click('step:3');G.state().note=c.next;click('check');assert($('clCheck').innerHTML.includes('What works'));
   click('finish');assert(G.done(c.key),JSON.stringify([c.key,G.data().key,G.data().finished,G.state().step]));good(main.innerHTML,c.key);
   learningPath.go('training');good(main.innerHTML,'training');click('recap:0');
   assert(main.innerHTML.includes('Check my next step'));
   click('extend');good(main.innerHTML,'extended');assert(main.innerHTML.includes('Back to your short case'))
 }
 const example=fieldCases.company(fieldCases.sample)[0];
 assert(!discoveryRoom.closing(example,'Can Marketing review the April 19 report?').ok);
 assert(discoveryRoom.closing(example,'Can Marketing review the April 19 report on Tuesday?').ok);
 assert(!discoveryRoom.answer(example,[],'What does that mean?','vp').gained);
 for(const c of G.cards)for(let i=1;i<=4;i++){
  location.hash='#case/'+c.key+'/'+i;learningPath.init();assert.equal(G.state().step,i-1);assert.equal(G.card().key,c.key);
 }
 for(const c of cases)panels({id:c.id});
 for(const c of fieldCases.twins)panels({id:c.id,key:c.key,c});
 for(const picks of [fieldCases.sample,fieldCases.plain]){
  for(let day=1;day<=30;day++)panels({day,choices:picks.slice(0,day)});
  for(const c of fieldCases.company(picks))panels({c,key:c.key,id:c.id||'visibility'});
 }
 for(const key of ['home','library','training','company','tours','levers','workplace','calc','calls','practice','review','investigate','compare','observe','variations','reviews']){
   learningPath.go(key);good(main.innerHTML,key);
   for(const panel of ['money','product','explain','map']){learningPath.tool(panel);good($('kit').innerHTML,key+' '+panel)}
 }
 console.log('Verified '+draws+' guided screens, org charts, coaching and case tool renders.');
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert);
