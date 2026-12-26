const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},scrollIntoView:noop,showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;
const run=()=>{
 const html=()=>main.innerHTML;
 const sample=fieldCases.sample.slice(),history=JSON.stringify(memory.april);
 assert.equal(view,'home');assert(html().includes('Run a tea company for three minutes'));learningPath.go('challenge');assert(html().includes('Can we shoot the new flavor?'));
 const fire=k=>{
  const b={dataset:{demo:k},closest:q=>q==='[data-demo]'?b:null};
  listeners.click.forEach(f=>f({target:b}));
  assert(!/NaN|undefined|\[object Object\]/.test(html()),k)
 };
 const ask=q=>{
  fire('write');$('cdTyped').value=q;
  listeners.submit.forEach(f=>f({target:{id:'cdForm'},preventDefault:noop}))
 };
 for(const branch of [['shoot'],['check','edit'],['check','shoot'],['shoot','swap']]){
  fire('reset');branch.forEach(fire);
  const edit=branch.includes('edit')||branch.includes('swap');
  assert(html().includes(edit?'on budget':'$600 over'));assert(html().includes('$46,500'));
  assert(html().includes('$540')&&html().includes('$1,140'));
  const ctx=decisionDemo.context();
  for(const id of ['money','product','explain'])assert(caseTools.render(id,ctx).length>180);
  assert(customerMap.render(ctx).length>300);
  fire('call');
  const qs=Array.from(html().matchAll(/data-demo="ask\d".*?>([^<]+)<\/button>/g),m=>m[1]);
  assert.equal(qs.length,3);
  for(let i=0;i<3;i++){
   fire('ask'+i);const expected=html();fire('questions');ask(qs[i]);assert.equal(html(),expected);fire('questions')
  }
  if(edit){ask('What made you choose the edit, and what did you give up?');assert(html().includes('last season'));fire('questions')}
  ask('We were $3,200 over budget.');assert(html().includes('variance I see'));fire('questions');
  ask('<img onerror="alert(1)">');assert(!html().includes('<img onerror='));
  fire('debrief');assert(html().includes('Two checks in Ramp'));fire('back');assert(html().includes('You asked Finance'));
 }
 assert.deepEqual(fieldCases.sample,sample);assert.equal(JSON.stringify(memory.april),history);
 console.log('Verified 4 challenge branches, all suggested and typed questions, record tools, budget corrections, local state and HTML escaping.');
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert);
