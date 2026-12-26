// Customer Lab. Keep all views in this project and the case in memory when opening a tool.
const learningPath=(()=>{
 const G=guidedCourse, kit=$('kit'), labels=[['map','people','Org chart'],['money','chart','Financial impact'],['product','card','Product walkthrough'],['explain','light','Explain this concept']];
 const allowed='home game lab words products cases questions training library challenge invoice samewords course learn explore org tours calls observe company workplace levers calc investigate variations compare sim practice review reviews ask lines funnel'.split(' ');
 // Three tabs. Every other page belongs to one of them, so there is always one way back and one name.
 const tabs=()=>[['home','Home',homeIcon],['lab','Learn',icon('book',19)],['training','Practice',icon('chat',19)]];
 const inTab={lab:'game words products cases challenge invoice company tours course levers org workplace learn explore calc',training:'questions ask lines funnel calls samewords observe investigate variations compare sim practice review reviews'};
 const tabOf=k=>['home','lab','training','library'].includes(k)?k:Object.keys(inTab).find(t=>inTab[t].split(' ').includes(k))||'home';
 const names={questions:'What customers say',words:'Finance words',products:'Ramp products',challenge:'The $900 shoot, on your own',invoice:'The $8,000 bill, on your own',samewords:'Same words, different problems',company:'Run the company',tours:'Product tours',cases:'Six short cases',levers:'Growth lab',org:'Role walkthroughs',workplace:'Six desks',learn:'Lessons',explore:'Problem library',calc:'Impact calculator',lines:'Six quick lines',funnel:'How to go deeper',calls:'Call library',observe:'Coached call',investigate:'Account meeting',variations:'Find the hidden cause',compare:'Compare causes',sim:'Discovery room',practice:'Drills',review:'Study history',reviews:'Call debriefs'};
 // A word or a product has its own name, and one step back to the page it came from.
 const inside=k=>k==='words'?professor.title():k==='products'?productGuide.title():'';
 const nameOf=k=>['words','products'].includes(k)?inside(k)||names[k]:k==='ask'?questionRoom.name():k==='course'?G.card().short:names[k]||'';
 const topicForTour={card:'receipts',coding:'coding',budget:'visibility',stock:'delivery',bill:'approvals',expense:'repay',travel:'travel',cash:'funding',sync:'sync',accrual:'cutoff'};
 const currentView=()=>view==='company'&&companyLab.inTour()?'tours':view==='learn'&&studyGuide.isDiscovery()?'calls':view;
 const panel=(key,caption,css='',props='')=>'<button type="button" data-kit="'+key+'" class="'+css+'" '+props+'>'+caption+'</button>';
 const logo='<svg width="35" height="35" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#113d31"/><path d="M6 24 20 17 34 24 20 31.5Z" fill="#c6f680"/><path d="M6 16 20 8.5 34 16 20 23.5Z" fill="#c6f680" stroke="#113d31" stroke-width="2.1"/></svg>';
 const orgGlyph='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="6" rx="1.3"/><path d="M12 8.5V12m-7 3.5V12h14v3.5"/><rect x="2" y="15.5" width="6" height="6" rx="1.3"/><rect x="16" y="15.5" width="6" height="6" rx="1.3"/></svg>';
 const homeIcon='<svg class="icon" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 10 12 3 21 10v10H14v-6h-4v6H3z"/></svg>';
 function nav(){
   const k=currentView(),tab=tabOf(k),name=nameOf(k);
   // A game and a first visit have no tabs or tools. There’s one thing to do.
   const only=k==='game'?'fgOn':k==='home'&&gameRoom.waiting()?'fgFirst':'';
   for(const c of ['fgOn','fgFirst'])document.body.classList.toggle(c,c===only);
   document.body.classList.toggle('inner',!!name);
   const crumb=$('trail'),up=inside(k)?k:k==='course'?'cases':tab,label=inside(k)?names[k]:k==='course'?'Short cases':(tabs().find(t=>t[0]===tab)||tabs()[0])[1];
   if(crumb)crumb.innerHTML=name?btn('nav:'+up,'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>'+label,'ezBack','aria-label="Back to '+label+'"')+'<b>'+safe(name)+'</b>'+panel('map',orgGlyph+'<span>Org chart</span>','ib ezTrailOrg','aria-label="Org chart"'):'';
   const brand=btn('home',logo+'<span>Customer Lab</span>','brand','aria-label="Customer Lab home"');
   if(only)return brand;
   return brand+
    '<nav aria-label="Main">'+tabs().map(([id,t,ic])=>btn('nav:'+id,ic+t,tab===id?'active':'',tab===id?'aria-current="page"':'')).join('')+'</nav>'+
    '<div class="topright">'+btn('nav:library',icon('search',19)+'<span>Search</span>','clToolBtn'+(tab==='library'?' isOn':''),'aria-label="Search"')+'</div>'
 }
 function go(k){
   if(k==='game')return gameRoom.open();
   if(k==='first')return gameRoom.open('shoot');
   if(k==='company')return companyLab.startMonth();
   if(k==='tours')return companyLab.resumeTour();
   if(k==='words')return professor.page();
   if(k==='products')return productGuide.page();
   if(k==='calls')return studyGuide.open('discovery',memory.lastCallLesson||'receipts');
   if(k==='learn')return memory.studyPlace?.topic==='discovery'?studyGuide.open('basics','0'):studyGuide.restore();
   if(k==='ask')return questionRoom.start(questionRoom.at());
   if(k==='reviews')accountStudio.showLog();
   if(k==='review')reviewPane=memory.misses.length?'misses':memory.history?.length?'history':'saved';
   view=allowed.includes(k)?k:'home';render()
 }
 function sync(){
   if(typeof location==='undefined'||!window.history?.replaceState)return;
   const k=currentView(),hash=hashOf(k),here=window.history.state||{},mark=stories[k]?.().mark(),place=mark?k+':'+mark.at:'';
   const moved=location.hash!==hash||(mark&&here.place!==place),dest=location.pathname+location.search+hash;
   // A story keeps its place in the history entry. That covers Back, Forward and a refresh, and stays out of the address.
   try{window.history[moved&&here.lab&&!here.sheet?'pushState':'replaceState']({lab:true,place,mark:mark?.s},'',dest)}catch{}
 }
 const stories={game:()=>gameRoom,challenge:()=>decisionDemo,invoice:()=>invoiceStory,samewords:()=>sameWords};
 const hashOf=k=>k==='home'?'':k==='game'?'#game/'+gameRoom.at():k==='words'?'#words'+(professor.at()?'/'+professor.at():''):k==='products'?'#products'+(productGuide.at()?'/'+productGuide.at():''):k==='ask'?'#ask/'+questionRoom.at():k==='course'?'#case/'+G.card().key+'/'+(G.state().step+1):'#'+k;
 function init(){
   if(typeof location==='undefined')return companyLab.startMonth();
   const [spot,part]=(location.hash.slice(1)||'home').split('/'),mark=window.history?.state?.mark;
   if(mark&&Object.hasOwn(stories,spot))stories[spot]().recall(mark);
   const route=/^#case\/([a-z]+)\/([1-4])$/.exec(location.hash);
   if(route&&G.cards.some(x=>x.key===route[1]))return G.start(route[1],Number(route[2])-1);
   if(spot==='ask'&&discoveryAsks.all[part])return questionRoom.start(part);
   if(spot==='game')return gameRoom.open(part);
   if(spot==='words')return professor.page(part||'');
   if(spot==='products')return productGuide.page(part||'');
   go(spot)
 }
 // An open sheet gets its own history entry, so the phone's Back button closes it and the learner stays put.
 let closing=false,returned=false,looked='';
 const settled=()=>{const s=window.history?.state||{},k=currentView();return location.hash===hashOf(k)&&(!stories[k]||s.place===k+':'+stories[k]().mark().at)};
 const sheet=()=>{const h=window.history;if(h?.pushState&&h.state?.lab&&!h.state.sheet)try{h.pushState({...h.state,sheet:true},'',location.href)}catch{}};
 for(const el of [kit,dlg])el.addEventListener('close',()=>{if(kit.open||dlg.open||!window.history?.state?.sheet)return;closing=true;window.history.back()});
 window.addEventListener('popstate',()=>{
  if(closing){closing=false;return}
  if(kit.open||dlg.open){if(kit.open)kit.close();if(dlg.open)dlg.close();if(settled())return}
  returned=true;try{init()}finally{returned=false}
 });
 function getContext(){
  if(Object.hasOwn(stories,view))return stories[view]().context();
  let ctx={source:currentView()},id,role;
  const byRole=r=>cases.find(x=>allRoles(x).includes(r));
  const byTool=t=>cases.find(x=>x.tool===t)||cases.find(x=>x.related.includes(t));
  if(view==='ask')return questionRoom.context();
  if(['home','lab','cases','questions','lines','funnel','course','training','library','words'].includes(view))return G.context();
  if(['observe','investigate','reviews','variations','compare'].includes(view)){
    const c=accountStudio.current();
    if(c)return {...ctx,...accountStudio.april(),c,key:c.key,id:c.id||'visibility'};
    return {...ctx,blind:true}
  }
  if(view==='sim'){id=simulator.topic();if(!id)return {...ctx,blind:true}}
  if(view==='company'||view==='workplace'){
    const t=view==='company'?companyLab.context():workplace.context();
    return {...ctx,...t,id:t.id||topicForTour[t.tour]||'receipts'}
  }
  if(view==='org')id=current.id;
  if(view==='products')id=byTool(productGuide.at())?.id;
  if(view==='levers')id='close';
  if(view==='calc')id=impactLab.topic();
  if(view==='practice'&&drill&&!reverseMode)id=caseFor(drill)?.id;
  if(view==='explore'){
    role=mode==='Roles'?directory:null;
    id=directory?subset(mode,directory)[0]?.id:current.id
  }
  if(view==='learn'){
    const {topic,focus}=memory.studyPlace||{};
    if(topic==='people'){role=roles[focus]?focus:'am';id=peopleStudy[role]?.caseId||byRole(role)?.id}
    else if(topic==='basics')id=moneyStories[focus]?.lessons[memory.studyPlace?.step||0]?.[5]||'close';
    else id=focus
  }
  return fcase(id)?{...ctx,id,role}:G.context()
 }
 let context,kind;
 // Say where closing the sheet leads. The page underneath never moved.
 const back=()=>{
  const k=currentView(),n=k==='company'&&companyLab.context().day;
  return n?'Back to '+(memory.april?.choices?.length>=30?'your month':'April '+n):''
 };
 const lookup=x=>labels.find(t=>t[0]===x);
 function tool(k,keep=false,record='',form=0){
   if(!keep){context=getContext();simulator.stopMic();voicePlayer.hush()}
   context={...context,record:record||(keep?undefined:context.record),form:Number(form)||0};
   // From the Library, prefer the learner's own month once this record exists in it.
   const own=memory.april?.choices||[];
   if(record&&view==='library'&&own.length>1&&evidence.trail(record,own))context={record,choices:own.slice()};
   if(keep&&kind==='map'&&k!=='map'&&kit.querySelector('#cmRoot')){
     const selected=customerMap.selected();
     if(selected)context={id:selected,source:'map',blind:context.blind}
   }
   kind=k;
   const pick=lookup(k),cap=kit.open,menu=k==='menu',map=k==='map',neutral=context.blind&&!context.id;
   const item=([v,i,t])=>panel(v,(v==='map'?orgGlyph:icon(i,19))+t,v===k?'clActiveKit':'','aria-pressed="'+(v===k)+'"');
   const picker=context.blind?'<label class="clContext">Practice with a separate example<select id="clExample"><option value="">Choose a topic</option>'+cases.map(o=>'<option value="'+o.id+'" '+(o.id===context.id?'selected':'')+'>'+o.name+'</option>').join('')+'</select></label>':'';
   const scope=context.source==='map'&&k!=='map'?'<div class="clScope">Org chart example · '+safe(fcase(context.id).name)+'</div>':'';
   const body=menu?'<div class="clMenu">'+labels.map(item).join('')+btn('professor',icon('book',19)+'Finance words · English / فارسی')+(voicePlayer.can?btn('voices',icon(voicePlayer.isOn()?'sound':'mute',19)+'Voices are '+(voicePlayer.isOn()?'on':'off')):'')+btn('progress',icon('chart',19)+'My progress')+(G.state().started&&view!=='course'?btn('nav:course',icon('replay',19)+'Back to your short case'):'')+'</div>':picker+scope+(neutral?'<p class="clSeparate">The cause in practice stays hidden. Choose an example to explore without revealing the answer.</p>':map?'<section id="cmRoot">'+customerMap.render(context)+'</section>':'<section id="ctRoot">'+caseTools.render(k,context)+'</section>');
   kit.dataset.kind=k;
   kit.innerHTML='<div class="clKitTop"><h2>'+(menu?'Case tools':pick[2])+'</h2><span>'+(back()?panel('close',safe(back()),'clBack'):'')+panel('close',icon('close',22),'ib','aria-label="Close"')+'</span></div>'+(!menu?'<div class="clKitTabs">'+labels.map(item).join('')+'</div>':'')+'<div class="clKitBody">'+body+'</div>';
   if(!cap){kit.showModal();sheet()}else kit.querySelector('.clActiveKit')?.focus({preventScroll:true})
 }
 document.addEventListener('change',e=>{if(e.target.id==='clExample')menus.pick(e.target,()=>{if(!kit.open)return;context.id=e.target.value;tool(kind,true)})});
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-kit]');
   if(el){const k=el.dataset.kit;if(k==='close'){kit.close();return}return tool(k,kit.open,el.dataset.record,el.dataset.form)}
   if(!kit.open)return;
   if(e.target===kit){const r=kit.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)kit.close()}
   else if(e.target.closest('[data-act]'))kit.close()
 });
 // The path is seven games in three levels. Each one has the same four parts. Finding out why is the only part that gets longer.
 const stops=gameStories.map(g=>({key:g.key,level:g.level,act:'game:'+g.key,name:g.name,next:g.next,min:g.min,art:g.art,title:g.title,text:g.text,done:()=>gameRoom.done(g.key),open:()=>gameRoom.played(g.key)}));
 const twins=[
  {key:'count',tab:'training',act:'twins:count',name:'The count doesn’t match',next:'two customers, one complaint',min:5,art:'candle',title:'Two customers said the same thing.',text:'“The warehouse count doesn’t match what we were billed for.” The words match and the reasons don’t. You get three questions with each.',done:()=>sameWords.state().seen.includes('count'),open:()=>sameWords.started('count')},
  {key:'report',tab:'training',act:'twins:report',name:'The report was wrong',next:'the report that was wrong',min:5,art:'close',title:'“Marketing’s report was wrong again.”',text:'Two more customers and one more complaint. Three questions each again, and the coaching waits until the end.',done:()=>sameWords.state().seen.includes('report'),open:()=>sameWords.started('report')}
 ];
 // A game you've started comes first. Then the next one you haven't finished.
 const following=()=>{const left=stops.filter(x=>!x.done()),now=left.find(x=>x.key===gameRoom.at()&&x.open());return now||left.find(x=>x.open())||left[0]};
 // At the end of a stop, offer the next one so nobody has to go back and hunt for it.
 function onward(key,css='clAction'){const i=stops.findIndex(x=>x.key===key),x=stops.slice(i+1).find(x=>!x.done())||(i>=0?following():null);return x&&x.key!==key?btn(x.act,'Next, '+safe(x.next),css):''}
 function home(){
  if(gameRoom.waiting()){main.innerHTML=gameRoom.door();return}
  const x=following(),total=stops.length,did=stops.filter(s=>s.done()).length,days=memory.april?.choices?.length||0;
  const hero=x?{k:gameRoom.level(x.level)+'<span class="fgAbout">'+(x.open()?'Part '+gameRoom.part(x.key)+' of 4':'About '+x.min+' minutes')+'</span>',t:x.title,p:x.text,b:btn(x.act,x.open()?'Keep going':'Start','clAction clLime'),a:x.art}
   :{k:'You finished every game',t:'Now run the company yourself.',p:'Thirty days at Grove &amp; Tide. Hire, buy stock, pay bills and close the month.',b:btn('nav:company',days?'Keep going':'Start','clAction clLime'),a:'sale'};
  main.innerHTML='<div class="clWrap clHome"><section class="clHero"><div class="clPitch"><div class="clKicker">'+hero.k+'</div><h1>'+safe(hero.t).replaceAll('&amp;amp;','&amp;')+'</h1><p>'+hero.p+'</p><div class="clHeroAct">'+hero.b+'</div></div><div class="clPhoto">'+groveArt(hero.a)+'</div></section>'+
   '<section class="clPath"><div class="clHeading"><h2>Your games</h2><span>'+did+' of '+total+' done</span></div><div class="ezCols fgLevels">'+Object.entries(gameRoom.levels).map(([k,l])=>'<div class="ezCol"><h3>'+gameRoom.level(k)+'<span>'+l.what+'</span></h3><ol>'+stops.map((s,i)=>s.level!==k?'':'<li>'+btn(s.act,'<i>'+(s.done()?icon('check',15):i+1)+'</i><span>'+safe(s.name)+'</span><small>'+(s.open()&&!s.done()?'Started':s.min+' min')+'</small>','ezStop'+(s.done()?' isDone':s===x?' isNext':''),s===x?'aria-current="step"':'')+'</li>').join('')+'</ol></div>').join('')+'</div></section>'+
   '<details class="clMore fgMore"><summary>More to explore</summary>'+
   '<div class="clExtras">'+btn('nav:company','<span class="clArt">'+groveArt('sale')+'</span><span><b>Run the company</b><small>'+(days===30?'You closed the month. Look back at your choices.':days?'You’re on day '+Math.min(30,days+(memory.april.pending?0:1))+' of 30.':'Thirty days at a tea brand, from hiring to closing the books.')+'</small></span>','clExtra')+
   panel('map','<span class="clFaces">'+['vp','am','rep'].map(r=>avatar(r,42)).join('')+'</span><span><b>Org chart</b><small>Who does the work, who decides, and who feels it.</small></span>','clExtra')+'</div>'+
   '<p class="clDisclaimer ezFoot">'+(voicePlayer.can?btn('voices','Voices are '+(voicePlayer.isOn()?'on':'off'),'clLink'):'')+btn('progress','My progress','clLink')+btn('nav:words','Finance words','clLink')+btn('nav:library','Search everything','clLink')+'</p></details><p class="clDisclaimer ezMadeUp">An independent project. Not made or endorsed by Ramp or NetSuite. The companies, people and numbers are made up. The voices are AI.</p></div>'
 }
 const card=(k,art,name,text,state='')=>{const cap='<span class="ezPic">'+art+'</span><span class="ezCap"><b>'+name+'</b><small>'+text+'</small>'+(state?'<em>'+state+'</em>':'')+'</span>';return k==='map'?panel('map',cap,'ezCard'):btn(k,cap,'ezCard')};
 const tick=on=>on?icon('check',14)+'Done':'';
 // A short page. Four things to pick from, and everything else in one fold.
 const fold=(name,rows,more='')=>'<details class="clMore"><summary>'+name+'</summary>'+entries(rows)+more+'</details>';
 function lab(){
  const days=memory.april?.choices?.length||0;
  main.innerHTML='<div class="clWrap ezTab"><h1>Learn</h1><p class="clIntro">Look something up before a call.</p><div class="ezCards ezFour">'+
   card('nav:products','<span class="pdIcons">'+['card','receipt','plane','cart','invoice','sync','spark','bank'].map(k=>'<i>'+icon(k,22)+'</i>').join('')+'</span>','Ramp products','What each one does, how it helps and who cares about it.')+
   card('nav:words',groveArt('words'),'Finance words','Sixty six words, each with a picture and what to ask.')+
   card('map','<span class="ezFaces">'+['cfo','vp','ctrl','am','ap','mkt','wh','rep'].map(r=>avatar(r,46)).join('')+'</span>','Org chart','Fifteen people. What each one does, and what they can’t see.')+
   card('nav:company',groveArt('sale'),'Run the company','Thirty days at a tea brand, from hiring to closing the books.',days===30?tick(1):days?'Day '+days+' of 30':'')+'</div>'+
   fold('More to learn',[['nav:cases','Six short cases','One problem at a time, from the desk to the VP'],['nav:levers','Growth lab','Change one thing and see what really speeds up the close'],['nav:workplace','Six desks','One record, seen from six different chairs'],['nav:tours','Product tours','What the employee, Ramp, Accounting and NetSuite each show'],['mixups','Easy to mix up','Nine pairs of words, side by side'],['nav:library','Search everything','Say it the way you’d say it out loud']])+'</div>'
 }
 // Everything in the lab, under the same names the pages use.
 const groups=[
  ['book','Learn',[
   ...stops.map(s=>[s.act,s.name,gameRoom.levels[s.level].name+'. '+s.text]),['nav:challenge','The $900 shoot, on your own','The same story with nobody guiding you. Ask your own questions'],['nav:invoice','The $8,000 bill, on your own','Follow the bill from the order to the payment, and ask your own questions'],['nav:company','Run the company','Thirty days at a tea brand, from hiring to closing the books'],['nav:cases','Six short cases','One problem at a time, from the desk to the VP'],['nav:workplace','Six desks','The same record, seen from six different chairs'],['learn:basics:0','Follow the money','Charges, the books and the close'],['nav:words','Finance words','Sixty six words in nine groups, in English or فارسی'],['mixups','Easy to mix up','Nine pairs of words, side by side']]],
  ['question','Questions',[
   ['nav:questions','What to ask','Eighteen things customers say, and where to go from each one'],['nav:lines','Six quick lines','They say something, and you find the clue'],['nav:funnel','How to go deeper','The steps of a strong call, with examples'],['nav:calls','Call library','A worked call for each problem']]],
  ['chat','Practice',[
   ['nav:samewords','Same words, different problems','Two customers, one complaint and two causes'],['nav:observe','Coached call','A longer call in twelve steps, with a coach'],['nav:investigate','Account meeting','Look into the tea brand, or your own month'],['nav:variations','Find the hidden cause','A familiar complaint with seven possible reasons'],['nav:compare','Compare causes','What separates two similar complaints'],['nav:sim','Discovery room','A free call about any of seventeen problems'],['nav:practice','Drills','Pick the strongest next question']]],
  ['people','People',[
   ['map','Org chart','Who does the work, who decides and who feels it'],['map:ads','Follow one transaction','Pick a date and see what each person can see'],['learn:people:both','Accounting and Finance','The two people in the room, side by side'],['nav:org','Role walkthroughs','Follow a problem from desk to desk'],['dir:Teams:Accounting','Teams','Departments and their problems'],['dir:Roles:am','Roles','What each person does and what they’re measured on']]],
  ['tools','Ramp products',[
   ['nav:tours','Product tours','What the employee, Ramp, Accounting and NetSuite each show'],['nav:products','Ramp products','What each one does, who it helps and why they care'],['dir:Tools:expenses','Tools and problems','Match a feature to the right problem'],['nav:explore','Problem library','Seventeen problems, and what sits behind each one']]],
  ['chart','Money and impact',[
   ['nav:levers','Growth lab','Test what really delays the close'],['learn:impact:coding','Business impact','Link everyday work to decisions'],['learn:math:receipts','Money lessons','Work through the assumptions'],['nav:calc','Impact calculator','Change the numbers and check the math']]],
  ['save','Your history',[
   ['nav:review','Study history','Bookmarks, missed cases and past calls'],['nav:reviews','Call debriefs','Notes from your account meetings'],['progress','My progress','What you’ve finished so far']]]
 ];
 const entries=rows=>'<div class="clEntries">'+rows.map(([k,n,d])=>{const cap='<span><b>'+safe(n)+'</b><small>'+safe(d)+'</small></span>';return k.split(':')[0]==='map'?panel('map',cap,'clEntry',k.length>3?'data-record="'+k.slice(4)+'"':''):btn(k,cap,'clEntry')}).join('')+'</div>';
 function results(term=''){
   const q=term.trim();let found=groups,close=false;
   if(q){
    const all=[...groups,
     ['question','What to ask',discoveryAsks.order.map(k=>['ask:'+k,'“'+discoveryAsks.all[k].say+'”',discoveryAsks.all[k].name])],
     ['search','Six short cases',G.cards.map(c=>['guide:'+c.key,c.short,c.title])],
     ['people','People',Object.keys(roles).map(r=>['dir:Roles:'+r,roleName(r),roles[r][1],roles[r].slice(2).join(' ')])],
     ['tools','Ramp products',Object.keys(tools).map(k=>['product:'+k,toolName(k),productGuide.all[k].line,tools[k][2]+' '+productGuide.name(k)])],
     ['book','Easy to mix up',mixups.keys.map(k=>['mixups:'+k,mixups.title(k)+'?',mixups.all[k].ask,mixups.all[k].one+' '+mixups.all[k].two])],
     ['invoice','April records',evidence.records(fieldCases.sample).map(t=>['map:'+t.id,t.name,aprilModel.money(t.amount)+' · '+t.source,[t.vendor,t.owner].join(' ')])],
     ['book','Finance words',professor.names().map(n=>{const t=professor.term(n);return ['words:'+t.id,n,t.line,[...t.alias,t.fa].join(' | ')]})],
     ['light','Problems',cases.map(c=>['case:'+c.id,c.name,c.desc,c.group+' '+c.quote])]
    ].map(([i,label,rows])=>[i,label,rows.map(([k,n,d,m=''])=>[k,n,d,m+' | '+(finder.plain[k]||'')])]);
    ({groups:found,close}=finder.pick(q,all))
   }
   if(q&&!found.length)return '<div class="clNone"><p>Nothing found. Describe it the way you’d say it, or start with one of these.</p><div class="clTry">'+['slow close','pay a supplier','wrong department','who approves'].map(x=>'<button type="button" class="chip" data-find="'+x+'">'+x+'</button>').join('')+'</div></div>';
   return (close?'<p class="clNear">No page matches every word. These come closest.</p>':'')+found.map(([i,label,rows])=>'<details '+(q?'open':'')+'><summary>'+icon(i,22)+label+icon('chev',18)+'</summary>'+entries(rows)+'</details>').join('')
 }
 function library(){
   main.innerHTML='<div class="clNarrow"><h1>Search</h1><p class="clIntro">Say it the way you’d say it out loud. Or open a group and look around.</p>'+searchBox('clSearch','Try “late receipts”')+'<div class="clGroups" id="clResults"></div></div>';
   const box=$('clSearch'),show=()=>{looked=box.value;$('clResults').innerHTML=results(looked)};
   // Coming Back from a result shows the same search again. Opening Search fresh starts clean.
   box.value=returned?looked:'';show();box.oninput=show
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-find]');if(b&&$('clSearch')){$('clSearch').value=b.dataset.find;$('clSearch').oninput();$('clSearch').focus()}});
 function shortCases(){
  main.innerHTML='<div class="clWrap ezTab"><h1>Six short cases</h1><p class="clIntro">One problem each. Follow the record, watch the account manager, then ask Finance yourself.</p><div class="ezCards">'+G.cards.map(c=>card('guide:'+c.key,groveArt(c.art),safe(c.title),safe(c.short)+(c.brand==='Grove & Tide'?'':' at '+safe(c.brand.toLowerCase())),G.done(c.key)?tick(1):G.status(c))).join('')+'</div></div>'
 }
 function training(){
  const x=twins.find(s=>!s.done())||twins[0],all=twins.every(s=>s.done());
  const played=fieldCases.available(),april=memory.april?.choices?.length||0,rec=G.data().recent;
  const own=played?btn('owncase',icon('calendar',20)+'Investigate my April','clFull'):april?btn('nav:company',icon('calendar',20)+'Finish your April to practice with your own numbers. You’re on day '+Math.min(30,april+(memory.april.pending?0:1))+'.','clFull'):'';
  const single='<h3>One question at a time</h3><p class="ezLead">Finance says one line. You ask one question.</p>'+G.casesList(true)+(rec.length?'<h3>Your last tries</h3>'+rec.slice(0,4).map((x,i)=>{const y=G.cards.find(t=>t.key===x.key);return G.b('recap:'+i,'<span><b>'+y.short+'</b><small>'+(x.free?safe(x.free.q):y.asks[x.pick])+'</small></span>','clEntry')}).join(''):'');
  main.innerHTML='<div class="clWrap ezTab"><h1>Practice</h1><p class="clIntro">The games give you questions to pick from. Here, you ask your own.</p>'+
   '<section class="clHero ezMini"><div class="clPitch"><div class="clKicker">'+(x.open()&&!x.done()?'Where you left off':all?'Play one again':'Start here')+' <i></i> About '+x.min+' minutes</div><h1>'+safe(x.title)+'</h1><p>'+x.text+'</p><div class="clHeroAct">'+btn(x.act,x.open()&&!x.done()?'Keep going':'Start','clAction clLime')+'</div></div><div class="clPhoto">'+groveArt(x.art)+'</div></section>'+
   '<div class="ezCards ezFour">'+card('nav:challenge',groveArt('brand'),'The $900 shoot, on your own','The same story with nobody guiding you. Type what you’d ask.',tick(decisionDemo.done()))+card('nav:questions',groveArt('ask'),'What customers say','Eighteen lines, and what to ask after each one.')+card('nav:investigate',groveArt('campaign'),'Account meeting','Meet Accounting and Finance at the tea brand.')+card('nav:funnel',groveArt('close'),'How to go deeper','The ten steps of a strong call, with examples.')+'</div>'+
   fold('More practice',[['nav:lines','Six quick lines','They say something you didn’t expect. Two minutes'],['nav:samewords','Same words, different problems','Two customers, one complaint and two causes'],['nav:invoice','The $8,000 bill, on your own','Follow the bill from the order to the payment'],['nav:variations','Find the hidden cause','A familiar complaint with seven possible reasons'],['nav:observe','Coached call','A longer call in twelve steps, with a coach'],['nav:sim','Discovery room','A free call about any of seventeen problems'],['nav:practice','Drills','Pick the strongest next question'],['nav:compare','Compare causes','What separates two similar complaints'],['nav:reviews','Call debriefs','Notes from your account meetings']],(own?'<h3>Your own April</h3>'+own:'')+single)+'</div>'
 }
 function page(){({home,lab,library,training,cases:shortCases,course:guidedCourse.course})[view]()}
 return {nav,page,init,sync,go,tool,sheet,onward,stops}
})();
