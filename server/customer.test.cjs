const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;
const run=()=>{
 const D=discoveryRoom,F=fieldCases;
 const ms=F.company(F.sample)[0];
 for(const c of [...F.company(F.sample),...F.company(F.plain),...F.twins]){
   const turns=[];
   for(const k of D.order.slice(0,10)){
     const [r,q]=D.line(c,k);let turn=D.answer(c,turns,q,r);
     turns.push(turn)
   }
   for(const q of ['Could Finance meet Tuesday to review the travel policy?','Can we meet Thursday to review stuff?','Can accounting review this together next week?','Could Finance meet Tuesday to review something?','Does that sound right?'])assert(!D.answer(c,turns,q,'vp').gained, c.key+' '+q);
   assert(D.closing(c,c.close).ok, c.key+' close');
   for(const m of ['observe','investigate','solo']){
     assert(accountStudio.open(c.key,m,6),c.key+' '+m);
     if(view!=='variations')assert.equal(accountStudio.current()?.key,c.key);
     assert(!/undefined|\[object Object\]|NaN/.test(main.innerHTML),c.key+' '+m);
   }
 }
 const turns=['example','cause','impact','scale'].map(gained=>({gained}));
 for(const [q,expect] of [
 ['If I understand correctly, NetSuite rejected the charge and that cost you $3,200 in lost profit. Did I get that right?','conflict'],
 ['If I understand correctly, we were $3,200 over budget. Did I get that right?','conflict'],
 ['The department was wrong and this lost you $3,200 in profit. Did I get that right?','conflict'],
 ['Could Finance meet Tuesday to review the travel policy?','fit'],
 ['Had you seen the $300 before signing off on the shoot, what would you have done differently?','impact'],
 ['If you had the right report on the 19th, would you still have approved the shoot?','impact'],
 ['What was the impact of the wrong coding?','impact'],
 ['The sync did not fail. You approved creative based on the wrong budget. Did I get that right?','confirm'],
 ['Can Marketing and Accounting compare that campaign report on Tuesday?', 'meeting'],
 ['So the sync failed and you lost money, is that right?', 'conflict'],
 ]){
   const t=D.answer(ms,turns,q,'vp');console.log(q,t.gained||t.flag);assert.equal(t.gained||t.flag,expect,q)
 }
 console.log('Passed targeted checks.')
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert);
