// Finance words. A page for looking around, and the same view in a sheet when someone needs one word in the middle of something else.
const professor=(()=>{
 const {groups,words:list}=financeWords,byName=Object.fromEntries(list.map(w=>[w.name,w]));
 const full=n=>n.split(' · ').pop(),brief=n=>n.split(' · ')[0];
 for(const w of list)w.id=full(w.name).toLowerCase().replace(/[^a-z0-9]+/g,'-');
 const byId=Object.fromEntries(list.map(w=>[w.id,w])),inside=g=>list.filter(w=>w.g===g),groupOf=k=>groups.find(g=>g[0]===k);
 const normalize=s=>String(s||'').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[’']/g,'').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
 for(const w of list){w.keys=[w.name,brief(w.name),full(w.name),...w.alias].map(normalize);w.text=normalize([w.line,w.simple,w.fa,groupOf(w.g)[1],...w.alias].join(' '));w.deep=normalize([w.here,w.like,w.hear,w.am,w.vp,w.flip?w.flip[2]:''].join(' '))}
 const match=(raw,part=false)=>{
  const text=normalize(raw);if(!text)return [];
  const padded=' '+text+' ',parts=text.split(' ').filter(t=>t.length>2);
  return list.map(w=>[w,Math.max(...w.keys.map(k=>k===text?1e6:padded.includes(' '+k+' ')?1000+Math.min(20,k.length)*2-padded.indexOf(' '+k+' ')*.5:part&&k.startsWith(text)?800:part&&k.includes(text)?500:0),part&&w.text.includes(text)?250:0,part&&parts.length&&parts.every(t=>(' '+w.text+' '+w.deep).includes(' '+t))?100:0)])
   .filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
 };
 // The page and the sheet each keep their own place, so looking up a word never moves what's underneath.
 const page={word:'',flip:false,q:'',top:0,came:''},sheet={word:'',flip:false,q:'',trail:[],near:[]};
 const keep=()=>memory.words&&typeof memory.words==='object'?memory.words:memory.words={};
 const group=()=>groupOf(keep().g)?keep().g:groups[0][0];
 const b=(act,label,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-word="'+act+'" '+attrs+'>'+label+'</button>';
 const right='<svg class="icon wdGo" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';
 const row=(w,where=false)=>b('open:'+w.id,'<span><b>'+safe(w.name)+'</b><small>'+safe(w.line)+(where?' <em>'+safe(groupOf(w.g)[1])+'</em>':'')+'</small></span>'+right,'wdRow');
 function groupView(){
  const g=groupOf(group()),i=groups.indexOf(g),next=groups[i+1];
  return '<section class="wdGroup" id="wdGroup"><div class="wdGroupTop"><h2>'+g[1]+'</h2><p>'+g[2]+'</p></div><div class="wdSplit"><div class="wdPic">'+pictures.draw(g[4])+'<p class="wdCaption">'+safe(g[5])+'</p></div><div class="wdRows">'+inside(g[0]).map(w=>row(w)).join('')+'</div></div>'+(next?'<div class="wdNext">'+b('group:'+next[0],'Next, '+next[1].toLowerCase()+right,'clLink')+'</div>':'')+'</section>'
 }
 const found=q=>{const hits=match(q,true).slice(0,14);return '<section class="wdFound"><p role="status">'+(hits.length?hits.length===1?'One word':hits.length+' words':'Nothing by that name. Try “late bill,” “AP” or “بودجه”.')+'</p>'+(hits.length?'<div class="wdRows">'+hits.map(w=>row(w,true)).join('')+'</div>':'')+'</section>'};
 const body=s=>s.q.trim()?found(s.q):'<div class="wdIndex" role="group" aria-label="Groups of words">'+groups.map(g=>b('group:'+g[0],'<i>'+icon(g[3],20)+'</i><span>'+g[1]+'</span>','','aria-pressed="'+(g[0]===group())+'"')).join('')+'</div>'+groupView();
 const front=(s,small)=>'<div class="wd'+(small?' isSheet':'')+'">'+(small?'':'<h1>Finance words</h1>')+'<p class="clIntro">'+list.length+' words, in the order a dollar moves through a company. Each one has a picture, an example and what to ask about it.</p><label class="searchbox wdSearch">'+icon('search',18)+'<input id="wdSearch" type="search" autocomplete="off" aria-label="Find a finance word" placeholder="Find a word, in English or فارسی" value="'+safe(s.q)+'"></label>'+
  (s.near?.length&&!s.q?'<p class="wdNear">On this page '+s.near.slice(0,4).map(w=>b('open:'+w.id,safe(brief(w.name)),'chip')).join('')+'</p>':'')+'<div class="wdBody" id="wdBody">'+body(s)+'</div></div>';
 const said=(r,label,q)=>'<div class="wdSaid">'+avatar(r,38)+'<div><b>'+label+'</b><p>“'+safe(q)+'”</p></div></div>';
 function wordView(s,small){
  const w=byId[s.word],g=groupOf(w.g),all=inside(w.g),i=all.indexOf(w),j=list.indexOf(w),before=list[j-1],after=list[j+1],h=small?'h3':'h1',fa=!!keep().fa,other=byName[w.mix[0]],flipped=s.flip&&w.flip;
  return '<article class="wd wdWord'+(small?' isSheet':'')+'"><header class="wdHead"><div class="wdMeta"><span>'+icon(g[3],16)+safe(g[1])+' · '+(i+1)+' of '+all.length+'</span>'+(s.trail?.length?b('back','Back to '+safe(brief(byId[s.trail.at(-1)].name)),'clLink'):'')+b('fa','فارسی','wdFa','lang="fa" aria-pressed="'+fa+'"')+'</div>'+
   '<'+h+' id="wdTitle" tabindex="-1">'+safe(brief(w.name))+(w.name.includes(' · ')?' <span>'+safe(full(w.name))+'</span>':'')+'</'+h+'><p class="wdLine">'+safe(w.line)+'</p><p class="wdPlain">'+safe(w.simple)+'</p>'+(fa?'<p class="wdPersian" lang="fa" dir="rtl">'+safe(w.fa)+'</p>':'')+'<p class="wdLike"><b>Think of it like this.</b> '+safe(w.like)+'</p></header>'+
   '<div class="wdCols"><div><section class="wdCard wdSee"><h2>At the tea brand</h2><p>'+safe(w.here)+'</p><div class="wdPic">'+pictures.draw(flipped?w.flip[1]:w.pic)+'</div>'+(w.flip?'<div class="wdFlip"><p aria-live="polite">'+(flipped?safe(w.flip[2]):'')+'</p>'+(flipped?'':'<small>What if…</small>')+b('flip',flipped?icon('replay',17)+'Put it back':icon('shuffle',17)+safe(w.flip[0]),'cdAlt','aria-pressed="'+!!flipped+'"')+'</div>':'')+'</section>'+
   (w.books?'<details class="wdCard wdBooks"><summary>See it in the books'+icon('chev',18)+'</summary>'+pictures.draw(['books',w.books[0]])+'<p>'+safe(w.books[1])+'</p></details>':'')+'</div><div>'+
   '<section class="wdCard wdCare"><h2>Who cares, and why</h2>'+w.who.map(([r,why])=>'<div class="wdPerson">'+avatar(r,42)+'<div><b>'+safe(roleName(r))+'</b><p>'+safe(why)+'</p></div></div>').join('')+'</section>'+
   '<section class="wdCard wdCall"><h2>On a call</h2><div class="wdHear"><b>You might hear</b><p>“'+safe(w.hear)+'”</p></div>'+said('am','Ask Accounting',w.am)+said('vp','Ask the VP of Finance',w.vp)+'</section></div></div><div class="wdPairs">'+
   '<section class="wdCard wdMix"><h2>Easy to mix up with</h2><p><b>'+safe(brief(other.name))+'.</b> '+safe(w.mix[1])+'</p>'+b('open:'+other.id,'See '+safe(brief(other.name))+right,'clLink')+'</section>'+
   '<section class="wdCard wdRamp"><h2>'+(w.ramp[0]==='current'?'Before any tool':'Where Ramp comes in')+'</h2><p>'+safe(w.ramp[1])+'</p>'+btn('product:'+w.ramp[0],'See '+safe(w.ramp[0]==='current'?'what to check first':toolName(w.ramp[0]))+right,'clLink')+'</section></div>'+
   '<nav class="wdPager" aria-label="More words">'+(before?b('open:'+before.id,right+'<span><small>Previous</small>'+safe(brief(before.name))+'</span>','wdPrev'):'<span></span>')+b('front','All words','clLink')+(after?b('open:'+after.id,'<span><small>'+(after.g===w.g?'Next':'Next, '+groupOf(after.g)[1].toLowerCase())+'</small>'+safe(brief(after.name))+'</span>'+right,'wdAfter'):'<span></span>')+'</nav></article>'
 }
 function draw(){
  main.innerHTML='<div class="clWrap wdPage">'+(byId[page.word]?wordView(page,false):front(page,false))+'</div>';
  // Coming back from a word lands on the same spot in the list.
  if(!page.word&&page.came){const top=page.top;page.came='';requestAnimationFrame(()=>{if(view==='words'&&!page.word)main.scrollTop=top})}
 }
 function open(term=''){
  const w=byName[term]||byId[term]||(term?match(term,true)[0]:null);
  if(view==='words'&&!dlg.open)return at(w?w.id:'');
  const chosen=String(window.getSelection?.()||'').trim().slice(0,140),heads=Array.from(main.querySelectorAll('h1,h2,.gtRecord,.lnExplain h3,blockquote')).slice(0,6).map(x=>x.textContent).join(' ');
  Object.assign(sheet,{word:w?.id||'',flip:false,q:'',trail:[],near:[...new Set([...match(chosen),...match(heads),...match((main.innerText||'').slice(0,950))])].slice(0,6)});
  paint()
 }
 const paint=()=>show('Finance words',sheet.word?wordView(sheet,true):front(sheet,true),icon('book',24));
 // Go to a word on the page, or to the front of it.
 function at(id=''){
  if(view!=='words')page.came='';else if(!page.word){page.top=main.scrollTop||0;page.came=id?'word':''}
  Object.assign(page,{word:byId[id]?id:'',flip:false,q:''});if(byId[id])keep().g=byId[id].g;
  view='words';render()
 }
 const refresh=(small,act)=>{
  const s=small?sheet:page,box=small?dlg.querySelector('.dbody'):main,top=box?.scrollTop||0;
  if(small)paint();else draw();
  if(act&&box){(small?dlg.querySelector('.dbody'):main).scrollTop=top;(small?dlg:main).querySelector('[data-word="'+act+'"]')?.focus({preventScroll:true})}
  else if(small)$('wdTitle')?.focus?.({preventScroll:true});
  if(act==='flip')(small?dlg:main).querySelector('.wdSee .wdPic')?.scrollIntoView?.({block:'nearest'})
 };
 document.addEventListener('input',e=>{
  if(e.target.id!=='wdSearch')return;
  const s=e.target.closest?.('dialog')?sheet:page;s.q=e.target.value;$('wdBody').innerHTML=body(s)
 });
 document.addEventListener('keydown',e=>{
  if(e.target.id!=='wdSearch'||e.key!=='Enter')return;
  e.preventDefault();$('wdBody').querySelector('.wdFound .wdRow')?.click()
 });
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-word]');if(!el)return;
  const [act,v]=el.dataset.word.split(':'),small=!!el.closest?.('dialog'),s=small?sheet:page;
  if(act==='open'){
   if(!byId[v])return;
   if(!small)return at(v);
   if(s.word&&s.word!==v)s.trail.push(s.word);
   s.word=v;s.flip=false;s.q='';keep().g=byId[v].g;persist();refresh(true);dlg.querySelector('.dbody').scrollTop=0
  }
  if(act==='back'){s.word=s.trail.pop()||'';s.flip=false;refresh(true)}
  if(act==='front'){if(!small)return at('');s.word='';s.trail=[];refresh(true)}
  if(act==='flip'){s.flip=!s.flip;refresh(small,'flip')}
  if(act==='fa'){keep().fa=!keep().fa;persist();refresh(small,'fa')}
  if(act==='group'){
   keep().g=v;persist();$('wdBody').innerHTML=body(s);
   const now=$('wdBody').querySelector('[data-word="group:'+v+'"]'),room=$('wdGroup');
   now?.focus({preventScroll:true});
   if(small||matchMedia('(max-width: 899px)').matches)room?.scrollIntoView?.({block:'start'})
  }
 });
 return {open,draw,page:at,at:()=>page.word,title:()=>byId[page.word]?full(byId[page.word].name):'',term:name=>byName[name],names:()=>list.map(w=>w.name),id:name=>byName[name]?.id,groups:()=>groups.map(g=>[g[0],g[1]])}
})();
