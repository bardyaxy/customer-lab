const fs=require("fs"),assert=require("assert");
const sandboxPrefix=`const noop=()=>{},document={addEventListener:noop,getElementById:id=>id==='dialog'?{addEventListener:noop}:null,querySelectorAll:()=>[]},window={addEventListener:noop},setInterval=noop, ResizeObserver=class {observe(){}};`;
const src=['content','art','app','briefs','intent','simulation','stories','products','people','outcomes','coaching','numbers','learn','smalltalk'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n').replace('return {draw,begin,topic:', 'return {getRound:()=>round,respond,suggest,options,heard,assess,live,debrief,draw,begin,topic:');
const runner=()=>{
  let count=0;
  const s=simulator;
  console.log('how the guide is interpreted',Object.entries(s.options).map(([k,[r,q]])=>[k,questionModel.classify(q)]));
  for(const d of Object.values(caseNotes.data)){
   s.begin(null,d.id); const z=s.getRound();
   const ask=(r,q,k)=>{let a=s.respond(q,r,k||questionModel.classify(q));z.steps.push(a);assert(a.text&&!/undefined|null/.test(a.text));count++;return a};
   const c=fcase(d.id);
   assert.equal(questionModel.classify('What caused that?'),'cause');
   let pr=ask('am','I suggest Bill Pay. Can I show you a demo?');
   if(!pr.flags.includes('pitch'))console.log("pitch",pr);
   for(let i=0;i<8;i++)ask(...s.suggest());
   if(!s.heard().has('meeting')){throw Error('Guide did not reach a meeting in '+d.id)}
   if(d.id==='receipts'){
     for(const q of ['I recommend we purchase Bill Pay to stop chasing receipts','Can we review your flight data with Treasury on Friday?'])assert(ask('vp',q).flags.includes('fit'));
   }
   z.action=z.pick=z.id;assert(s.assess().gaps.some(g=>g[0]==='Timing'));
   for(const output of [s.debrief(),s.live()])assert(!/undefined|\[object Object\]/.test(output));
   s.begin(null,d.id);let n=s.getRound();n.action=n.pick=n.id;assert(s.assess().gaps.some(g=>g[0]==='Stakeholder balance'));
   for(const k of Object.keys(questionModel.examples))for(const r of ['vp','am']){let a=s.respond('Can you tell me more?',r,k);if(!a.text||/undefined/.test(a.text))throw Error(JSON.stringify(a));count++}
   const askAlt=(r,q)=>{let a=s.respond(q,r,questionModel.classify(q));n.steps.push(a);count++;return a};
   assert.equal(askAlt(c.speaker,c.ask).text,c.reply);
   assert.equal(askAlt(c.other,c.bridge).text,c.answer);
   askAlt("am","What caused that?");askAlt("vp","What gets held up?");
   let latest=askAlt("vp",c.close);assert(latest.gained.includes("meeting"),JSON.stringify(latest));
   s.begin(null,d.id);const lesson=discoveryLessons[d.id];
   const askStudent=(r,q)=>{const answer=s.respond(q,r,questionModel.classify(q));s.getRound().steps.push(answer);count++;return answer.text};
   assert.equal(askStudent('am','And for you, on the accounting side?'),d.signal);
   assert.equal(askStudent('am','Take me back to the last time this happened.'),d.example);
   assert.equal(askStudent('am',lesson.better),d.cause);
   assert.equal(askStudent('am','How many were like that last month?'),d.scale);
   assert.equal(askStudent('vp',lesson.bridge),d.impact);
   assert.equal(askStudent('vp','What would you want to be different?'),d.goal);
   s.begin(d.group);assert.notEqual(s.getRound().id,d.id);
  }
  console.log(count,"replies checked",cases.length,questionModel.count)
}
new Function("assert","countNoop",sandboxPrefix+src+'\n('+runner.toString()+')()')(assert,null);
