// Nobody in a practice call says the same sentence twice. Both calls are typed into the way a visitor would, for a long time, with overlapping questions.
const {load}=require('./harness.cjs');
const asks=['What’s taking up most of your time?','Tell me about the last time that happened.','What happened?','Why did that happen?','What caused it?','How many of those do you have?','How often does it happen?','What does it cost you?','How long does it take?','What have you tried?','Did that help?','Who else is involved?','Who owns that?','What does that mean for you?','Why does that matter?','What gets held up?','What would you want instead?','How would you like it to work?','What did you do?','Can you walk me through it?','What’s your biggest concern?','Is it getting worse?','What happens if you do nothing?','Who decides?','What was missing?','Can you put a number on it?','And how does that affect you?','What else?','Tell me more.','Why?','Like what?'];
const run=async()=>{
 const bits=t=>t.match(/.*?[.?!]+[”"]?(?=\s|$)\s*|.+$/gs).map(x=>x.trim()),key=t=>t.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9$]+/g,' ').trim(),pick=l=>l[Math.floor(chance()*l.length)];
 const short=/^(?:thats all ive got on that one|i cant add anything to that|ive told you what i know there|what (?:else )?do you want|where do you want|thats really all i know about that|nothing beyond what i told you|thats what i know|try me with one thing|a bill a date or a person|i only know what i decided|accounting would know that)\b/;
 const examples=[],count={open:0,coached:0};let shorter=0;
 const watch=(room,name,[vp,am])=>{const said={am:new Map(bits(am).map(b=>[key(b),1])),vp:new Map(bits(vp).map(b=>[key(b),1]))};return (r,q,a)=>{
  count[room]++;assert(a&&!/undefined|null|NaN|\[object/.test(a),room+' '+name+' '+q+' → '+a);assert(!/Like I said, [A-Z](?!['’ ]|[A-Z])(?!ccounting|inance|arketing|ales|rocurement|egal|eceiving|reasury|perations|et|amp|pril|arch|une|ield|riday|onday)/.test(a),'capital letter: '+a);
  if(/^(?:\w+[.,] )?(?:Like I said|Same as before|Same question|The same|What (?:Accounting|the VP) told|Accounting (?:gave|told)|The VP told|That’s all I’ve|I can’t add|I’ve told you)/.test(a)){shorter++;if(examples.length<400)examples.push(name+' | '+r+' | '+q+' → '+a)}
  const other=r==='am'?'vp':'am',lead=/(?:Like I said|Same (?:question )?as before)/.test(a);
  for(const b of bits(a)){const k=key(b).replace(/^(?:like i said|same as before|same question as before) /,'');if(k.split(' ').length<5||short.test(k))continue;
   assert(!said[other].has(k)||said[r].has(k),room+' '+name+'. The '+(r==='vp'?'VP':'accountant')+' says the other person’s line: '+b);
   const n=said[r].get(k)||0;assert(!n||lead&&n<2,room+' '+name+'. Said '+(n+1)+' times: '+b+' ('+q+')');said[r].set(k,n+1)}
 }};
 const plain=t=>t.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();
 // The open call.
 memory.autoVoice=false;const ask=r=>{const b={dataset:{sim:'ask:'+r},closest:q=>q.includes('[data-sim]')?b:null};for(const f of listeners.click)f({target:b})};els.simText=el();
 for(let n=0;n<12;n++)for(const id of Object.keys(caseNotes.data)){
  simulator.resume(id);const lines=()=>[...html().matchAll(/<div class="svMsg [^"]*">[\s\S]*?<p>([\s\S]*?)<\/p>/g)].map(m=>plain(m[1])),see=watch('open',id,lines());
  for(let i=0;i<12;i++){const r=pick(['am','vp']),q=pick(data.asks);ask(r);$('simText').value=q;for(const f of listeners.submit)f({target:{id:'simAsk'},preventDefault:noop});await 0;await 0;await 0;
   see(r,q,lines().at(-1))}
 }
 // The call with a coach, and the one without hints.
 for(let n=0;n<10;n++)for(const c of [...fieldCases.company(fieldCases.sample),...fieldCases.twins])for(const mode of ['guided','solo']){
  memory.amStudio={log:[]};accountStudio.clear();if(!accountStudio.open(c.key,mode))continue;const see=watch('coached',c.key+' '+mode,c.intro);
  for(let i=0;i<12;i++){const r=pick(['am','vp']),q=pick(data.asks);press('fd','role:'+r);$('fdQuestion').value=q;for(const f of listeners.submit)f({target:{id:'fdAsk'},preventDefault:noop});
   const feed=html().slice(html().indexOf('id="fdFeed"')),one=feed.slice(feed.lastIndexOf('<div class="fdOwn">')),cut=one.indexOf('fdCut'),t=one.slice(one.indexOf('</div>'),cut<0?undefined:cut),a=t.match(/<p>([\s\S]*?)<\/p>/)?.[1];see(r,q,plain(a||''))}
 }
 // “What does it cost you?” goes to the VP, and the VP answers it. In both calls, before or after Accounting has given the number.
 for(const q of ['What does it cost you?','What’s that costing you?','What did the delay cost?','What did that end up costing?']){
  for(const c of [...fieldCases.company(fieldCases.sample),...fieldCases.twins])assert.equal(discoveryRoom.answer(c,[],q,'vp').k,'impact',c.key+' '+q);
  for(const [id,h] of Object.entries(caseNotes.data)){simulator.resume(id);ask('vp');$('simText').value=q;for(const f of listeners.submit)f({target:{id:'simAsk'},preventDefault:noop});await 0;await 0;await 0;assert(html().includes(safe(bits(h.impact)[0])),id+' '+q)}
 }
 // Nobody says “what I told you” about something the other person said.
 for(const c of fieldCases.twins){const t=[];for(const r of ['am','vp'])t.push(discoveryRoom.answer(c,t,'What have you tried?',r));assert(!/what I told you/.test(t[1].a),c.key+' '+t[1].a)}
 // A summary in your own words is heard as a summary. A right one gets a yes, and a wrong one doesn’t.
 const type=async q=>{$('simText').value=q;for(const f of listeners.submit)f({target:{id:'simAsk'},preventDefault:noop});await 0;await 0;await 0;return plain([...html().matchAll(/<div class="svMsg [^"]*">[\s\S]*?<p>([\s\S]*?)<\/p>/g)].at(-1)[1])};
 for(const [id,right,wrong] of [['close','So the work was done on Friday and it sat until Monday?','So the work wasn’t done on Friday and it sat until Monday?'],['approvals','So the approval went to an old inbox after the owner changed teams.','So the bill never arrived, and AP was still looking for the cartons?'],['renewal','So you tracked the billing date, and nobody was watching the date to cancel?','So the price went up without anyone telling you?']]){
  simulator.resume(id);ask('am');await type('What happened?');await type('And then?');const no=await type(wrong);assert(!/^That’s right/.test(no),id+' agrees with something wrong: '+no);const yes=await type(right);assert(/^That’s right/.test(yes),id+' '+right+' → '+yes);
 }
 return {count,shorter,examples}
};
load(run,{data:{asks}}).then(({count,shorter,examples})=>{
 if(process.env.SHOW)console.log([...new Set(examples)].slice(0,Number(process.env.SHOW)).join('\n'));
 console.log('Checked '+count.open+' replies in the open call and '+count.coached+' in the coached one. '+shorter+' came back shorter, and nobody said the same line twice.')
}).catch(e=>{console.error(e.message||e);process.exit(1)});
