// Runs every game in gamestories.js. One screen at a time, one thing to do on each, and it always says who you are
// and what you're trying to find out. A new visitor sees only the first game until it's finished or skipped.
const gameRoom=(()=>{
 const all=Object.fromEntries(gameStories.map(g=>[g.key,g])),order=gameStories.map(g=>g.key),usd=aprilModel.money;
 const levels={easy:{name:'Easy',what:'1 person, 3 questions'},medium:{name:'Medium',what:'3 people, 6 questions'},hard:{name:'Hard',what:'4 people, 9 questions'}};
 const parts=['Decide','See what happens','Find out why','Help them'];
 const fresh=()=>({at:'decide',pick:'',log:[],done:false,best:0});
 let key=order[0],runs={},skip=false,kept=false;
 const game=()=>all[key],run=(k=key)=>runs[k]??=fresh();
 const middle=(g,r)=>g.routes[r.pick]||[],route=(g,r)=>['decide',...middle(g,r),'switch','talk',...(g.solve?['solve']:[]),'found','deep','bring','end'];
 // The fewest questions a game can take.
 const fewest=g=>g.clues.length+g.deep.length;

 // The talk is a short list of moves: who you went to (@), what you asked, when you moved on (>), what you named as the problem (=),
 // the deeper questions (+) and what you'd bring them ($).
 // Everything on the screen is worked out from that list, so Back, refresh and saved progress all agree.
 const who=(g,r)=>g.people.find(p=>p.r===r);
 const nextFor=(g,r,found)=>g.clues.find(c=>c.who===r&&!found.includes(c.id)&&(c.needs||[]).every(n=>found.includes(n)));
 // On a hard game, someone who's told you everything steps back, so you can see who's left.
 const spent=(g,r,found)=>g.level==='hard'&&g.clues.every(c=>c.who!==r||found.includes(c.id));
 const ready=(g,found)=>g.clues.find(c=>!found.includes(c.id)&&(c.needs||[]).every(n=>found.includes(n)));
 function follow(g,log){
  const s={who:'',cur:null,found:[],wrong:[],turns:[],asked:[],rest:false,tries:0,missed:[],named:false,deep:[],more:[],tried:[],bad:[],brought:false,ok:[]};
  // Once you know why, the only moves left are the deeper questions and what to bring.
  const why=()=>s.found.length===g.clues.length&&(!g.solve||s.named);
  if(g.people.length===1){s.who=g.people[0].r;s.cur=nextFor(g,s.who,s.found)}
  for(const m of log){
   if(typeof m!=='string'||s.brought)break;const all=s.found.length===g.clues.length;
   if(why()){
    const n=s.deep.length,d=g.deep[n];
    if(m==='>'){if(!s.rest||!d)break;s.rest=false;s.more=[]}
    else if(m[0]==='+'){
     const [k,i]=m.slice(1).split('.').map(Number),a=d&&k===n&&d.asks[i];if(!a||s.tried.includes(i)||s.rest)break;
     s.tries++;s.more.push(a);
     if(a.clue){s.deep.push(a.clue);s.tried=[];s.rest=!!g.deep[n+1]&&g.deep[n+1].who!==d.who}else s.tried.push(i)
    }else if(m[0]==='$'){const i=+m.slice(1),o=g.bring[i];if(d||!o||s.bad.includes(i))break;if(o.no)s.bad.push(i);else s.brought=true}
    else break
   }else if(m[0]==='@'){
    const r=m.slice(1);if(s.who||all||!who(g,r)||s.wrong.includes(r)||spent(g,r,s.found))break;
    const c=nextFor(g,r,s.found);if(c){s.who=r;s.cur=c;s.wrong=[];s.turns=[];s.asked=[]}else{s.wrong.push(r);s.tries++}
   }else if(m==='>'){if(!s.rest||all)break;s.who='';s.cur=null;s.rest=false;s.turns=[];s.asked=[]}
   else if(m[0]==='='){const i=+m.slice(1),o=g.solve?.[i];if(!all||!o||s.missed.includes(i))break;if(o[1])s.missed.push(i);else{s.named=true;s.rest=false}}
   else{
    const [id,n]=m.split('.'),i=+n,a=s.cur?.id===id&&s.cur.asks[i];if(!a||s.asked.includes(i)||s.rest)break;
    s.turns.push({...a,which:a.clue?s.found.length+1:0});s.asked.push(i);s.tries++;
    if(a.clue){s.found.push(id);s.asked=[];s.cur=nextFor(g,s.who,s.found)||null;s.rest=!s.cur&&s.found.length<g.clues.length}
   }
   s.ok.push(m)
  }
  s.all=s.found.length===g.clues.length;s.why=why();return s
 }

 // Saved progress is data. Keep what fits and start over when it doesn't.
 function tidy(k,x){
  const g=all[k],out=fresh();if(!isBag(x))return out;
  out.done=x.done===true;out.best=isCount(x.best)&&x.best>=fewest(g)&&x.best<100?x.best:0;
  if(!Object.hasOwn(g.routes,x.pick)||!route(g,x).includes(x.at)||x.at==='decide')return out;
  out.pick=x.pick;out.at=x.at;
  if(['talk','solve','found','deep','bring','end'].includes(x.at)){
   const s=follow(g,isList(x.log)?x.log:[]),far=!s.all?'talk':!s.why?'solve':s.deep.length<g.deep.length?'deep':!s.brought?'bring':'end',path=route(g,x);
   // A game finished before it had its last part starts over. It still counts as finished.
   if(x.at==='end'&&far!=='end')return {...fresh(),done:out.done,best:out.best};
   out.log=s.ok;if(path.indexOf(x.at)>path.indexOf(far))out.at=far
  }
  return out
 }
 (()=>{
  const m=isBag(memory.games)?memory.games:{},old=memory.first;
  skip=m.skip===true;if(all[m.now])key=m.now;
  for(const k of order)if(isBag(m.runs)&&Object.hasOwn(m.runs,k))runs[k]=tidy(k,m.runs[k]);
  // The first game used to keep its own place.
  if(isBag(old)&&!memory.games){const move={pitch:'saw.0',saw:'saw.1',loss:'saw.2',saved:'would.0',blame:'would.1',would:'would.2'};skip=old.skip===true;runs.shoot=tidy('shoot',{...old,at:old.pick==='check'&&old.at==='result'?'whatif':old.at,log:(isList(old.asked)?old.asked:[]).map(a=>move[a])})}
 })();
 const copy=()=>JSON.parse(JSON.stringify({now:key,skip,runs}));
 const keep=()=>{memory.games=copy();persist()};

 const go=(k,label,css='fgGo',more='')=>'<button type="button" data-game="'+k+'" class="'+css+'" '+more+'>'+label+'</button>';
 const chev=icon('chev',20),arrow='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
 const level=(k,css='')=>'<span class="fgLevel is'+levels[k].name+' '+css+'"><i aria-hidden="true">'+[0,1,2].map(i=>'<i'+(i<=Object.keys(levels).indexOf(k)?' class="isOn"':'')+'></i>').join('')+'</i>'+levels[k].name+'</span>';
 // Up to three get circles to fill. More than that get a count.
 const tally=(n,of,just=false,what='clues found')=>of<=3?'<span class="fgPips" role="img" aria-label="'+n+' of '+of+' '+what+'">'+Array.from({length:of},(_,i)=>i).map(i=>'<i class="'+(i<n?'isOn'+(just&&i===n-1?' isNew':''):'')+'">'+(i<n?icon('check',15):'')+'</i>').join('')+'</span>'
  :'<span class="fgCount'+(just?' isNew':'')+'"><b>'+n+' of '+of+'</b>clues</span>';
 const role=(r,title,text,extra='')=>'<div class="fgRole'+(r==='rep'?' isSeller':'')+'">'+avatar(r,42)+'<p><b>'+title+'</b><span>'+text+'</span></p>'+extra+'</div>';
 // Whatever somebody says on this screen, in order. Tap their face or their words to hear it again.
 let spoken=[];
 const heard=(r,words)=>voicePlayer.can?' data-hear="'+(spoken.push([r,words])-1)+'"':'';
 const face=(r,size)=>voicePlayer.can?'<button type="button" class="fgFace" aria-label="Hear this line">'+avatar(r,size)+icon('sound',12)+'</button>':avatar(r,size);
 const person=(r,name,words)=>'<div class="fgPerson"'+heard(r,words)+'>'+face(r,46)+'<div><b>'+name+'</b><p>“'+words+'”</p></div></div>';
 const was=(a,b)=>'<s><span class="skSr">Was </span>'+a+'</s> <b><span class="skSr">Really </span>'+b+'</b>';
 // The same paper can show up twice. First as you saw it, then with the wrong numbers crossed out.
 const paper=(d,fixed)=>'<div class="fgReport"><h2>'+icon(d.icon,19)+d.title+'</h2><dl>'+d.rows.map(([a,b,c],i)=>'<div class="'+(i===d.rows.length-1?'isLeft':'')+'"><dt>'+a+'</dt><dd>'+(fixed&&c!==undefined?was(b,c):b)+'</dd></div>').join('')+'</dl></div>';
 function bar(b){
  const sum=b.parts.reduce((n,p)=>n+p[1],0),wide=v=>(v/sum*100).toFixed(2)+'%',tone={a:'fgAds',b:'fgShoot',gone:'fgGone'};let run=0;
  const bits=b.parts.map(([,v,,k])=>{const from=run;run+=v;const cut=b.limit&&from<b.limit[0]&&run>b.limit[0]?b.limit[0]-from:0;return cut?'<i class="'+tone[k]+'" style="width:'+wide(cut)+'"></i><i class="'+tone[k]+' isOver" style="width:'+wide(v-cut)+'"></i>':'<i class="'+tone[k]+'" style="width:'+wide(v)+'"></i>'}).join('');
  return '<div class="fgMoney"><div class="fgTrack'+(b.limit?' hasLimit':'')+'" role="img" aria-label="'+b.say+'">'+bits+(b.limit?'<b style="left:'+wide(b.limit[0])+'"><span>'+b.limit[1]+'</span></b>':'')+'</div>'+(b.over?'<p class="fgPast" aria-hidden="true">'+b.over+'</p>':'')+
   '<dl>'+b.parts.map(([a,,t,k])=>'<div><dt><i class="'+tone[k]+'"></i>'+a+'</dt><dd>'+t+'</dd></div>').join('')+'<div class="isTotal"><dt>'+b.total[0]+'</dt><dd>'+b.total[1]+'</dd></div></dl></div>'
 }
 const pile=([n,paid,a,b])=>'<div class="fgPile"><div role="img" aria-label="'+(paid?paid+' '+a.toLowerCase()+', ':'')+(n-paid)+' '+b.toLowerCase()+'">'+Array.from({length:n},(_,i)=>'<i class="'+(i<paid?'isPaid':'')+'">'+icon(i<paid?'check':'invoice',19)+'</i>').join('')+'</div><p aria-hidden="true">'+(paid?'<span><i class="isPaid"></i>'+paid+' '+a.toLowerCase()+'</span>':'')+'<span><i></i>'+(n-paid)+' '+b.toLowerCase()+'</span></p></div>';
 const bubble=(r,t,name='',now=false)=>'<div class="fgSay"'+heard(r,t)+'>'+face(r,40)+'<div>'+(name?'<b>'+name+'</b>':'<span class="skSr">They say</span>')+(now?'<i class="fgDots" aria-hidden="true"><i></i><i></i><i></i></i>':'')+'<p>'+t+'</p></div></div>';
 const tip=(t,n)=>'<div class="fgTip"><p>'+(t?'<b>'+t+'</b> ':'')+n+'</p></div>';
 const clueCard=(t,title)=>'<div class="fgClue">'+icon('check',20)+'<p><b>'+title+'</b>'+t+'</p></div>';
 const said=(g,id)=>g.clues.find(c=>c.id===id).asks.find(a=>a.clue);
 const known=(g,found)=>found.length?'<div class="fgKnown"><h2>What you know</h2><ul>'+found.map(id=>'<li>'+icon('check',15)+said(g,id).clue+'</li>').join('')+'</ul></div>':'';

 // Each screen gives back who you are, what to read and what to tap.
 function story(g,r){
  const x=g.screens[r.at];
  return [role(...x.role),
   (x.art?'<div class="fgHero"><h1>'+x.h+'</h1><div class="fgArt" aria-hidden="true">'+groveArt(x.art)+'</div></div>':'<h1>'+x.h+'</h1>')+(x.p?'<p>'+x.p+'</p>':'')+(x.person?person(...x.person):'')+
   (x.says?'<div class="fgChat fgTheories">'+x.says.map(([a,n,t])=>bubble(a,t,n)).join('')+'</div>':'')+(x.doc?paper(g.docs[x.doc]):'')+(x.fixed?paper(g.docs[x.fixed],true):'')+(x.bar?bar(g.bars[x.bar]):'')+(x.tally?pile(x.tally):'')+(x.so?'<p class="fgSo">'+x.so+'</p>':''),
   x.picks?'<h2 class="fgPrompt">What do you do?</h2>'+x.picks.map(([k,a,b])=>go('pick:'+k,'<span><b>'+a+'</b><small>'+b+'</small></span>'+chev,'fgPick')).join(''):go('next',x.go)]
 }
 const switched=g=>['',
  '<div class="fgSwap" aria-hidden="true"><div>'+avatar(g.was[0],78)+'<span>'+g.was[1]+'</span></div><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg><div class="isNow">'+avatar('rep',96)+'<span>Salesperson</span></div></div>'+
  '<h1>Now you’re the salesperson.</h1><p>'+g.meet+'</p><div class="fgGoal">'+(g.clues.length===2?tally(0,2):'<span class="fgAim">'+icon('target',24)+'</span>')+'<div><b>Your goal'+level(g.level)+'</b><p>'+g.goal+'</p></div></div>',
  go('next',g.hello)];
 function pickWho(g,s){
  const c=ready(g,s.found),last=s.wrong.at(-1),p=last&&who(g,last),many=g.level==='hard';
  return [role('rep','You’re the salesperson',g.aim,tally(s.found.length,g.clues.length)),
   '<h1 class="skSr">Who do you talk to?</h1>'+known(g,s.found)+(p?'<div class="fgTurn isNow" tabindex="-1">'+bubble(last,c.not?.[last]||p.early,p.name)+tip('',p.earlyTip||c.hint)+'</div>':'')+
   '<div class="fgAsks">'+(!many&&!p?'<p class="fgLead">'+c.lead+'</p>':'')+'<h2 class="fgPrompt">'+(p?'Who do you try next?':!many?'Who’d know?':s.found.length?'Who do you talk to next?':'Who do you talk to first?')+'</h2>'+
   g.people.filter(x=>!s.wrong.includes(x.r)).sort((a,b)=>spent(g,a.r,s.found)-spent(g,b.r,s.found)).map(x=>spent(g,x.r,s.found)?'<div class="fgSaid">'+avatar(x.r,46)+'<span><b>'+x.name+'</b><small>Told you what they know</small></span>'+icon('check',18)+'</div>':go('who:'+x.r,avatar(x.r,46)+'<span><b>'+x.name+'</b><small>'+x.does+'</small></span>'+chev,'fgPick fgWho')).join('')+'</div>','']
 }
 function talk(g,r){
  const s=follow(g,r.log);if(!s.who)return pickWho(g,s);
  const p=who(g,s.who),n=g.clues.length,last=s.turns.at(-1),missed=last&&!last.clue,done=s.all,left=s.cur?s.cur.asks.map((a,i)=>[a,i]).filter(([,i])=>!s.asked.includes(i)):[];
  const turn=(x,i)=>{const now=i===s.turns.length-1;
   return '<div class="fgTurn'+(now?' isNow':'')+'" tabindex="-1"><div class="fgSay isYou"><div><span class="skSr">You ask</span><p>'+x.q+'</p></div></div>'+bubble(s.who,x.a,'',now)+(x.clue?clueCard(x.clue,'Clue '+x.which+' found'):now?tip(x.t,x.n):'')+'</div>'};
  return [role('rep','You’re the salesperson',g.aim,tally(s.found.length,n,!!last?.clue)),
   '<h1 class="skSr">Talk to the '+p.name+'</h1><div class="fgChat">'+bubble(s.who,p.open,g.people.length>1?p.name:'')+s.turns.map(turn).join('')+'</div>'+
   (left.length?'<div class="fgAsks'+(last?' isLater':'')+'"><h2 class="fgPrompt">'+(missed?'Try another question.':last?'What do you ask next?':g.people.length>1?'What do you ask?':'What do you ask first?')+'</h2>'+left.map(([a,i])=>go('ask:'+s.cur.id+'.'+i,'<span>'+a.q+'</span>'+icon('chev',19),'fgAsk')).join('')+'</div>':''),
   left.length?'':go('next',!done?'Talk to someone else':g.solve?'Name the real problem':'See what you found')]
 }
 function solve(g,r){
  const s=follow(g,r.log),last=s.missed.at(-1);
  return [role('rep','You’re the salesperson','You’ve got every clue.',tally(s.found.length,g.clues.length)),
   '<h1>What’s the real problem?</h1>'+known(g,s.found)+(last!==undefined?'<div class="fgTurn isNow" tabindex="-1">'+tip('That doesn’t fit.',g.solve[last][1])+'</div>':'')+
   '<div class="fgAsks fgNames">'+g.solve.map(([t],i)=>s.missed.includes(i)?'':go('name:'+i,'<span>'+t+'</span>'+icon('chev',19),'fgAsk')).join('')+'</div>','']
 }
 // Knowing why isn't the end of the job. This is where the talk turns to whether it matters.
 function found(g){
  return ['',
   '<div class="fgHero isEnd"><h1>You found out why.</h1><p>'+g.end.p+'</p><div class="fgArt" aria-hidden="true">'+groveArt('ask')+'</div></div>'+
   '<div class="fgGoal">'+tally(0,g.deep.length,false,'questions answered')+'<div><b>One more thing</b><p>'+g.check+'</p></div></div>',
   go('next','Keep going')]
 }
 const nameFor=(g,d)=>who(g,d.who).name;
 function deeper(g,r){
  const s=follow(g,r.log),of=g.deep.length,last=s.more.at(-1),missed=last&&!last.clue;
  // One person at a time. Start with the last time the person changed.
  let n=Math.min(s.rest?s.deep.length-1:s.deep.length,of-1),from=n;while(from>0&&g.deep[from-1].who===g.deep[n].who)from--;
  const d=g.deep[n],left=s.rest||s.deep.length===of?[]:d.asks.map((a,i)=>[a,i]).filter(([,i])=>!s.tried.includes(i)),name=nameFor(g,d);
  const turn=(x,i)=>{const now=i===s.more.length-1;
   return '<div class="fgTurn'+(now?' isNow':'')+'" tabindex="-1"><div class="fgSay isYou"><div><span class="skSr">You ask</span><p>'+x.q+'</p></div></div>'+bubble(d.who,x.a,'',now)+(x.clue?clueCard(x.clue,'Good to know'):now?tip(x.t,x.n):'')+'</div>'};
  return [role('rep','You’re the salesperson','Is it worth fixing?',tally(s.deep.length,of,!!last?.clue,'questions answered')),
   '<h1 class="skSr">Talk to the '+name+'</h1><div class="fgChat">'+bubble(d.who,g.deep[from].open,name)+s.more.map(turn).join('')+'</div>'+
   (left.length?'<div class="fgAsks'+(last?' isLater':'')+'"><h2 class="fgPrompt">'+(missed?'Try another question.':last?'What do you ask next?':'What do you ask?')+'</h2>'+left.map(([a,i])=>go('more:'+n+'.'+i,'<span>'+a.q+'</span>'+icon('chev',19),'fgAsk')).join('')+'</div>':''),
   left.length?'':go('next',s.rest?'Now ask the '+nameFor(g,g.deep[n+1]):'What would you bring them?')]
 }
 // The product comes last, once you know the problem and why it matters. Sometimes the answer is nothing.
 const thing=o=>'<i class="fgThing'+(o.p==='current'?' isFree':'')+'">'+icon(o.p==='current'?'light':tools[o.p][1],22)+'</i><span><b>'+o.name+'</b><small>'+o.what+'</small></span>';
 function bring(g,r){
  const s=follow(g,r.log),last=s.bad.at(-1),fit=g.bring.find(o=>!o.no),lines=[g.end.wrong,...s.deep];
  if(s.brought)return [role('rep','You’re the salesperson','You know what to bring.'),
   '<h1>That fits.</h1><div class="fgBrought">'+thing(fit)+'</div><dl class="fgLearned"><div><dt>Who it helps</dt><dd>'+fit.who+'</dd></div><div><dt>What it can’t do</dt><dd>'+fit.cant+'</dd></div></dl>'+(fit.p==='current'?'':'<p class="fgLinks">'+btn('product:'+fit.p,'See how it works','clLink')+'</p>'),
   go('next','See how you did')];
  return [role('rep','You’re the salesperson','You know what’s wrong and why.'),
   '<h1>What would you bring them?</h1><div class="fgKnown"><h2>What you know</h2><ul>'+lines.map(t=>'<li>'+icon('check',15)+t+'</li>').join('')+'</ul></div>'+(last!==undefined?'<div class="fgTurn isNow" tabindex="-1">'+tip('That doesn’t fit.',g.bring[last].no)+'</div>':'')+
   '<div class="fgAsks fgNames">'+g.bring.map((o,i)=>s.bad.includes(i)?'':go('bring:'+i,thing(o)+chev,'fgPick fgBring')).join('')+'</div>','']
 }
 function ending(g,r){
  const s=follow(g,r.log),n=fewest(g),e=g.end,first=[g.solve&&!s.missed.length?'named the problem':'',s.bad.length?'':'knew what to bring'].filter(Boolean).join(' and ');
  return ['',
   '<div class="fgHero isEnd"><h1>Nice work.</h1><p>You found out why, checked that it matters, and only then thought about what to bring.</p><div class="fgArt" aria-hidden="true">'+groveArt(g.art)+'</div></div>'+
   '<p class="fgScore"><span class="fgPips" aria-hidden="true"><i class="isOn">'+icon('check',15)+'</i></span><span>You did it in <b>'+s.tries+' questions</b>. '+(s.tries===n?'That’s a perfect score.':'The best score is '+n+'.')+(first?' You '+first+' on your first try.':'')+'</span></p>'+
   (e.story?'<div class="fgTrue"><h2>'+icon('spark',19)+e.story[0]+'</h2><p>'+e.story[1]+'</p></div>':'')+
   '<dl class="fgLearned"><div><dt>Your best question</dt><dd><q>'+said(g,e.best).q+'</q> '+e.why+'</dd></div><div><dt>Try it for real</dt><dd>'+e.real+'</dd></div></dl>'+
   '<p class="fgLinks">'+go('again','Play again','clLink')+btn(e.more[0],e.more[1],'clLink')+'</p>',
   learningPath.onward(key,'fgGo')||btn('nav:home','Back to the start','fgGo')]
 }
 function filled(g,r){
  const mid=middle(g,r),i=mid.indexOf(r.at),n=r.at==='decide'?0:i>=0?1:['switch','talk','solve','found'].includes(r.at)?2:3,s=n>1?follow(g,r.log):null;
  return [n,parts.map((_,p)=>p<n?100:p>n?0:n===0?50:n===1?Math.round((i+1)/mid.length*100):{switch:12,talk:Math.round(28+62*s.found.length/g.clues.length),solve:94,found:100,deep:Math.round(8+52*s.deep.length/g.deep.length),bring:s.brought?92:68,end:100}[r.at])]
 }
 // The button at the top turns every voice off or on, and it remembers.
 const soundIcon=()=>icon(voicePlayer.isOn()?'sound':'mute',22);
 const soundButton=()=>voicePlayer.can?'<button type="button" data-game="sound" class="fgIcon" aria-label="Voices" aria-pressed="'+voicePlayer.isOn()+'">'+soundIcon()+'</button>':'<span></span>';
 function draw(){
  spoken=[];voicePlayer.load(key);
  const g=game(),r=run(),at=r.at,[n,fill]=filled(g,r),[who,body,dock]=at==='switch'?switched(g):at==='talk'?talk(g,r):at==='solve'?solve(g,r):at==='found'?found(g):at==='deep'?deeper(g,r):at==='bring'?bring(g,r):at==='end'?ending(g,r):story(g,r);
  main.innerHTML='<div class="fgWrap" data-at="'+at+'"><div class="fgTop"><div class="fgBar">'+
   '<button type="button" data-game="back" class="fgIcon" aria-label="Back">'+arrow+'</button>'+
   '<div class="fgParts" role="group" aria-label="Part '+(n+1)+' of 4. '+parts[n]+'"><span><b>Part '+(n+1)+'<i> of 4</i></b> '+parts[n]+'</span><div aria-hidden="true">'+fill.map(v=>'<i><i style="width:'+v+'%"></i></i>').join('')+'</div></div>'+soundButton()+
   '<button type="button" data-game="close" class="fgIcon" aria-label="Close the game. Your place is saved.">'+icon('close',21)+'</button></div>'+who+'</div>'+
   '<div class="fgStage" tabindex="-1">'+body+'</div>'+(dock?'<div class="fgDock'+(at==='decide'?' isPick':'')+'">'+dock+'</div>':'')+'</div>'
 }
 // Back undoes one move at a time, then one screen at a time.
 function back(){
  const g=game(),r=run();
  // Each stage takes back its own moves first.
  const last=r.log.at(-1)||'',deep=r.log.some(m=>m[0]==='+'),mine={talk:!!last,solve:last[0]==='=',deep:last[0]==='+'||last==='>'&&deep,bring:last[0]==='$'}[r.at];
  if(mine)r.log.pop();
  else{const path=route(g,r),i=path.indexOf(r.at);if(i<1)return false;r.at=path[i-1];if(r.at==='solve')r.log.pop();if(r.at==='decide')r.pick=''}
  return true
 }
 const restart=()=>{runs[key]={...fresh(),done:run().done,best:run().best}};
 function act(k){
  const [head,arg]=k.split(':'),g=game(),r=run(),path=route(g,r);
  if(k==='close'||(k==='back'&&!back()))return learningPath.go('home');
  const add=m=>{const s=follow(g,[...r.log,m]);if(s.ok.length>r.log.length)r.log.push(m);return s};
  if(k==='again')restart();
  if(head==='pick'&&r.at==='decide'&&Object.hasOwn(g.routes,arg)){r.pick=arg;r.at=g.routes[arg][0]}
  if(k==='next'&&!['decide','solve','end'].includes(r.at)){
   const s=follow(g,r.log),on=()=>{r.at=path[path.indexOf(r.at)+1]};
   if(r.at==='talk'?s.all:r.at==='deep'?s.deep.length===g.deep.length:r.at==='bring'?s.brought:true)on();else if(s.rest)add('>')
  }
  if(r.at==='talk'&&head==='who')add('@'+arg);
  if(r.at==='talk'&&head==='ask')add(arg);
  if(r.at==='solve'&&head==='name'&&add('='+arg).named)r.at='found';
  if(r.at==='deep'&&head==='more')add('+'+arg);
  if(r.at==='bring'&&head==='bring')add('$'+arg);
  const now=run();if(now.at==='end'){now.done=true;now.best=Math.min(now.best||99,follow(g,now.log).tries)}
  keep();render();
  // In a talk, bring what was just said to the top. Everywhere else, start at the top of the new screen.
  const said=['ask','who','name','more','bring'].includes(head)&&main.querySelector('.fgTurn.isNow');
  if(said){said.focus({preventScroll:true});main.scrollTop=said.offsetTop-(main.querySelector('.fgTop')?.offsetHeight||0)-10}
  else main.querySelector('.fgStage')?.focus({preventScroll:true});
  if(k!=='back')speak()
 }
 // People talk as soon as their words show up. A reply waits for the typing dots, so you hear it and read it together.
 function speak(soon=false){
  const now=main.querySelector('.fgTurn.isNow [data-hear]'),all=now?[now]:[...main.querySelectorAll('[data-hear]')],dots=now?.querySelector('.fgDots')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  voicePlayer.say(all.map(n=>[...spoken[n.dataset.hear],n]),soon?120:dots?830:380)
 }
 function hearAgain(n){if(n.classList.contains('speaking'))voicePlayer.hush();else voicePlayer.say([[...spoken[n.dataset.hear],n]],0,true)}
 function open(k=key){if(all[k])key=k;if(run().at==='end'&&!kept)restart();kept=false;view='game';keep();render()}
 // The main button sits in the same spot on every screen, so a double tap would jump over one. The second tap doesn't count.
 let moved=-1e9;
 document.addEventListener('click',e=>{
  const n=view==='game'&&e.target.closest('[data-hear]');if(n)return hearAgain(n);
  const b=e.target.closest('[data-game]');if(!b)return;const k=b.dataset.game;
  if(k==='sound'){const on=voicePlayer.flip();b.setAttribute('aria-pressed',on);b.innerHTML=soundIcon();toast(on?'Voices are on':'Voices are off');if(on)speak(true);return}
  if(k==='next'&&e.timeStamp-moved<300)return;
  moved=e.timeStamp;
  if(k==='skip'){skip=true;keep();view='home';render();return}
  if(view==='game')act(k)
 });

 const waiting=()=>!run('shoot').done&&!skip,played=k=>!['decide','end'].includes(run(k).at),part=k=>filled(all[k],run(k))[0]+1;
 // The front door. It says what this is, what you'll do and how long it takes, with one button.
 function door(){
  const steps=[['Decide','Marketing wants '+usd(900)+'. Say yes, or check first.'],['See what happens','Something goes wrong with the money.'],['Find out why','Switch sides and ask good questions.'],['Help them','Pick what you’d bring them.']];
  return '<div class="fgHome"><section class="fgDoor"><div class="fgPitch"><h1>Run a tea company for three minutes.</h1><p>You’re in charge of the money. You don’t need any experience.</p>'+
   '<ol>'+steps.map(([a,b],i)=>'<li><i>'+(i+1)+'</i><span><b>'+a+'</b>'+b+'</span></li>').join('')+'</ol>'+btn('game:shoot',played('shoot')?'Keep going':'Start','fgGo fgLime')+(voicePlayer.can?'<p class="fgLoud">'+icon('sound',18)+'Turn your sound on. Everyone talks.</p>':'')+'</div><div class="fgArt" aria-hidden="true">'+groveArt('brand')+'</div></section>'+
   '<p class="fgSkip">'+go('skip','Skip this and see everything','clLink')+'</p><p class="clDisclaimer ezMadeUp">An independent project. Not made or endorsed by Ramp or NetSuite. The companies, people and numbers are made up. The voices are AI.</p></div>'
 }
 return {all,order,levels,level,draw,open,door,follow,waiting,played,part,at:()=>key,done:k=>run(k).done,best:k=>run(k).best,state:k=>JSON.parse(JSON.stringify(run(k))),
  context:()=>decisionDemo.context(),mark:()=>({at:key+':'+run().at+run().log.length,s:{key,run:JSON.parse(JSON.stringify(run()))}}),
  recall:x=>{if(!isBag(x)||!all[x.key])return;const old=run(x.key);key=x.key;runs[key]={...tidy(key,x.run)};runs[key].done||=old.done;runs[key].best=old.best||runs[key].best;kept=true}}
})();
