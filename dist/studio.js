// Shared evidence and dialogue for Observe, Investigate and Review.
const accountStudio=(()=>{
 const F=fieldCases,D=discoveryRoom,M=aprilModel,keys=D.order;
 const bx=(id,l,cl='outline',attr='')=>`<button type="button" data-fd="${id}" class="${cl}" ${attr}>${l}</button>`;
 const label=t=>`<div class="fdKicker">${t}</div>`;
 const tip=(title,body)=>`<section class="fdTip"><h3>${title}</h3><p>${body}</p></section>`;
 const buttons=(...parts)=>'<div class="fdButtons">'+parts.join('')+'</div>';
 const option=(v,l,on)=>`<option value="${v}" ${on?'selected':''}>${l}</option>`;
 const pick=(k,name,options)=>`<label class="fdPick"><span>${name}</span><select id="${k}">${options}</select></label>`;
 const sample=F.company(F.sample);
 const myMonth=()=>F.available()?F.company(memory.april.choices):[];
 const indexOf=(arr,key)=>Math.max(0,arr.findIndex(x=>x.key===key));
 let archive=null;
 const allLessons=()=>[...sample,...F.twins,...myMonth(),...(archive?[lookup(archive)]:[])];
 const lessonSource=(i,c)=>archive&&i===sample.length+F.twins.length+myMonth().length?archive:snapshot(kindAt(i),c.key);
 const twinIndex=k=>indexOf(F.twins,k);
 // A debrief that no longer matches a case is dropped. The others stay.
 const logged=l=>{
  const id=l?.id;if(!id||typeof id!=='object'||!['mine','sample','hidden'].includes(id.kind))return false;
  if(id.kind==='mine'&&!(Array.isArray(id.picks)&&id.picks.length===30&&id.picks.every(v=>v===0||v===1)))return false;
  return (id.kind==='hidden'?F.twins:sample).some(c=>c.key===id.key)
 };
 const mend=x=>({...x,last:Array.isArray(x.last)?x.last.filter(k=>F.twins.some(c=>c.key===k)):[],log:(Array.isArray(x.log)?x.log:[]).filter(logged).map(l=>({...l,topics:(Array.isArray(l.topics)?l.topics:[]).filter(k=>keys.includes(k)),evidence:(Array.isArray(l.evidence)?l.evidence:[]).filter(k=>keys.includes(k)),count:Number.isInteger(l.count)&&l.count>=0?l.count:0})).slice(0,20)});
 let saved=memory.amStudio?mend(memory.amStudio):{},lessonIndex=0,beat=0,unfold=false,weak=false,fade=false,compareA=0,compareB=1;
 let from='';
 let rounds={},source=F.available()?'mine':'sample',topic='media',review=null;
 const twin=k=>F.twins.find(x=>x.key===k);
 const stash=()=>{memory.amStudio=saved;persist()};
 const snapshot=(kind,key,picks)=>({kind,key,picks:kind==='mine'?[...(picks||memory.april.choices)]:undefined});
 function lookup(id){
   if(!id)return;
   if(id.kind==='hidden')return twin(id.key);
   return (id.kind==='mine'?F.company(id.picks):sample).find(c=>c.key===id.key)
 }
 function route(id){return id.kind==='hidden'?'variations':'investigate'}
 const kindName=k=>k==='mine'?'Your April':k==='hidden'?'Same complaint':'Example April';
 const kindAt=i=>i<sample.length?'sample':i<sample.length+F.twins.length?'hidden':'mine';
 const currentRoom=()=>rounds[view];
 const quote=(r,q,small=false)=>`<div class="fdQuote ${small?'compact':''}">${avatar(r,small?32:40)}<div><div class="fdWho"><b>${roleName(r)}</b></div><p>${safe(q)}</p></div></div>`;
 const title=(sub,h,other='')=>`<div class="fdLead"> <div>${label(sub)}<h1>${h}</h1></div>${other}</div>`;
 const dates=c=>chartLinks.april&&c.records?`<button type="button" class="inline" data-kit="map" data-record="${({media:'ads',supply:'bill',period:'creative',people:c.id==='receipts'?'displays':'bill',growth:'deposit'})[c.key]}">${icon('calendar',17)}See this record day by day</button>`:'';
 const found={agenda:'What they want from the meeting',workflow:'How the work gets done',example:'A real example',cause:'What caused it',contrast:'What it wasn’t',scale:'The numbers',impact:'What it changed for Finance',attempted:'What they’ve tried',goal:'What better looks like',owner:'Who owns it',confirm:'Your recap',meeting:'A next step'};
 const financeLink=c=>btn('professor:'+c.terms,icon('light',17)+'Explain '+c.terms.toLowerCase(),'inline');
 const modes=(act,arr,on)=>'<div class="fdModes">'+arr.map(([key,l])=>bx(act+':'+key,l,'','aria-pressed="'+(key===on)+'"')).join('')+'</div>';
 function repaint(top=true){
  simulator.stopMic();draw();if(top)jump()
 }
 function changeView(v){view=v;render()}
 function observe(){
  const list=allLessons();if(lessonIndex>=list.length)lessonIndex=0;
  const c=list[lessonIndex],k=keys[beat],m=D.line(c,k),r=m[0],ans=D.reply(c,k,r);
  const earlier=beat?keys[beat-1]:null;
  const prev=earlier?quote(D.line(c,earlier)[0],D.reply(c,earlier,D.line(c,earlier)[0]),true):quote('vp',c.intro[0],true)+quote('am',c.intro[1],true);
  const menu=pick('fdLesson','Pick a call',list.map((x,i)=>option(i,(archive&&i===list.length-1?'Earlier April':kindName(kindAt(i)))+' · '+x.topic,lessonIndex===i)).join(''));
  const plus=beat===keys.length-1;
  return title('Twelve short moments','Coached call',menu)+
  `<div class="fdRow fdCoachBar">${modes('style',[['show','Think aloud'],['hide','Try it first']],fade?'hide':'show')}${bx('stepin','Take over the call','outline')}</div>
  <div class="fdScrub" aria-label="Call timeline">${keys.map((x,i)=>bx('beat:'+i,D.goals[x],i===beat?'on':i<beat?'done':'','aria-pressed="'+(i===beat)+'"')).join('')}</div>
  <div class="fdWatch">
    <article class="fdPanel fdClip">
     ${label(beat?'What you just heard':'How it opens')}${prev}
     <div class="fdCoachLine">${label(weak?'A weaker question':'Account manager')}
     ${fade&&!unfold?`<h2>How would you respond?</h2><p>Say one question out loud. Then pick who to ask.</p>${bx('show','Show a good question','lime')}`:`<blockquote>“${weak?m[3]:m[1]}”</blockquote><span>To the ${roleName(r)}</span>`}</div>
     ${unfold?quote(r,weak?m[4]:ans):fade?'':buttons(bx('weak','Hear a weaker question','inline'))}
    </article>
    <aside class="fdPanel fdMind">${label('Coach · '+(beat+1)+' of '+keys.length)}
    <h2>${D.goals[k]}</h2>
    ${fade&&!unfold?`<p>What do you know now, and what are you guessing?</p>${bx('show','Compare your approach','outline')}`:
     weak?tip('Why this stalls',D.repair(k,c))+tip('Repair it',m[2])+bx('weak','See the stronger version','dark'):
     `<p>${m[2]}</p>${unfold?tip('What I hear',D.rationale(c,k))+bx('weak','Compare a weaker question','inline'):tip('What I’m listening for',D.listen(c,k))}`}
    <div class="fdFoot">${financeLink(c)}${bx('script','Full conversation','inline')}</div>
    </aside>
  </div>
  <div class="fdLead fdUnder">${bx('beat:'+Math.max(0,beat-1),'Back','outline',beat?'':'disabled')}${weak?bx('weak','Return to the expert call','dark'):!unfold?bx('show',fade?'Show the question and the reply':'Show the reply','dark'):plus?bx('rehearse','Try from the beginning','dark'):bx('beat:'+(beat+1),'Next · '+D.goals[keys[beat+1]],'dark')}</div>
  ${unfold&&!weak?alternate(c,k):''}
`
 }
 function alternate(c,k){
  if(!['example','cause','impact','contrast'].includes(k))return '';
  const other={media:'sync',sync:'coding',coding:'sync',supply:'physical',period:'approvals',approvals:'commit',people:'adoption',growth:'physical',receipts:'adoption',adoption:'receipts',physical:'commit',commit:'approvals'};
  const x=twin(other[c.key]);
  return `<details class="fdPanel fdAlt"><summary>What if the customer said something different?</summary>
   <p>Same question, different customer. Listen to where the answer sends you.</p>${quote('am',x.example,true)}
   ${tip('Change direction','“'+x.probe+'” '+x.reasoning)}${bx('other:'+x.key,'Watch this one','outline')}</details>`
 }
 function script(c){
  show('The complete call','<div class="fdModal">'+keys.map(k=>{const [r,q]=D.line(c,k);return '<h3>'+D.goals[k]+'</h3><p>'+q+'</p>'+quote(r,D.reply(c,k,r),true)}).join('')+'</div>',icon('chat'))
 }
 function welcome(hidden){
  const mine=F.available();if(source==='mine'&&!mine)source='sample';
  const list=source==='mine'?myMonth():sample,c=list[indexOf(list,topic)];
  const intro=hidden?F.opening:c.intro;
  const left=hidden?`<div class="fdVisual">${groveArt('close')}</div>`:
    `<div class="fdVisual">${groveArt(({media:'campaign',period:'close',growth:'sale',supply:'stock',people:'hire'})[c.key])}</div>`;
  return title(hidden?'One complaint, seven possible reasons':'Grove &amp; Tide',hidden?'Find the hidden cause':'Account meeting',
    hidden?btn('nav:compare','Compare causes','outline'):buttons(btn('nav:company',mine?'Review my month':'Run my own month','outline')))+
    `<div class="fdWelcome fdPanel">
      <div class="fdBrief">${left}${label(hidden?'Fictional customer':'Existing customer · Sparkling tea')}
       <h2>${hidden?'Find out what’s really wrong.':'You’re the account manager.'}</h2>
       <p>${hidden?'They always open with the same two lines. What’s behind them changes every time, and sometimes the fix isn’t yours to sell.':'Accounting and Finance lived through the same April. Find out what each of them knew, and when.'}</p>
      </div>
      <div class="fdLaunch">
       ${hidden?'':`<div class="fdRow">${!mine?label('Example April'):modes('source',[['sample','Example April'],...(mine?[['mine','My April']]:[])],source)}${pick('fdTopic','Conversation',list.map(x=>option(x.key,x.topic,c===x)).join(''))}</div>
       <p class="fdFine">${source==='mine'?'Uses the 30 decisions you made. The answers come from your own month.':mine?'Uses an example month. Pick My April to use your own.':'Uses an example month. Finish your own and you can use that instead.'}</p>`}
       ${quote('vp',intro[0])}${quote('am',intro[1])}
       ${buttons(bx('begin:guided','Call with a coach','dark'),bx('begin:solo','Call without hints','outline'))}
       <p class="fdFine">Ask in your own words, or use the coach’s drafts. Without hints, they may change the subject on you.</p>
       ${hidden?bx('studyfirst','Watch one first','inline'):bx('studyfirst','Watch one first','inline')}
      </div>
    </div>`
 }
 function compare(){
  const a=F.twins[compareA],b=F.twins[compareB];
  const make=(c,i)=>`<article class="fdPanel fdCompare">${pick('fdCompare'+i,'Case '+(i?'B':'A'),F.twins.map((x,n)=>option(n,x.topic,c===x)).join(''))}
   ${quote('am',c.signal,true)}
   ${tip('Ask Accounting',c.probe)}
   ${quote('am',c.cause,true)}
   ${tip('Ask the VP',c.bridge)}
   ${quote('vp',c.impact,true)}
   ${tip('What to try first',c.move)}
   ${buttons(bx('other:'+c.key,'Watch this call','outline'),financeLink(c))}</article>`;
  return title('Side by side','Compare causes',bx('shuffle','Shuffle the pair','outline'))+
   `<section class="fdBanner"><div>${label('Senior Accounting Manager')}<h2>“${F.opening[1]}”</h2></div>${bx('blind','Try a hidden cause','lime')}</section><div class="fdDuo">${make(a,0)}${make(b,1)}</div>`
 }
 function makeRoom(id,guide,take=0){
   const c=lookup(id),turns=[];
   for(const k of keys.slice(0,take)){const [r,q]=D.line(c,k);turns.push({...D.answer(c,turns,q,r,k),demo:true})}
   const v=route(id);
   rounds[v]={id,c,guide,turns,role:take?D.line(c,keys[take])[0]:'vp',draft:'',notes:'',plan:'',ended:false};
   changeView(v);
 }
 function start(hidden,guide){
   const id=hidden?snapshot('hidden',chooseTwin()):snapshot(source,topic);
   makeRoom(id,guide)
 }
 function chooseTwin(){
   let last=saved.last||[],pool=F.twins.filter(c=>!last.includes(c.key));
   if(!pool.length){last=last.slice(-1);pool=F.twins.filter(c=>!last.includes(c.key))}
   const k=random(pool).key;saved.last=[...last,k];stash();return k
 }
 function prepare(id,i=0){
  archive=id.kind==='mine'&&JSON.stringify(id.picks)!==JSON.stringify(memory.april?.choices)?id:null;
  const list=allLessons();lessonIndex=archive?list.length-1:list.findIndex((c,n)=>c.key===id.key&&kindAt(n)===id.kind);
  if(lessonIndex<0)lessonIndex=0;
  beat=i;unfold=false;weak=false;fade=false;changeView('observe')
 }
 function matches(steps){
   const s=D.getKnown(steps),k=D.nextKey(s);
   return {s,k}
 }
 function guidePanel(z){
   const {s,k:base}=matches(z.turns),last=z.turns.at(-1),k=z.next||last?.skill||base;
   const ask=k?D.line(z.c,k):null;
   return `<div class="fdPanel fdTutor"><div class="fdRow"><h3>${icon('light',19)} Call coach</h3>${bx('guide',z.guide?'Hide tips':'Show tips','inline')}</div>
    ${z.guide?`${z.next?tip('Your retry','Try that question again in your own words.'):last?.note?tip('On that turn',last.note):last&&keys.includes(last.gained)?tip('What you learned',D.rationale(z.c,last.gained)):''}
     ${ask?`<h2>${D.goals[k]}</h2><p>${ask[2]}</p><div class="fdDraft">${label('Ask '+roleName(ask[0]))}<p>“${ask[1]}”</p>${bx('draft','Use this draft','inline')}</div>`:s.has('meeting')?'<h2>They said yes</h2><p>You have a test, a person and a day. Finish the call to see how it went.</p><div class="fdButtons">'+bx('end','Finish the call','lime')+'</div>':'<p>Look at your notes. Can you say what both of them told you, and what you’d still check?</p>'}
    ${bx('evidence','What you know so far · '+keys.filter(x=>s.has(x)).length,'inline')}`:'<p>Hints are off. You’ll see what you missed after the call.</p>'}
    <label class="fdNote">Your notes<textarea id="fdNotes" rows="3" maxlength="1400" placeholder="Confirmed facts, open questions…">${safe(z.notes)}</textarea></label></div>`
 }
 function live(z){
   const {turns,c}=z,last=turns.at(-1),h=z.id.kind==='hidden';
   return title(kindName(z.id.kind),h?'A growing brand':'Grove &amp; Tide',buttons(bx('exit','Change case','inline'),bx('end','Finish the call','dark')))+
   `<div class="fdSession"><div class="fdPanel fdChat"><div class="fdChatTop"><span>${h?'Hidden cause':c.topic}</span><span>${turns.filter(t=>!t.demo).length} ${turns.filter(t=>!t.demo).length===1?'question':'questions'}</span></div>
    <div id="fdFeed" role="log" aria-live="polite">${quote('vp',c.intro[0],true)}${quote('am',c.intro[1],true)}
    ${turns.map((t,i)=>`<div class="fdOwn"><b>${t.demo?'Expert':'You'} · To ${roleName(t.r)}</b><p>${safe(t.q)}</p></div>${quote(t.r,t.a,true)}${t.aside?'<div class="fdCut">'+quote(t.aside.r,t.aside.text,true)+'</div>':''}`).join('')}</div>
    <form id="fdAsk"><div class="fdRow"><div class="fdModes">${['am','vp'].map(r=>bx('role:'+r,avatar(r,24)+(r==='am'?'Accounting':'VP Finance'),'','aria-pressed="'+(z.role===r)+'"')).join('')}</div></div>
    <div class="fdWrite"><textarea id="fdQuestion" aria-label="Your question" rows="2" maxlength="800" placeholder="Ask the ${roleName(z.role)}…">${safe(z.draft)}</textarea>
    ${bx('mic',icon('mic',18),'ib','id="fdMic" aria-label="Dictate question"')}<button type="submit" class="dark">Send</button></div>
    <div class="fdRow fdMeta">${last&&!last.demo?bx('correct','Read as “'+(last.small?'Small talk':D.labels[last.k]||'Clarify')+'”. Not what you meant?','inline')+bx('undo','Redo turn','inline'):'<span></span>'}</div></form>
   </div>${guidePanel(z)}</div>`
 }

 function confirmed(z){
  const t=z.turns;
  show('What do you know so far?',`<div class="fdModal">${keys.map(k=>{
    const hit=t.find(x=>x.gained===k)||t.find(x=>x.also===k);
    return tip(D.goals[k],hit?safe(hit.a):'Still open. '+D.line(z.c,k)[2])
  }).join('')}</div>`,icon('book'))
 }
 function gaps(z){
  const {turns,c,plan}=z,s=D.getKnown(turns),mine=turns.filter(x=>!x.demo),out=[];
  // `real` marks something that happened. Everything else is a question that was never asked.
  const add=(k,why,item,real=false,more={})=>{const at=item?turns.indexOf(item):-1;if(!out.some(n=>n.k===k||real&&n.real&&n.i===at))out.push({k,why,i:item?turns.indexOf(item):-1,real,...more})};
  for(const turn of mine.filter(t=>t.cut?.ok===false))add('cut',turn.cut.miss,turn,true,{who:turn.cut.who,say:turn.cut.say});
  for(const turn of mine.filter(t=>t.skill&&t.flag&&!s.has(t.skill)))add(turn.skill,turn.note,turn,true);
  const bad=mine.find(x=>!x.skill&&['early','fit'].includes(x.flag));
  if(bad)add(bad.flag==='fit'?'contrast':!s.has('example')?'example':!s.has('cause')?'cause':'impact',bad.note,bad,true);
  const stack=mine.find(x=>x.flag==='stacked');
  if(stack)add('workflow',stack.note,stack,true);
  if(!s.has('example'))add('example','You have the headline. One real case gives you something to follow.',mine.find(t=>t.gained==='workflow'));
  if(!s.has('cause'))add('cause','You don’t know why it happened yet. Ask about that same case.',mine.find(t=>t.gained==='example'));
  if(!s.has('impact'))add('impact','Accounting can’t tell you what the VP decided. Take the same case to Finance.',mine.find(t=>t.r==='am'&&t.gained==='cause'));
  if(!s.has('scale'))add('scale','Ask how many there were before you turn one case into a number.');
  const check=plan.trim()?D.closing(c,plan):null;
  if(check&&!check.ok)add(check.skill||'meeting',check.note);
  else if(!s.has('meeting')&&!check)add('meeting','Name the people, a day and what you’d look at together.',mine.find(t=>t.flag==='loose'),mine.some(t=>t.flag==='loose'));
  return out.slice(0,3)
 }
 // A strong call gets one harder question. It doesn't get invented faults.
 const stretch=(c,s)=>['contrast','owner','goal','attempted','confirm'].find(k=>!s.has(k));
 const details=z=>`<div class="fdRecord">${z.c.records?z.c.records.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join(''):''}</div>`;
 function trace(z){
   const {c,id}=z;if(!c.days)return '';
   const run=M.replay(id.picks||F.sample);
   return `<details class="fdPanel fdAlt"><summary>See it day by day in the April records</summary>${c.days.map(n=>{
     const h=run.history[n-1];
     return tip('April '+n+' · '+h.label,h.result)
   }).join('')}</details>`
 }
 function finish(z){
  simulator.exit();
  const misses=gaps(z);
  z.ended=true;z.gaps=misses;
  const reader={id:z.id,topics:misses.map(x=>x.k).filter(k=>Object.hasOwn(D.goals,k)),evidence:[...D.getKnown(z.turns)],count:z.turns.filter(x=>!x.demo).length,guided:z.guide,demo:z.turns.filter(x=>x.demo).length};
  saved.log=[reader,...(saved.log||[])].slice(0,20);stash();repaint()
 }
 function debrief(z,old=false){
  const {c,id}=z,t=z.turns||[],s=old?new Set(z.evidence):D.getKnown(t);
  const missing=old?z.topics.map(k=>({k,why:D.line(c,k)[2],i:-1})):z.gaps;
  const earned=keys.filter(k=>s.has(k)),real=missing.filter(m=>m.real).length,extra=stretch(c,s);
  const basics=[['example','One real case',c.example],['cause','Why it happened',c.cause],['scale','The numbers',c.scale],['impact','What it changed',c.impact]];
  return title('Review · '+kindName(id.kind),c.title,old?bx('reviewlist','All debriefs'):bx('transcript','Transcript'))+
  `<div class="fdBanner"><div>${label('Put the two sides together')}<h2>${D.recap(c)}</h2></div>${bx('watch','See a good version','lime')}</div>
  <div class="fdDuo"><section class="fdPanel fdSummary"><h2>${old?missing.length?'Where to go deeper':'This call held up':real?real===1?'One moment to retry':'Moments to retry':missing.length?'What you didn’t ask yet':'This call held up'}</h2>
   <p>${(n=>n+(n===1?' question':' questions'))(old?z.count:t.filter(x=>!x.demo).length)}, ${earned.length} of ${keys.length} steps covered${(old?z.demo:t.some(x=>x.demo))?', counting the ones you watched':''}</p>
   ${missing.map(({k,why,i,real:slip,who,say})=>{
     const step=say?[who,say]:D.line(c,k),at=i>=0?i:t.length;
     return `<div class="fdGap ${slip?'isReal':''}">${label(old?D.goals[k]:(slip?'What happened':'Not asked yet')+(D.goals[k]?' · '+D.goals[k]:''))}${i<0?'':slip?'<p>You asked the '+roleName(t[i].r)+' “'+safe(t[i].q)+'”</p><p>They said “'+safe(t[i].a)+'”</p>':'<p>A good moment was right after “'+safe(t[i].q)+'”</p>'}<p>${why}</p><b>Ask the ${roleName(step[0])}</b><blockquote>“${step[1]}”</blockquote>
     ${old?'':bx('retry:'+at+':'+k,icon('replay',16)+(i>=0?'Retry from this turn':'Ask it now'),'inline')}</div>`
   }).join('')||tip('What you confirmed',earned.map(k=>found[k]).join(' · '))+tip('Where it stops',c.boundaries)}
   ${!missing.length||real<2&&!old&&s.has('impact')&&extra?extra?tip('One step further','Ask the '+roleName(D.line(c,extra)[0])+' “'+D.line(c,extra)[1]+'”'):tip('Try a different explanation','Turn off the hints and see how your next question changes when the first answer changes.'):''}
   ${!old&&z.plan?tip('Your takeaway',safe(z.plan))+tip('Check your proposal',D.closing(c,z.plan).note):''}${!old&&z.notes?tip('Your notes',safe(z.notes)):''}
   ${tip('How I’d put it',c.move)}<blockquote>“${c.close}”</blockquote>
  </section>
  <section class="fdPanel fdSummary"><h2>What the records show</h2>${details(z)}
   ${basics.map(([k,l,text])=>`<div class="fdProof">${label(l+' · '+(s.has(k)?'Heard':'Not heard'))}<p>${text}</p></div>`).join('')}
   ${tip('Do the math',c.math)}${tip('Don’t say more than you know',c.boundaries)}
   ${buttons(financeLink(c),dates(c),c.tour?btn('tour:'+c.tour,'See it in Ramp','inline'):btn('nav:levers','Try the numbers','inline'))}
  </section></div>
  ${trace(z)}
  ${buttons(!old?bx('othercase','Choose another conversation','outline'):'',bx('again','Retry without hints','dark'),bx('blind','Same complaint, hidden cause'),btn('nav:compare','Compare explanations','outline'),btn('nav:sim','Try the Discovery room','outline'))}
  <p class="fdFine">The coach follows rules, so it can misread a question. You can correct it under your question during the call. Nothing leaves this device.</p>`
 }
 function reviews(){
  if(review)return debrief(review,true);
  const log=saved.log||[];
  return title('Your last 20 meetings','Call debriefs',bx('fresh','New call','dark'))+
   (log.length?`<div class="fdRoutes">${log.map((l,i)=>{
    const c=lookup(l.id);return bx('past:'+i,label(kindName(l.id.kind)+' · '+l.count+(l.count===1?' question':' questions'))+'<strong>'+c.title+'</strong><span>'+(l.topics.length?'Revisit '+l.topics.map(k=>D.goals[k].toLowerCase()).join(', '):'Nothing missed')+'</span><b>Open debrief</b>','fdRoute')
   }).join('')}</div>`:`<div class="fdPanel fdEmpty"><div>${groveArt('close')}</div><h2>No calls yet</h2><p>Finish a call and it shows up here, with what to work on next.</p>${buttons(btn('nav:investigate','Start a call','dark'),btn('nav:review','Other practice history','outline'))}</div>`)
 }
 function draw(){
  const z=currentRoom();
  const page=()=>view==='observe'?observe():view==='reviews'?reviews():view==='compare'?compare():!z?welcome(view==='variations'):z.ended?debrief(z):live(z);
  const back=(z?.c?.key===memory.course?.key||view==='observe'&&current()?.key===memory.course?.key)&&memory.course?.runs?.[memory.course.key]?.started?btn('nav:course',icon('book',17)+'Back to your short case','clReturn'):from==='invoice'&&(z?.c||current())?.key==='supply'?btn('nav:invoice','‹ Back to invoice 882','clReturn'):z?.id?.kind==='mine'?btn('nav:company','‹ Back to your April','clReturn'):'';
  main.innerHTML='<div class="fdWrap">'+back+page()+'</div>';
  const feed=$('fdFeed');if(feed)feed.scrollTop=feed.scrollHeight;
  const on=main.querySelector('.fdScrub .on');if(on&&on.parentElement)on.parentElement.scrollLeft=Math.max(0,on.offsetLeft-(on.parentElement.clientWidth-on.offsetWidth)/2)
 }
 function reveal(selector){
  const target=main.querySelector(selector);
  if(!target?.getBoundingClientRect)return;
  const rect=target.getBoundingClientRect(),box=main.getBoundingClientRect();
  if(rect.top<box.top||rect.bottom>box.bottom)target.scrollIntoView({block:'start'})
 }
 // A line that’s been said already comes back shorter. See smallTalk.again.
 function renew(z,t){
  const by=r=>[z.c.intro?.[r==='vp'?0:1]||'',...z.turns.filter(x=>x.r===r).map(x=>x.a)],x=smallTalk.again(t.a,{who:t.r,kind:t.k,mine:by(t.r),theirs:t.small?[]:by(t.r==='vp'?'am':'vp'),more:D.getKnown(z.turns).has('impact')?'':z.c.impact});
  if(!x)return;
  t.a=x.a;if(x.note&&!t.flag)t.note=x.note;if(x.gained&&t.gained!==x.gained)t.also=x.gained
 }
 function send(z,q,force){
  q=q.trim().slice(0,800);if(!q||z.ended)return;
  const cut=z.turns.at(-1)?.aside,turn=cut?D.handle(z.c,z.turns,q,z.role,cut,force):D.answer(z.c,z.turns,q,z.role,force);
  renew(z,turn);
  z.turns.push(turn);
  // Once per call without hints, somebody changes the subject.
  const n=z.turns.filter(x=>!x.demo).length;
  if(!z.guide&&!z.cut&&n>=2&&!turn.flag&&turn.k!=='meeting'){const a=D.aside((saved.log||[]).length,z.c);turn.aside=a;z.cut=a.key}z.next=null;z.draft='';repaint(false);
  if(window.innerWidth>=800)$('fdQuestion')?.focus({preventScroll:true});
  else reveal('.fdChat')
 }
 const micUI=()=>simulator.mic('fdQuestion','fdMic',t=>{currentRoom().draft=t});
 document.addEventListener('input',e=>{
   const z=currentRoom();if(!z)return;
   if(e.target.id==='fdQuestion')z.draft=e.target.value;
   if(e.target.id==='fdNotes')z.notes=e.target.value;
   if(e.target.id==='fdPlan')z.plan=e.target.value
 });
 document.addEventListener('submit',e=>{
   if(e.target.id!=='fdAsk')return;e.preventDefault();const box=$('fdQuestion');if(box.value.trim())send(currentRoom(),box.value);else box.focus()
 });
 document.addEventListener('keydown',e=>{
   if(e.target.id==='fdQuestion'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(currentRoom(),e.target.value)}
 });
 document.addEventListener('change',e=>{
   const el=e.target,v=el.value;
   if(!['fdLesson','fdTopic','fdCompare0','fdCompare1'].includes(el.id))return;
   menus.pick(el,()=>{
   switch(el.id){
    case 'fdLesson':lessonIndex=Number(v);beat=0;weak=unfold=false;break;
    case 'fdTopic':topic=v;break;
    case 'fdCompare0':compareA=+v;if(compareB===compareA)compareB=(compareA+1)%F.twins.length;break;
    case 'fdCompare1':compareB=+v;if(compareA===compareB)compareA=(compareB+1)%F.twins.length;break
   }
   repaint(false);menus.back($(el.id))
   })
 });
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-fd]');if(!el||el.disabled)return;
   const [act,v,u]=el.dataset.fd.split(':'),i=Number(v),z=view==='reviews'?review:currentRoom();
   const c=allLessons()[lessonIndex]||sample[0],k=keys[beat];
   if(act!=='mic')simulator.stopMic();
   if(dlg.open)dlg.close();
   switch(act){
    case 'beat':beat=i;unfold=weak=false;repaint(false);return reveal('.fdScrub');
    case 'style':fade=v==='hide';weak=unfold=false;return repaint(false);
    case 'weak':case 'show':{
     weak=act==='weak'?!weak:false;unfold=true;repaint(false);reveal('.fdCoachLine');return
    }
    case 'script':return script(c);
    case 'stepin':case 'rehearse':return makeRoom(lessonSource(lessonIndex,c),false,act==='stepin'?Math.min(keys.length-1,beat+(unfold&&!weak?1:0)):0);
    case 'other':return prepare(snapshot('hidden',v));
    case 'studyfirst':return prepare(view==='variations'?snapshot('hidden','receipts'):snapshot(source,topic));
    case 'watch':return prepare(z.id);
    case 'shuffle':compareA=(compareA+1+Math.floor(Math.random()*(F.twins.length-1)))%F.twins.length;compareB=(compareA+1+Math.floor(Math.random()*(F.twins.length-1)))%F.twins.length;return repaint(false);
    case 'source':source=v;return repaint(false);
    case 'begin':return start(view==='variations',v==='guided');
    case 'blind':return start(true,false);
    case 'role':z.role=v;repaint(false);$('fdQuestion')?.focus({preventScroll:true});return;
    case 'mic':return micUI();
    case 'guide':z.guide=!z.guide;return repaint(false);
    case 'draft':{const next=D.line(z.c,z.next||z.turns.at(-1)?.skill||matches(z.turns).k);z.role=next[0];z.draft=next[1];repaint(false);$('fdQuestion')?.focus();return}
    case 'evidence':return confirmed(z);
    case 'undo':{const last=z.turns.pop();if(last.aside)z.cut='';z.draft=last.q;z.role=last.r;repaint(false);$('fdQuestion')?.focus();return}
    case 'correct':return show('What did you mean?',`<p>Choose a different interpretation to replace only the last reply.</p><div class="fdButtons">${Object.entries(D.labels).map(([a,l])=>bx('fix:'+a,l,a===z.turns.at(-1).k?'dark':'outline')).join('')}</div>`);
    case 'fix':{const last=z.turns.pop();if(last.aside)z.cut='';z.role=last.r;return send(z,last.q,v)}
    case 'exit':return show('Change this case?',`<p>The current conversation and notes will be cleared. Your business decisions stay saved.</p>${buttons(bx('leave','Change case','dark'),btn('dismiss','Continue','outline'))}`);
    case 'leave':case 'othercase':rounds[view]=null;return repaint();
    case 'end':return show('What would you recommend?',`<div class="fdModal"><p>Say what you heard from both of them. Suggest a test, a person and a day, or say why you’d leave it alone.</p><label class="fdNote">Your close · Optional<textarea id="fdPlan" rows="5" maxlength="900" placeholder="Here’s what I heard…">${safe(z.plan)}</textarea></label>${buttons(bx('finish','See how it went','dark'),btn('dismiss','Keep talking','outline'))}<p class="fdFine">This shows what really happened. What you typed stays in this tab.</p></div>`,icon('book'));
    case 'finish':return finish(z);
    case 'retry':z.turns=z.turns.slice(0,i);z.next=Object.hasOwn(D.goals,u)?u:null;z.role=z.next?D.line(z.c,u)[0]:z.turns.at(-1)?.aside?.r||'vp';z.draft='';z.plan='';z.ended=false;z.guide=true;repaint();return reveal('.fdTutor');
    case 'again':return makeRoom(z.id,false);
    case 'fresh':return mine();
    case 'past':{const row=saved.log[i];review={...row,c:lookup(row.id)};return repaint()}
    case 'reviewlist':review=null;return repaint();
   }
 });
 // A guided case opens its own topic, independent of the last Practice selection.
 function open(key='media',mode='observe',step=0,origin='sample',picks=null){
   from=['invoice','company'].includes(view)?view:'';
   const own=Array.isArray(picks)&&picks.length===30,kind=twin(key)?'hidden':origin==='mine'&&(own||F.available())?'mine':'sample';
   const id=snapshot(kind,key,own?picks:undefined);
   if(!lookup(id))return false;
   const i=Number.isInteger(step)?Math.min(keys.length-1,Math.max(0,step)):0;
   if(dlg.open)dlg.close();
   if(kind!=='hidden'){topic=key;source=kind}
   if(mode==='observe')prepare(id,i);
   else if(mode==='brief'&&kind!=='hidden'){rounds.investigate=null;changeView('investigate')}
   else makeRoom(id,mode!=='solo',i);
   return true
 }
 function current(){
   if(view==='observe')return allLessons()[lessonIndex]||sample[0];
   if(view==='reviews')return review?.c||null;
   const z=currentRoom();
   if(view==='investigate')return z?.c||lookup(snapshot(source==='mine'&&F.available()?'mine':'sample',topic));
   if(view==='variations'&&z?.ended)return z.c;
   return null
 }
 // Whose April is on screen. Tools use it so a figure never comes from a different month.
 function april(){
  const id=view==='observe'?lessonSource(lessonIndex,current()||sample[0]):view==='reviews'?review?.id:currentRoom()?.id||(view==='investigate'?snapshot(source==='mine'&&F.available()?'mine':'sample',topic):null);
  return id?.kind==='mine'?{picks:id.picks.slice(),own:true}:id?.kind==='sample'?{picks:F.sample.slice()}:{}
 }
 function mine(key='media'){source=F.available()?'mine':'sample';topic=key;rounds.investigate=null;changeView('investigate')}
 function clear(){saved={};review=null;rounds={};archive=null;lessonIndex=0;beat=0;unfold=weak=fade=false}
 return {open,current,april,draw,mine,clear,showLog:()=>{review=null}}
})();
