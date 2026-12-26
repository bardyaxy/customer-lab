// A question taught in a walkthrough should also work in voice or typed practice.
for(const [id,d] of Object.entries(discoveryLessons)){
 questionModel.teach(d.better,'cause',id,'deeper');
 questionModel.teach(d.bridge,'impact',id);
 questionModel.teach(d.weak,'push',id);
 questionModel.teach(outcomeLessons[id][4],'impact',id);
}
for(const d of Object.values(productStudy))questionModel.teach(d.probe,'workflow',d.caseId);
for(const d of Object.values(peopleStudy)){
 questionModel.teach(d.probe,'workflow',d.caseId);
 questionModel.teach(d.bridge,d.partner==='vp'?'impact':'workflow',d.caseId)
}
questionModel.teach('And for you, on the accounting side?','workflow');
questionModel.teach('Where does somebody still have to step in by hand?','workflow');
questionModel.teach('How many were like that last month?','scale');
questionModel.teach('What would you want to be different?','goal');
questionModel.teach('Take me back to the last time this happened.','example');
function studyRecord(kind,id,ok){
 const results=memory.learningChecks||={};
 results[kind+':'+id]=!!ok;persist()
}
const learnLink=(section,key,label,style='inline')=>btn('learn:'+section+':'+key,label,style);
const studyGuide=(()=>{
 const tabs=[['basics','Money basics','book'],['products','Ramp products','tools'],['people','People','people'],['impact','Business impact','chart'],['math','Money lessons','wallet'],['discovery','Discovery','chat']];
 const options={
   basics:moneyStories.map((s,i)=>[String(i),s.title]),
   people:[['both','Accounting and Finance'],...Object.keys(roles).map(id=>[id,roleName(id)])],
   impact:cases.map(c=>[c.id,c.name])
 };
 options.discovery=options.math=options.impact;
 let topic='basics',focus='0',step=0,after=false,fork=false,day=0,match='',quiz=[],mentor=0;
 const arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
 const back='<span class="lnBack">'+arrow+'</span>';
 const lb=(cmd,body,style='inline',attrs='')=>'<button type="button" data-learn="'+cmd+'" class="'+style+'" '+attrs+'>'+body+'</button>';
 const topicNav=()=>topic==='discovery'?'':'<div class="lnNav" aria-label="Lesson topics">'+tabs.filter(x=>x[0]!=='discovery').map(([id,title,i])=>lb('topic:'+id,icon(i,17)+title,'lnTab '+(topic===id?'on':''),'aria-pressed="'+(topic===id)+'"')).join('')+'</div>';
 const byTopic=()=>options[topic];
 const record=()=>{if(topic==='discovery')memory.lastCallLesson=focus;memory.studyPlace={topic,focus,step,day,mentor};persist()};
 
 const tip=(title,words,ic='light')=>'<div class="lnTip">'+icon(ic,20)+'<div><h3>'+title+'</h3><p>'+words+'</p></div></div>';
 const quote=(person,words)=>'<div class="lnQuote">'+avatar(person,36)+'<div><b>'+roleName(person)+'</b><blockquote>“'+words+'”</blockquote></div></div>';
 const steps=list=>'<ol class="lnSteps">'+list.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
 const card=(heading,body)=>'<section class="lnCard"><h2>'+heading+'</h2>'+body+'</section>';
 const section=(title,p)=>'<h3>'+title+'</h3><p>'+p+'</p>';
 const titles={basics:'Follow the money',products:'How Ramp works',people:'Who does what',impact:'Why it matters',discovery:'Call library'};
 const picker=()=>`<label class="lnPicker">${icon(tabs.find(t=>t[0]===topic)[2],18)}<select aria-label="Choose a lesson" id="lessonPick">${byTopic().map(([key,name])=>'<option value="'+key+'" '+(key===focus?'selected':'')+'>'+name+'</option>').join('')}</select>${icon('chev',15)}</label>`;
 const pager=(items,pos,action)=>'<div class="lnPath" aria-label="Lesson steps">'+items.map((x,i)=>lb(action+':'+i,'<span>'+(i+1)+'</span>'+x,'lnStage '+(pos===i?'here':pos>i?'past':''),'aria-pressed="'+(i===pos)+'"')).join('')+'</div>';
 function open(t,k,restore=false){
   if(t==='products')return productGuide.page(k||'');
   const prev=focus,old=topic;topic=options[t]?t:'basics';
   if(!k&&['impact','discovery','math'].includes(topic))k=(old==='people'?(peopleStudy[prev]?.caseId||'cutoff'):old==='basics'?moneyStories[prev]?.lessons[step]?.[5]:prev);
   const place=memory.studyPlace||{};
   focus=byTopic().some(x=>x[0]===k)?k:byTopic()[0][0];
   step=restore&&topic==='basics'&&moneyStories[focus].lessons[place.step]?place.step:0;
   after=fork=false;day=restore&&[0,1,2].includes(place.day)?place.day:0;mentor=restore&&place.mentor>=0&&place.mentor<6?place.mentor:0;
   match='';quiz=[];view='learn';record();render()
 }
 function move(i){
  const items=byTopic(),index=items.findIndex(([k])=>k===focus);
  open(topic,items[(index+i+items.length)%items.length][0])
 }
 function foot(){
  let arr=byTopic(),j=arr.findIndex(([k])=>k===focus);
  return `<div class="lnEnd">${lb('prev',back+'Previous')}<span>${j+1} of ${arr.length} lessons</span>${lb('next','Next lesson'+arrow,'outline')}</div>`
 }
 function basics(){
   const story=moneyStories[focus],rows=story.lessons,row=rows[step];
   const [stage,headline,r,event,explanation,caseId,doc,label,value,fields,act,result,probe,term,connection]=row;
   const last=step===rows.length-1,c=fcase(caseId);
   return `<div class="lnStoryHead"><h2>${story.title}</h2><p>${story.intro}</p></div>
    ${pager(rows.map(x=>x[0]),step,'step')}
    <section class="lnBook">
     <div class="lnVisual ${focus==='1'?'blue':''}"><div class="lnSlip">
      <div class="lnDocket"><span class="lnIcon">${icon(c.icon,22)}</span>${doc}<span class="lnState ${after?'done':''}">${after?'Updated':'Original'}</span></div>
      <div class="lnBill"><p>${label}</p><strong>${value}</strong></div>
      <div class="lnFields">${fields.map(([k,x,y])=>'<div><span>'+k+'</span><strong class="'+(y&&y!==x?after?'yes':'no':'')+'">'+(after&&y?y:x)+'</strong></div>').join('')}</div>
      </div>
      ${lb('flip',after?icon('replay',16)+'See original':act+arrow,'dark lnFlip','aria-pressed="'+after+'"')}
      <small>An example. Nothing here is real money.</small>
     </div>
     <div class="lnExplain"><div class="lnSpeaker">${avatar(r,37)}<div><small>Step ${step+1} of ${rows.length}</small><b>${roleName(r)}</b></div></div>
      <h2>${headline}</h2><p>${event}</p><p>${explanation}</p>
      <div aria-live="polite">${after?tip('What changed',result,'check'):tip('Try it',act+'. Watch which numbers and records change, and which stay the same.','play')}</div>
      <div class="lnTurn">${lb('step:'+(step-1),back+'Back','inline',step?'':'disabled')}
      ${last?(focus==='0'?lb('other','Follow a supplier order'+arrow,'lime'):learnLink('impact',caseId,'Trace the impact'+arrow,'lime')):lb('step:'+(step+1),'Next · '+rows[step+1][0]+arrow,'lime')}</div>
     </div>
    </section>
    <div class="lnGrid lnBelow">${card('Connect it to what you know','<p>'+connection+'</p>'+section(term,professor.term(term).simple))}
    ${card('What to ask on the call','<blockquote>“'+probe+'”</blockquote><div class="lnLinks">'+learnLink('people',r,'Meet the role'+arrow)+learnLink('products',c.tool,toolName(c.tool)+arrow)+learnLink('impact',caseId,'Trace the impact'+arrow)+'</div>')}</div>
    <div class="lnEnd">${lb('step:0',icon('replay',16)+'Restart story')}${lb('other','Other story · '+moneyStories[1-Number(focus)].title+arrow,'outline')}</div>`
 }
 function optional(p,namer){
   if(!quiz.length)quiz=shuffle([focus,...p.distractors]);
   return `<details class="lnCheck" ${match?'open':''}><summary>Optional knowledge check</summary><p>${p.test}</p><div class="lnLinks">${quiz.map(k=>lb('match:'+k,namer(k),match&&k===focus?'lime':'outline',match?'disabled':'')).join('')}</div>
    ${match?tip(match===focus?'That fits.':'Start with '+namer(focus)+'.',p.why,match===focus?'check':'light'):''}</details>`
 }
 function people(){
   if(focus==='both'){
     const moments=['Morning of close','What they check','What changes'];
     return `<div class="lnStoryHead"><h2>One late charge, two different jobs</h2><p>A campaign just ended. A card charge hasn’t reached the monthly report. Follow both people through the same morning.</p></div>
      ${pager(moments,day,'day')}
      <div class="lnGrid">${['am','vp'].map(r=>`<article class="lnCard lnPortrait"><div class="lnSpeaker">${avatar(r,51)}<div><small>${roles[r][1]}</small><h2>${roleName(r)}</h2></div></div>
       <h3>${r==='am'?'Is the cost in the right month?':'Can we afford another event?'}</h3>
       <blockquote>“${peopleStudy[r].day[day]}”</blockquote>${learnLink('people',r,'Study this role'+arrow)}</article>`).join('')}</div>
      ${tip(['Listen for two deadlines','Ask for the missing link','Verify the decision'][day],['Accounting has a deadline to finish the records. Finance has a deadline to commit budget. Find out which one comes first.','Accounting can tell you if the expense is already in the total. Ask Finance which number they use to plan. They may already account for it elsewhere.','A corrected report is the operational result. What the VP actually changed is the business impact. Ask whether they adjusted, delayed or kept the next event.'][day])}
      <div class="lnTurn">${lb('day:'+(day-1),back+'Back','inline',day?'':'disabled')}${day<2?lb('day:'+(day+1),moments[day+1]+arrow,'lime'):learnLink('discovery','cutoff','Watch the call'+arrow,'lime')}</div>
      <h2 class="lnSubhead">Meet the rest of the company</h2><div class="lnRoster">${Object.keys(roles).map(r=>learnLink('people',r,avatar(r,30)+roleName(r),'chip')).join('')}</div>`
   }
   const r=focus,p=peopleStudy[r],other=p.partner,c=fcase(p.caseId);
   return `<div class="lnHero">${avatar(r,64)}<div><small>${roles[r][1]}</small><h2>${roleName(r)}</h2><p>${roles[r][2]}</p></div></div>
    <div class="lnGrid lnBelow">${card('A day in the role','<p>'+p.job+'</p>'+section('What they own',p.owns)+section('How they measure it',p.measure)+section('Where they need help',p.limit))}
    ${card('Follow the conversation',quote(r,p.friction)+section('Ask them','“'+p.probe+'”')+section('The handoff',p.handoff)+section('Bring in the '+roleName(other),'“'+p.bridge+'”')+learnLink('people',other,avatar(other,25)+'Meet the '+roleName(other)+arrow))}</div>
    <div class="lnPanel"><h3>Apply it to ${c.name.toLowerCase()}</h3><div class="lnLinks">${learnLink('impact',c.id,'Trace the impact'+arrow,'dark')}${btn('org:'+c.id,'Map the team','outline')}${btn('dir:Roles:'+r,'All related tools and problems','inline')}</div></div>
    ${optional(p,roleName)}${foot()}`
 }

 function impact(){
  const c=fcase(focus),h=caseNotes.data[focus],d=outcomeLessons[focus];
  return `<div class="lnStoryHead"><h2>${c.name}</h2><p>Start with the work. Change one fact and see which consequence still holds.</p></div>
   <div class="lnChain">
     ${[['am','What happened',h.example,d[0]],['am','Why it happened',h.cause,h.contrast],['vp','What Finance felt',h.impact,d[1]]].map(([r,title,words,why],i)=>'<section class="lnCard"><div class="lnNum">'+(i+1)+'</div><h2>'+title+'</h2>'+quote(r,words)+'<p>'+why+'</p></section>').join('')}
   </div>
   <section class="lnPanel"><div class="lnSplit"><h2>Change one fact</h2>${lb('fork',fork?icon('replay',16)+'Reset example':'Try another outcome'+arrow,'dark')}</div>
   <div aria-live="polite">${fork?section('Suppose this happens instead',d[2])+tip('How the impact changes',d[3]):section('What if the situation were different?',d[2])}</div>
   <h3>Ask the VP instead of assuming</h3><blockquote>“${d[4]}”</blockquote></section>
   <div class="lnGrid lnBelow">${card('What you can measure',quote('am',h.scale)+section('Track the change',c.measure)+learnLink('math',focus,'Walk through the numbers'+arrow,'dark'))}
     ${card('What you could change','<p>'+c.action+' '+c.why+'</p>'+section('What success sounds like','“'+h.goal+'”')+'<div class="lnLinks">'+learnLink('products',c.tool,toolName(c.tool)+arrow)+btn('org:'+focus,'Map the team'+arrow,'inline')+'</div>')}</div>
   <div class="lnPanel"><h3>Put both sides together</h3><p>“${h.signal}” is where the conversation starts. The VP’s decision gives you a reason to keep working on it.</p>${learnLink('discovery',focus,'Watch the discovery call'+arrow,'dark')}</div>
   ${foot()}`
 }
 function discovery(){
  const c=fcase(focus),h=caseNotes.data[focus],l=discoveryLessons[focus],outcome=outcomeLessons[focus];
  const you=q=>'<div class="lnQuote lnYou"><span class="initials">Me</span><div><b>You</b><blockquote>“'+q+'”</blockquote></div></div>';
  const moment=['Open','Example','Cause','Scale','Impact','Close'];
  const nextQ=you('We’ve got half an hour. What would make it useful for you?');
  const data=[
   ['Give both people a reason to talk',nextQ+quote('vp',caseNotes.families[h.group][1])+you('And for you, on the accounting side?')+quote('am',h.signal),
   'The VP gives you a priority. Accounting gives you a place to start. Even when you recognize the problem, you only have a headline.','Listen for the part that needs a person. Ask about a recent instance before guessing which product fits.'],
   ['Get out of generalities',you('Take me back to the last time this happened.')+quote('am',h.example),
   'Listen for “'+l.clue+'”. '+l.meaning,'An easy mistake is to ask “'+l.weak+'” '+l.trap],
   ['Find the moment it went wrong',quote('am',h.example)+you(l.better)+quote('am',fork?l.alternative:h.cause),
    fork?l.reason:coaching[focus][0],fork?'Ask next, “'+l.pivot+'”':'This distinction matters. “'+h.contrast+'”'],
   ['Establish the size of the problem',you('How many were like that last month?')+quote('am',h.scale),
    'Separate how often it happens from the effort or money involved. '+outcome[0],'Work from the units the customer gave you. Ask before treating one incident as a recurring cost. '+c.measure],
   ['Carry the detail to Finance',quote('am',h.cause)+you(l.bridge)+quote('vp',fork?outcome[2]:h.impact),
    fork?outcome[3]:coaching[focus][3],fork?'Ask what still requires work. If no decision changed, drop the original claim.':'You have heard a consequence. Now make sure it mattered enough to act on. “'+outcome[4]+'”'],
   ['Turn what you heard into a small test',you('What would you want to be different?')+quote('vp',h.goal)+you(c.close),
    c.why,'A useful next step makes it clear who will bring what and when. Check for constraints before promising a result.']
  ];
  const [headline,talk,why,coach]=data[mentor];
  return `<div class="lnStoryHead"><h2>${c.name}</h2><p>Follow one call with a customer. It stops at each step and tells you what to listen for.</p></div>
   ${pager(moment,mentor,'moment')}
   <div class="lnGrid lnCall">
    <section class="lnCard"><div class="eyebrow">Fictional call · ${mentor+1} of 6</div><h2>${headline}</h2><div class="lnTalk" aria-live="polite">${talk}</div></section>
    <section class="lnCard lnCoaching"><div class="lnSpeaker">${icon('light',21)}<h2>${fork?'How to adapt':'Why this works'}</h2></div><p>${why}</p>
     ${tip(mentor===1?'The tempting shortcut':mentor===5?'What makes it concrete':fork?'Change your question':'Coaching note',coach,mentor===1?'target':'chat')}
     ${[2,4].includes(mentor)?lb('fork',fork?icon('replay',16)+'Restore the original answer':'What if they answer differently?'+arrow,'outline'):''}
     ${mentor===3?learnLink('math',focus,'Explain the math'+arrow):''}
     ${mentor===5?quote('am',h.challenge)+section('Acknowledge the constraint','“That makes sense. Let’s start by checking one example together. What would you need to see before trying a change?”'):''}
    </section>
   </div>
   <div class="lnTurn">${lb('moment:'+(mentor-1),back+'Back','inline',mentor===0?'disabled':'')}${mentor===5?btn('rehearse:'+focus,'Try this call yourself'+arrow,'lime'):lb('moment:'+(mentor+1),(fork?'Return to original call · ':'Next · ')+moment[mentor+1]+arrow,'lime')}</div>
   <div class="lnLinks">${learnLink('impact',focus,'Why it matters'+arrow)}${learnLink('products',c.tool,'Study '+toolName(c.tool)+arrow)}${learnLink('people','both','Compare the two roles'+arrow)}</div>
   ${foot()}`
 }
 function draw(){
   if(topic==='math'){financeCoach.render(focus);return}
   main.innerHTML=`<div class="wrap lnPage">${topicNav()}<div class="lnTop"><h1>${titles[topic]}</h1>${picker()}</div>
    ${({basics,people,impact,discovery})[topic]()}
    <p class="lnFine">Made up examples. Who does what changes from company to company.</p></div>`;
   const path=main.querySelector?.('.lnPath');if(path){const now=path.querySelector('.here');if(now)path.scrollLeft=Math.max(0,now.offsetLeft-28)}
   explainTerms();
 }
 function showHere(key){
   const top=main.scrollTop;draw();main.scrollTop=top;
   const el=main.querySelector(key);
   if(el&&el.getBoundingClientRect().top<main.getBoundingClientRect().top-16)el.scrollIntoView({block:'start'})
 }
 function presentStage(){
   record();draw();
   const spot=main.querySelector('.lnPath');
   if(spot){const target=spot.querySelector('.here');if(target)spot.scrollLeft=Math.max(0,target.offsetLeft-spot.offsetLeft-40);
     main.scrollTop=main.clientWidth<740?main.scrollTop+spot.getBoundingClientRect().top-main.getBoundingClientRect().top-8:0}
 }
 document.addEventListener('change',e=>{if(e.target.id==='lessonPick')menus.pick(e.target,()=>{open(topic,e.target.value);menus.back($('lessonPick'))})});
 document.addEventListener('click',e=>{
   const el=e.target.closest('button[data-learn]');if(!el||view!=='learn'||el.disabled)return;
   const [action,arg]=el.dataset.learn.split(':');
   if(action==='topic'){if(topic!==arg)open(arg);return}
   if(action==='prev'||action==='next'){move(action==='prev'?-1:1);return}
   if(action==='other'){open('basics',String(1-Number(focus)));return}
   if(action==='step'){step=Number(arg);after=false;presentStage();return}
   if(action==='day'){day=Number(arg);presentStage();return}
   if(action==='moment'){mentor=Number(arg);fork=false;presentStage();return}
   if(action==='flip'){after=!after;showHere('.lnBook');if(main.clientWidth<740)main.querySelector('.lnFlip')?.scrollIntoView({block:'center'});return}
   if(action==='fork'){fork=!fork;showHere(topic==='discovery'?'.lnTalk':'.lnPanel');return}
   if(action==='match'){match=arg;studyRecord(topic,focus,arg===focus);showHere('.lnCheck');main.querySelector('.lnCheck .lnTip')?.scrollIntoView({block:'nearest'})}
 });
 return {draw,open,topicNav,isDiscovery:()=>topic==="discovery",mathPlace:id=>{focus=id;record()},restore:()=>{const x=memory.studyPlace||{};open(x.topic||'basics',x.focus,true)}}
})();
