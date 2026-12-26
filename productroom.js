// Ramp products. Start with a product or start with a person. Each product page says what changes, how it works, who cares and why, and what to ask about their work.
const productGuide=(()=>{
 const {groups,all}=productNotes,keys=groups.flatMap(g=>g[3]),people=Object.keys(roles).filter(r=>keys.some(k=>all[k].who.some(w=>w[0]===r)));
 const title=k=>all[k].title||toolName(k);
 let at='',quiz=[],guess='';
 const keep=()=>memory.products&&typeof memory.products==='object'?memory.products:memory.products={};
 const b=(act,label,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-product="'+act+'" '+attrs+'>'+label+'</button>';
 const right='<svg class="icon wdGo" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';
 const parts={'Uses it':'uses','Does the work':'uses','Signs off':'signs','Feels it':'feels'},part=t=>'<em class="pdPart is_'+parts[t]+'">'+safe(t)+'</em>';
 const faces=k=>'<span class="pdFaces">'+all[k].who.slice(0,4).map(w=>avatar(w[0],30)).join('')+'</span>';
 const card=k=>b('open:'+k,'<i>'+icon(tools[k][1],22)+'</i><span><b>'+safe(title(k))+'</b><small>'+safe(all[k].line)+'</small>'+faces(k)+'</span>','pdCard');
 const byProduct=()=>groups.map(([,name,what,list])=>'<section class="pdGroup"><h2>'+name+'</h2><p>'+what+'</p><div class="pdCards">'+list.map(card).join('')+'</div></section>').join('');
 function byPerson(){
  const r=people.includes(keep().who)?keep().who:'vp',rank={signs:0,uses:1,feels:2},mine=keys.map(k=>[k,all[k].who.find(w=>w[0]===r)]).filter(x=>x[1]).sort((x,y)=>rank[parts[x[1][1]]]-rank[parts[y[1][1]]]);
  return '<div class="pdPeople" role="group" aria-label="People">'+people.map(p=>b('who:'+p,avatar(p,44)+'<span>'+safe(roleName(p))+'</span>','','aria-pressed="'+(p===r)+'"')).join('')+'</div>'+
   '<section class="pdPersonal" id="pdPersonal"><div class="pdWho">'+avatar(r,58)+'<div><h2>'+safe(roleName(r))+'</h2><p>'+safe(roles[r][2])+'</p></div></div><p class="pdScore"><b>What they’re judged on</b>'+safe(roles[r][3])+'</p><div class="pdList">'+mine.map(([k,w])=>b('open:'+k,'<i>'+icon(tools[k][1],20)+'</i><span><b>'+safe(title(k))+' '+part(w[1])+'</b><small><u>Today</u> '+safe(w[2])+'</small><small><u>What gets better</u> '+safe(w[3])+'</small><small><u>What they care about</u> '+safe(w[4])+'</small></span>'+right,'pdItem')).join('')+'</div>'+learnLink('people',r,'A day in this job'+right,'clLink')+'</section>'
 }
 const inOrder=()=>'<div class="pdStories">'+productNotes.stories.map(([name,what,steps])=>'<section class="wdCard"><h2>'+safe(name)+'</h2><p>'+safe(what)+'</p><ol>'+steps.map(([k,t])=>'<li>'+b('open:'+k,'<i>'+icon(tools[k][1],19)+'</i><span><b>'+safe(title(k))+'</b><small>'+safe(t)+'</small></span>')+'</li>').join('')+'</ol></section>').join('')+'</div>';
 function front(){
  const mode=['person','order'].includes(keep().by)?keep().by:'product',tab=(k,t)=>b('by:'+k,t,mode===k?'isOn':'','aria-pressed="'+(mode===k)+'"');
  return '<div class="clWrap pdPage"><div class="wd"><h1>Ramp products</h1><p class="clIntro">What each one does, how it helps, and who cares about it. Start with a product, with the person you’re meeting, or follow one purchase through all of them.</p></div><div class="clSwitch pdSwitch">'+tab('product','By product')+tab('person','By person')+tab('order','How they fit')+'</div>'+({product:byProduct,person:byPerson,order:inOrder})[mode]()+
   '<p class="clDisclaimer ezFoot">'+btn('nav:tours','See the screens','clLink')+btn('nav:words','Finance words','clLink')+'</p></div>'
 }
 const side=(name,steps,cls)=>'<div class="'+cls+'"><h3>'+name+'</h3>'+pictures.draw(['route',steps.map(([k,t,who])=>[k,t,who||(roles[k]?'':'Ramp')])])+'</div>';
 function check(k){
  const s=productStudy[k];if(!s)return '';
  if(!quiz.length)quiz=shuffle([k,...s.distractors]);
  return '<details class="wdCard pdCheck" '+(guess?'open':'')+'><summary>Which one would you reach for?'+icon('chev',18)+'</summary><p>'+safe(s.test)+'</p><div class="pdPicks">'+quiz.map(x=>b('guess:'+x,safe(title(x)),'cdAlt'+(guess?x===k?' isRight':x===guess?' isWrong':'':''),guess?'disabled':'')).join('')+'</div>'+(guess?'<p class="pdWhy" aria-live="polite"><b>'+(guess===k?'That fits.':'Start with '+safe(title(k))+'.')+'</b> '+safe(s.why)+'</p>':'')+'</details>'
 }
 function room(k){
  const p=all[k],i=keys.indexOf(k),prev=keys[i-1],next=keys[i+1],own=k!=='current',c=k!=='ai'&&productStudy[k]?.caseId,tour=groveTours.suggested[k],words=financeWords.words.filter(w=>w.ramp[0]===k).slice(0,6);
  const list=(h,items,ic)=>'<h3>'+h+'</h3><ul>'+items.map(t=>'<li>'+icon(ic,17)+'<span>'+safe(t)+'</span></li>').join('')+'</ul>';
  return '<article class="clWrap pdPage pdRoom"><header class="pdHero"><i>'+icon(tools[k][1],34)+'</i><div><h1>'+safe(title(k))+'</h1><p>'+safe(p.line)+'</p><div>'+(tour?btn('tour:'+tour,icon('play',16)+'See the screens','clAction clLime'):'')+'<button type="button" data-kit="product" data-form="2" class="clLink">'+icon('chat',17)+'Explain it back</button></div></div></header>'+
   '<section class="wdCard pdChange"><h2>'+(own?'How it helps':'What’s going on')+'</h2><p>'+safe(p.pain)+'</p><div class="pdTwo pxWide">'+side('Today',p.before,'isBefore')+side(own?'With it':'What to try',p.after,'isAfter')+'</div></section>'+
   '<section class="wdCard pdCare"><h2>Who it helps, and why they care</h2><p>Whoever signs off is the one who has to say yes. Whoever feels it may never open it, and still notices.</p><div class="pdGrid">'+p.who.map(([r,t,now,better,care])=>'<div class="pdBody"><div class="pdFace">'+avatar(r,46)+'<div><b>'+safe(roleName(r))+'</b>'+part(t)+'</div></div><dl><div><dt>Today</dt><dd>'+safe(now)+'</dd></div><div><dt>What gets better</dt><dd>'+safe(better)+'</dd></div><div><dt>What they care about</dt><dd class="isCare">'+safe(care)+'</dd></div></dl></div>').join('')+'</div></section>'+
   '<div class="pdTwoCols"><section class="wdCard pdHow"><h2>'+(own?'How it works':'How to do it')+'</h2><ol>'+p.how.map((t,n)=>'<li><i>'+(n+1)+'</i><span>'+safe(t)+'</span></li>').join('')+'</ol></section>'+
   '<section class="wdCard wdCall"><h2>On a call</h2><div class="wdHear"><b>You might hear</b>'+p.hear.map(t=>'<p>“'+safe(t)+'”</p>').join('')+'</div>'+p.ask.map(([r,q])=>'<div class="wdSaid">'+avatar(r,38)+'<div><b>Ask the '+safe(roleName(r))+'</b><p>“'+safe(q)+'”</p></div></div>').join('')+'</section></div>'+
   '<div class="pdTwoCols"><section class="wdCard pdSize"><h2>How big is it for them?</h2><div class="wdPic">'+pictures.draw(p.size[0])+'</div><p>'+safe(p.size[1])+'</p></section>'+
   '<section class="wdCard pdLimits"><h2>Before you bring it up</h2>'+list('What it won’t fix',p.cant,'close')+list(own?'What to know first':'What it takes',p.need,'check')+'</section></div>'+
   '<section class="wdCard pdBack"><h2>If they push back</h2><p class="pdThey">“'+safe(p.back[0])+'”</p><p>'+safe(p.back[1])+'</p></section>'+
   '<div class="wdPairs">'+p.goes.map(([x,t])=>'<section class="wdCard"><h2>Goes with '+safe(title(x))+'</h2><p>'+safe(t)+'</p>'+b('open:'+x,'See '+safe(title(x))+right,'clLink')+'</section>').join('')+'</div>'+
   (words.length?'<p class="pdWords"><b>Words that come up</b>'+words.map(w=>btn('words:'+w.id,safe(w.name.split(' · ')[0]),'chip')).join('')+'</p>':'')+
   check(k)+
   '<p class="pdMore">'+(c?learnLink('discovery',c,'Read a call about this'+right,'clLink')+btn('rehearse:'+c,'Practice one'+right,'clLink'):btn('game:ai','Play the AI bill that tripled'+right,'clLink'))+'</p>'+
   '<p class="pdFrom">'+(own?'From Ramp’s own pages, read December 25, 2026. Plans and prices change, so check before you quote one.':'From Ramp’s help center, read December 25, 2026.')+' '+p.links.map(([t,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+safe(t)+icon('open',13)+'</a>').join(' ')+'</p>'+
   '<nav class="wdPager" aria-label="More products">'+(prev?b('open:'+prev,right+'<span><small>Previous</small>'+safe(title(prev))+'</span>','wdPrev'):'<span></span>')+b('front','All products','clLink')+(next?b('open:'+next,'<span><small>Next</small>'+safe(title(next))+'</span>'+right,'wdAfter'):'<span></span>')+'</nav></article>'
 }
 let left=null;
 function draw(){
  main.innerHTML=all[at]?room(at):front();
  // Coming back from a product lands on the same spot in the list.
  if(!at&&left!==null){const top=left;left=null;requestAnimationFrame(()=>{if(view==='products'&&!at)main.scrollTop=top})}
 }
 function page(k=''){if(view!=='products')left=null;else if(!at)left=all[k]?main.scrollTop||0:null;at=all[k]?k:'';quiz=[];guess='';if(at)keep().last=at;view='products';render()}
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-product]');if(!el)return;
  const [act,v]=el.dataset.product.split(':');
  if(act==='open')return page(v);
  if(act==='front')return page();
  const top=main.scrollTop||0;
  if(act==='by'){keep().by=v;persist()}
  if(act==='who'){keep().who=v;persist()}
  if(act==='guess'&&!guess){guess=v;if(typeof studyRecord==='function')studyRecord('products',at,v===at)}
  draw();main.scrollTop=top;
  main.querySelector(act==='guess'?'.pdCheck summary':'[data-product="'+act+':'+v+'"]')?.focus({preventScroll:true});
  if(act==='who'&&matchMedia('(max-width: 899px)').matches)$('pdPersonal')?.scrollIntoView?.({block:'start'})
 });
 return {draw,page,at:()=>at,title:()=>all[at]?title(at):'',name:title,cards:()=>keys.filter(k=>k!=='current').map(card).join(''),keys:()=>keys.slice(),all}
})();
