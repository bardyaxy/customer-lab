// What customers say. Pick what the customer says, walk down the conversation, or practice with single lines.
const questionRoom=(()=>{
 const A=discoveryAsks,L=nextLines;
 const role={am:'Senior Accounting Manager',vp:'VP of Finance'},short={am:'Accounting',vp:'VP of Finance'};
 const data=()=>{
  const x=isBag(memory.asks)?memory.asks:memory.asks={};
  x.seen=isList(x.seen)?x.seen.filter(id=>A.all[id]):[];if(!A.all[x.at])x.at='approvals';
  x.marks=isBag(x.marks)?x.marks:{};x.rounds=isCount(x.rounds)?x.rounds:0;x.test=x.test===true;return x
 };
 const q=t=>'“'+safe(t)+'”';
 const act=(k,t,cls='clAction',more='')=>'<button type="button" class="'+cls+'" data-ask="'+k+'"'+(more?' '+more:'')+'>'+t+'</button>';
 const lit=(t,clue)=>{const a=safe(t),c=clue&&safe(clue);return '“'+(c&&a.includes(c)?a.replace(c,'<mark>'+c+'</mark>'):a)+'”'};
 // Only lines with a recording get a listen button.
 const ear=(id,k)=>voicePlayer.can?act('hear:'+k,icon('sound',18),'cdRead','id="voice'+id+'" aria-label="Hear this line"'):'';
 let open=0,round=null,tried='',mine=[],nudge=null;

 // ---------- The list ----------
 function tab(){
  const d=data(),n=d.seen.length,says=id=>{const c=A.all[id],did=d.seen.includes(id);return act('open:'+id,avatar(c.who,46)+'<span><b>'+q(c.say)+'</b><small>'+safe(c.name)+(did?'<i>'+icon('check',14)+'Read</i>':'')+'</small></span>'+icon('chev',18),'ezSay')};
  main.innerHTML='<div class="clWrap ezTab"><h1>What customers say</h1><p class="clIntro">Pick a line. See what to ask, what you might hear back, and where to go next.</p>'+
   '<section class="clBanner ezBanner"><div><h2>What do you say next?</h2><p>They say something you didn’t expect. Find the clue in it and ask about that. Six lines, two minutes.</p><div class="clHeroAct">'+act('lines','Try six lines','clAction clLime')+act('funnel','How to go deeper','clLink')+'</div></div><div class="ezBannerArt">'+groveArt('ask')+'</div></section>'+
   A.groups.map(([name,ids])=>'<section class="ezGroup"><h2>'+name+'</h2><div class="ezSays">'+ids.map(says).join('')+'</div></section>').join('')+
   '<p class="ezCount">'+(n?n+' of '+A.order.length+' read. ':'')+'Made up customers and numbers, for practice.</p></div>'
 }

 // ---------- One conversation ----------
 const id=()=>data().at,talk=()=>A.all[id()];
 const nextId=()=>{const d=data(),i=A.order.indexOf(d.at),rest=[...A.order.slice(i+1),...A.order.slice(0,i)];return rest.find(x=>!d.seen.includes(x))||rest[0]};
 function rung([s,to,ask,reply,clue,why,weak],i,c){
  const [label]=A.steps[s],hidden=data().test&&i>=open,change=i&&c.asks[i-1][1]!==to;
  const head='<div class="ezLabel"><span>'+(i+1)+'</span><b>'+label+'</b>'+(i===0||change?'<em>Ask '+(to==='am'?'Accounting':'the VP')+'</em>':'')+'</div>';
  if(hidden)return i>open?'':'<li class="ezRung isNow" id="ezRung'+i+'">'+head+'<form class="ezAskBox" id="ezAsk"><label class="clNLabel" for="ezAskText">What would you ask?</label><div class="ezBox"><textarea id="ezAskText" rows="1" maxlength="300" placeholder="Ask '+(to==='am'?'Accounting':'the VP')+'…">'+safe(nudge?nudge.q:'')+'</textarea><button class="ezSend">Ask</button></div>'+(nudge?'<p class="ezNudge" role="status">'+safe(nudge.note)+'</p>':'')+act('show',nudge?'Show me one instead':'Show me one','clLink')+'</form></li>';
  return '<li class="ezRung" id="ezRung'+i+'">'+head+(mine[i]?.same?'<p class="ezAlso">Word for word what you asked</p>':mine[i]?'<div class="ezMine"><b>You asked</b><p>'+q(mine[i].q)+'</p>'+(mine[i].note?'<p class="'+(mine[i].good?'isGood':'isFix')+'">'+safe(mine[i].note)+'</p>':'')+'</div><p class="ezAlso">One good way to ask it</p>':'')+'<div class="ezPair"><div class="ezCall"><div class="ezYou"><p>'+q(ask)+'</p></div>'+
   '<div class="ezThem">'+avatar(to,42)+'<div><b>'+short[to]+'</b><p>'+lit(reply,clue)+'</p></div></div></div>'+
   '<div class="ezNote"><p>'+safe(why)+'</p>'+(weak?'<p class="ezWeak"><b>Instead of</b> '+q(weak)+'</p>':'')+'</div></div></li>'
 }
 function conversation(){
  const d=data(),c=talk(),done=!d.test||open>=c.asks.length,n=nextId(),on=learningPath.onward?.(d.at);
  main.innerHTML='<div class="clWrap ezAsk"><section class="ezQuote"><div class="ezQuoteMain"><div class="ezWho">'+avatar(c.who,52)+'<b>'+role[c.who]+'</b>'+ear('Asay','say')+'</div><h1>'+q(c.say)+'</h1></div>'+
   '<div class="ezMaybe"><h2>What might be going on</h2><ul>'+c.maybe.map(x=>'<li>'+safe(x)+'</li>').join('')+'</ul><p>You can’t tell which one yet. So you ask.</p></div></section>'+
   '<div class="clHeading ezMode"><h2>What to ask</h2><div class="clSwitch" role="group" aria-label="How to practice">'+act('mode:0','Show me',d.test?'':'isOn','aria-pressed="'+!d.test+'"')+act('mode:1','Let me try first',d.test?'isOn':'','aria-pressed="'+d.test+'"')+'</div></div>'+
   '<ol class="ezFlow">'+c.asks.map((x,i)=>rung(x,i,c)).join('')+'</ol>'+
   (done?'<section class="ezGroup" id="ezElse"><h2>If they say this instead</h2><div class="ezTurns">'+c.turns.map(([say,what,ask])=>'<article><p class="ezHeard">'+q(say)+'</p><p>'+safe(what)+'</p><p class="ezAskThis"><b>Ask</b> '+q(ask)+'</p></article>').join('')+'</div></section>'+
   '<section class="clTip ezStepNext"><b>One good next step</b><p>'+safe(c.next)+'</p></section>'+
   '<div class="ezMore"><button type="button" class="clLink" data-kit="map">'+icon('people',18)+'See who feels this</button>'+(c.tour?btn('tour:'+c.tour,icon('card',18)+'See it in the product','clLink'):'')+'</div>'+
   '<div class="ezEnd">'+(on||act('next:'+n,'Next, '+q(A.all[n].say).replace(/\.”$/,'”'),'clAction ezNextBtn'))+(on?act('next:'+n,'Another one like this','cdAlt'):'')+act('all','All questions','clLink')+'</div>':'')+'</div>';
  if(done&&!d.test){watchEnd();main.querySelector('.ezEnd')?.addEventListener?.('click',mark,true)}else if(done)mark()
 }
 const mark=()=>{const d=data();if(!d.seen.includes(d.at)){d.seen.push(d.at);persist()}};
 // Reading to the end counts as read. Nothing to press.
 let eye=null;
 function watchEnd(){
  eye?.disconnect();if(typeof IntersectionObserver==='undefined')return;
  const now=id();eye=new IntersectionObserver(list=>{if(list.some(x=>x.isIntersecting)&&view==='ask'&&id()===now){mark();eye.disconnect()}});
  const end=$('ezElse');if(end)eye.observe(end)
 }
 // The line that starts it off plays when the page opens.
 const sayFirst=(asked=false)=>{const c=talk();voicePlayer.say([[c.who,c.say,$('voiceAsay')]],asked?0:420,asked)};

 // ---------- Six quick lines ----------
 // A quick read of what was typed. It only speaks up when it’s sure.
 function check(text,clue=''){
  if(smallTalk.read(text))return ['fix','That’s small talk. Ask about what they just said.'];
  const s=text.trim().toLowerCase().replace(/’/g,"'"),n=s.split(/\s+/).filter(Boolean).length;if(!s)return null;
  if(/^(do you |would you )?(want|wanna|like) to see\b|\bbill pay\b|\b(ramp|we offer|our (tool|product|platform|software|solution)|can i show|let me show|i can show|a demo|automate (that|it|this) for)\b/.test(s))return ['fix','Not yet. That’s about your product. Stay with what they just said.'];
  if(/\bwhy (didn't|don't|doesn't|haven't|can't|won't|aren't|isn't|wouldn't)\b/.test(s))return ['fix','“Why didn’t” can sound like blame. Ask what got in the way.'];
  if((s.match(/\?/g)||[]).length>1||/\b(and|or) (how|what|who|when|why|where|is|are|do|does|did)\b/.test(s))return ['fix','That’s two questions. They’ll only answer the last one.'];
  if(n>18)return ['fix','That’s '+n+' words. Try it in ten.'];
  if(/^(so |and |but |ok |okay )?(is|are|do|does|did|can|could|would|will|has|have|was|were|should)\b/.test(s)&&!/^(so |and |ok |okay )?(can|could|would|will) (you|we) (tell|show|walk|take|open|look|give)\b/.test(s))return ['fix','They can answer that with yes or no. Start with what, who, how or when.'];
  if(clue&&clue.toLowerCase().replace(/’/g,"'").split(/\W+/).some(w=>w.length>3&&s.includes(w)))return ['good','You used their words. That keeps them talking.'];
  if(n<=10&&/^(so |and |ok |okay )?(what|who|how|when|where|which|tell|take|show|walk)\b/.test(s))return ['good','Short and open. They have to tell you something.'];
  return null
 }
 function pickRound(){
  const m=data().marks,score=i=>m[i]===0?0:m[i]===undefined?1:2,order=shuffle(L.lines.map((x,i)=>i)).sort((a,b)=>score(a)-score(b));
  round={list:order.slice(0,6),at:0,shown:false,mine:[]};tried=''
 }
 const voiceLine=(asked=false)=>{const l=round&&L.lines[round.list[round.at]];if(l)voicePlayer.say([[l[0],l[1],$('voiceAl')]],asked?0:300,asked)};
 function lines(){
  if(!round)pickRound();
  const r=round,total=r.list.length;
  if(r.at>=total){
   const again=r.mine.filter(x=>x.again).length,on=learningPath.onward?.('lines');
   main.innerHTML='<div class="clNarrow ezLines"><h1>That’s six.</h1><p class="clIntro">'+(again?'The '+['','one','two','three','four','five','six'][again]+' you marked will come back first next time.':'You had something for all of them. The next six will be different.')+'</p><div class="ezRecap">'+r.mine.map(x=>{const l=L.lines[x.i];return '<div>'+avatar(l[0],36)+'<div><p>'+lit(l[1],l[2])+'</p><p><b>'+q(l[4])+'</b></p></div></div>'}).join('')+'</div><div class="ezEnd">'+(on||'')+act('more','Six more',on?'cdAlt':'clAction')+act('all','All questions','clLink')+'</div></div>';return
  }
  const l=L.lines[r.list[r.at]],note=r.shown&&check(tried,l[2]);
  main.innerHTML='<div class="clNarrow ezLines"><div class="clProgress" role="img" aria-label="Line '+(r.at+1)+' of '+total+'">'+r.list.map((x,i)=>'<span class="'+(i===r.at?'active':i<r.at?'seen':'')+'"></span>').join('')+'</div><article class="clSheet"><div class="ezWho">'+avatar(l[0],52)+'<b>'+role[l[0]]+'</b>'+ear('Al','line')+'</div><h1 class="ezLine">'+(r.shown?lit(l[1],l[2]):q(l[1]))+'</h1>'+
   (r.shown?(tried?'<div class="ezMine"><b>You asked</b><p>'+q(tried)+'</p>'+(note?'<p class="'+(note[0]==='good'?'isGood':'isFix')+'">'+safe(note[1])+'</p>':'')+'</div>':'')+
    '<div class="clTip"><b>What’s going on</b><p>'+safe(l[3])+'</p></div><div class="ezYou ezAnswer"><p>'+q(l[4])+'</p></div>'+(l[6]?'<p class="ezThen">Then to '+(l[0]==='am'?'the VP':'Accounting')+'. <b>'+q(l[6])+'</b></p>':'')+
    '<div class="ezEnd">'+act('had','I had something close')+act('again','Bring it back later','cdAlt')+'</div>'
   :'<form id="ezForm"><label class="clNLabel" for="ezTyped">What would you ask?</label><textarea id="ezTyped" rows="2" maxlength="300" placeholder="Say it out loud, or type it">'+safe(tried)+'</textarea><div class="ezEnd"><button class="clAction">Show me one</button><small>Say yours first. That’s the practice.</small></div></form>')+'</article></div>'
 }
 function reveal(){tried=($('ezTyped')?.value||'').trim().slice(0,300);round.shown=true;voicePlayer.hush();lines();main.querySelector('.clTip')?.scrollIntoView?.({block:'nearest',behavior:'smooth'})}
 function settle(again){
  const d=data(),i=round.list[round.at];d.marks[i]=again?0:1;round.mine.push({i,again});round.at++;round.shown=false;tried='';
  if(round.at>=round.list.length)d.rounds++;persist();lines();jump();voiceLine()
 }

 // ---------- How to go deeper ----------
 function funnel(){
  main.innerHTML='<div class="clNarrow ezFunnel"><h1>How to go deeper</h1><p class="clIntro">A good call walks down the same steps. Start with one real example, and stop when you know what it holds up and when it matters.</p>'+
   '<ol class="ezDeep">'+Object.values(A.steps).map(([name,why,list],i)=>'<li><span>'+(i+1)+'</span><div><h2>'+name+'</h2><p>'+safe(why)+'</p>'+list.map(x=>'<p class="ezEx">'+q(x)+'</p>').join('')+'</div></li>').join('')+'</ol>'+
   '<h2>Small words that hide something</h2><p class="clIntro">Say the word back as a question, then wait. Or ask this.</p><dl class="ezSmall">'+A.small.map(([w,line,ask])=>'<div><dt>'+lit(line.slice(1,-1),line.includes(cap(w))?cap(w):w)+'</dt><dd>'+q(ask)+'</dd></div>').join('')+'</dl>'+
   '<h2>Say this instead</h2><div class="ezSwaps">'+A.swaps.map(([bad,good,why])=>'<div><p class="ezWeak">'+q(bad)+'</p><p class="ezGood">'+q(good)+'</p><small>'+safe(why)+'</small></div>').join('')+'</div>'+
   '<div class="ezEnd">'+act('lines','Try six lines')+act('all','All questions','clLink')+'</div></div>'
 }
 const cap=s=>s[0].toUpperCase()+s.slice(1);

 function draw(){
  if(view==='ask'||view==='lines')voicePlayer.load('practice');
  ({questions:tab,ask:conversation,lines,funnel})[view]()
 }
 function attempt(){
  const box=$('ezAskText'),text=(box?.value||'').trim().slice(0,300);if(!text)return box?.focus();
  const c=talk(),i=open,small=smallTalk.read(text,{who:c.asks[i][1]==='vp'?'vp':'am',firm:'brand'}),note=small?['fix','“'+small.a+'” Now ask about what they just said.']:check(text,i?c.asks[i-1][4]:''),fix=note?.[0]==='fix';
  if(small||fix&&(!nudge||nudge.small)){nudge={q:text,note:note[1],small:!!small};conversation();const b=$('ezAskText');b?.focus({preventScroll:true});b?.select?.();return}
  const bare=t=>t.toLowerCase().replace(/[^a-z0-9$]+/g,'');mine[i]={q:text,note:note?.[1]||'',good:!fix,same:bare(text)===bare(c.asks[i][2])};nudge=null;open++;conversation();const now=$('ezRung'+i);now?.scrollIntoView?.({block:'start',behavior:'smooth'})
 }
 function start(k,n=0){mine=[];nudge=null;if(!A.all[k])k='approvals';const d=data();d.at=k;open=n;persist();view='ask';render();sayFirst()}
 function handle(k,v){
  const d=data();
  switch(k){
  case 'open':case 'next':if(k==='next')mark();return start(v);
  case 'all':if(view==='ask')mark();return learningPath.go('questions');
  case 'funnel':return learningPath.go('funnel');
  case 'lines':round=null;learningPath.go('lines');return voiceLine();
  case 'more':pickRound();lines();jump();return voiceLine();
  case 'mode':d.test=v==='1';open=0;mine=[];nudge=null;persist();voicePlayer.hush();conversation();return main.querySelector('[data-ask="mode:'+v+'"]')?.focus({preventScroll:true});
  case 'show':nudge=null;open++;conversation();$('ezRung'+(open-1))?.scrollIntoView?.({block:'center',behavior:'smooth'});return;
  case 'hear':return $(v==='line'?'voiceAl':'voiceAsay')?.classList.contains('speaking')?voicePlayer.hush():v==='line'?voiceLine(true):sayFirst(true);
  case 'had':return settle(false);
  case 'again':return settle(true)
  }
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(!b)return;if($('kit')?.open)$('kit').close();if(dlg.open)dlg.close();handle(...b.dataset.ask.split(':'))});
 document.addEventListener('submit',e=>{if(e.target.id==='ezAsk'){e.preventDefault();return attempt()}if(e.target.id!=='ezForm')return;e.preventDefault();reveal()});
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing)return;if(e.target.id==='ezTyped'){e.preventDefault();reveal()}if(e.target.id==='ezAskText'){e.preventDefault();attempt()}});
 // What the org chart opens with from here
 const context=()=>({id:talk().map,source:'ask'});
 return {draw,start,context,check,name:()=>talk().name,at:id,seen:k=>data().seen.includes(k),count:()=>data().seen.length,rounds:()=>data().rounds}
})();
