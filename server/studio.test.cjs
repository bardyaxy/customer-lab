const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;
const run=()=>{
 const D=discoveryRoom,F=fieldCases;
 const good=(str,label)=>{assert(str.length>180,label);assert(!/undefined|\[object Object\]|NaN/.test(str),label+' '+str.match(/.{0,40}(undefined|\[object Object\]|NaN).{0,40}/)?.[0])};
 function testUi(step){good(main.innerHTML,step)}
 const click=fd=>{
   const button={dataset:{fd},closest:q=>q==='[data-fd]'?button:null};
   for(const f of listeners.click)f({target:button});testUi(fd)
 };
 const change=(id,value)=>{for(const f of listeners.change)f({target:{id,value,dataset:{}}});testUi(id)};
 const ask=q=>{$('fdQuestion').value=q;for(const f of listeners.submit)f({target:{id:'fdAsk'},preventDefault:noop});testUi(q)};
 const path=v=>{learningPath.go(v);testUi(v)};
 assert.equal(view,'home');path('cases');
 assert(main.innerHTML.includes('Where did the budget go?'));
 const ms=F.company(F.sample)[0];
 assert(ms.impact.includes('$600')&&ms.scale.includes('$3,500')&&ms.scale.includes('$300')&&ms.example.includes('$3,200'));
 assert.equal(F.twins.length,7);assert.equal(new Set(F.twins.map(c=>c.cause)).size,7);
 for(const c of [...F.company(F.sample),...F.company(F.plain),...F.twins]){
   const turns=[];
   for(const k of D.order){
     const [r,q]=D.line(c,k);let turn=D.answer(c,turns,q,r);
     assert.equal(turn.gained,k,c.key+' '+k+' '+turn.a);
     assert(turn.a&&turn.a.length>10);
     assert(D.listen(c,k).length>50&&D.repair(k).length>35);
     turns.push(turn)
   }
   assert.equal(D.nextKey(D.getKnown(turns)),undefined);
   assert.equal(D.answer(c,[],'Can I show you a demo?','am','push').flag,'early');
   assert.equal(D.answer(c,[],'What is the root cause?','am').gained,'example');
   assert.equal(D.answer(c,[],'How did that impact the business?','am').flag,'redirect');
   assert.equal(D.answer(c,[],'Who changed this?','am','owner').a,c.owner);assert(!/\b(?:I (?:check|match|keep|look after|verify|can pull)|We match)\b/.test(D.answer(c,[],'Who changed this?','vp','owner').a),c.key+' VP claims Accounting’s job')
 }
 memory.april={choices:F.plain};path('observe');
 for(let i=0;i<17;i++){
   change('fdLesson',String(i));
   for(let j=0;j<12;j++){click('beat:'+j);click('show');click('weak');click('weak')}
   click('stepin');click('end');click('finish');click('again');
   path('observe')
 }
 path('compare');change('fdCompare1','0');
 for(let i=0;i<7;i++){click('blind');click('role:am');ask('Give me a specific example.');click('guide');click('end');click('finish')}
 assert.equal(new Set(memory.amStudio.log.slice(0,7).map(x=>x.id.key)).size,7);
 accountStudio.mine();testUi('mine');click('begin:guided');
 click('role:am');ask('<b>Can you walk me through your process?</b>');
 assert(main.innerHTML.includes('&lt;b&gt;'));click('fix:example');click('undo');click('role:vp');ask('What did you think you had left?');
 click('end');click('finish');path('reviews');click('past:0');
 memory.april={choices:F.sample};
 click('watch');assert(main.innerHTML.includes('Earlier April'));
 click('stepin');click('end');click('finish');assert(main.innerHTML.includes(ms.title)===false);
 click('retry:0:impact');assert(main.innerHTML.includes('Your retry')&&main.innerHTML.includes('Bring in Finance'));
 click('draft');assert(main.innerHTML.includes(D.line(F.company(F.plain)[0],'impact')[1]));
 path('reviews');click('reviewlist');
 for(const v of ['home','investigate','variations','compare','workplace','levers','reviews','company','tours','observe'])path(v);
 console.log('Passed 17 coached calls with 12 scenes and alternate replies, 7 distinct hidden causes, historical April cases, saved debriefs and study routes.');
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert);

