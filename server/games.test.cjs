// The seven games, played every way a person can. Every state is reached by pressing what's on the screen, and every one has a way on.
const {load}=require('./harness.cjs'),assert=require('node:assert/strict');
const say=`const tap=k=>press('game',k),plain=()=>words().replace(/&quot;/g,'"'),count=q=>html().split(q).length-1,st=()=>gameRoom.state(gameRoom.at());`;
const wrap=run=>new Function('return '+run.toString().replace('()=>{','()=>{'+say))();

// 1. A first visit shows one button, one small way past it, and nothing else.
load(wrap(()=>{
 assert.equal(view,'home');assert(gameRoom.waiting());assert(plain().includes('Run a tea company for three minutes'));
 assert.equal((html().match(/<button/g)||[]).length,2);assert(html().includes('data-act="game:shoot"')&&html().includes('data-game="skip"'));
 assert(!$('header').innerHTML.includes('<nav')&&!$('header').innerHTML.includes('Org chart'),'no tabs on a first visit');assert(plain().includes('Not made or endorsed by Ramp'));
 tap('skip');assert(!gameRoom.waiting()&&$('header').innerHTML.includes('<nav'));const t=plain();
 for(const w of ['Your games','Easy','Medium','Hard','1 person, 3 questions','3 people, 6 questions','4 people, 9 questions',...gameStories.map(g=>g.name)])assert(t.includes(safe(w))||t.includes(w),w)
}));

// 2. The stories hold together. Levels mean what they say, one question in three finds the clue, and nothing gives the answer away.
load(wrap(()=>{
 const size={easy:[1,2,1],medium:[3,4,2],hard:[4,6,3]};let longest=0,all=0,free=0;const spots=[0,0,0],ends=[0,0,0];
 assert.equal(gameStories.map(g=>g.level).join(),'easy,easy,easy,medium,medium,hard,hard');
 for(const g of gameStories){
  const [people,clues,deep]=size[g.level],ids=g.clues.map(c=>c.id),rs=g.people.map(p=>p.r);
  assert.equal(g.people.length,people,g.key);assert.equal(g.clues.length,clues,g.key);assert.equal(new Set(ids).size,clues);assert.equal(!!g.solve,g.level==='hard');
  if(g.solve)assert.equal(g.solve.filter(o=>!o[1]).length,1,g.key+' has one real problem');
  assert.equal(new Set(g.clues.map(c=>c.who)).size,people,g.key+' gives everyone something to say');
  for(const [i,c] of g.clues.entries()){
   const right=c.asks.findIndex(a=>a.clue);assert(rs.includes(c.who));assert(right>=0&&c.asks.length===3&&c.asks.filter(a=>a.clue).length===1,g.key+' '+c.id);
   for(const a of c.asks)assert(a.clue||a.t&&a.n,g.key+' '+a.q);spots[right]++;all++;longest+=c.asks.every((a,j)=>j===right||a.q.length<c.asks[right].q.length);
   for(const n of c.needs||[])assert(ids.indexOf(n)>=0&&ids.indexOf(n)<i,g.key+' '+c.id);
   if(g.people.length>1)assert(g.level==='hard'?!c.hint:c.lead?c.hint&&rs.every(r=>r===c.who||c.not[r]):g.clues[i-1].who===c.who,g.key+' '+c.id+' has no way to send you to the right person')
  }
  if(g.level==='hard')for(const p of g.people){const mine=g.clues.filter(c=>c.who===p.r);assert(mine.some(c=>!c.needs)||p.early&&p.earlyTip,g.key+' '+p.r+' has nothing to say when it’s too soon')}
  // The deeper questions are about their work. They come one person at a time, and nobody is asked about Ramp.
  assert.equal(g.deep.length,deep,g.key);assert(g.check.startsWith('Is it worth fixing?'),g.key);
  for(const [i,d] of g.deep.entries()){const right=d.asks.findIndex(a=>a.clue);assert(rs.includes(d.who)&&(d.open||i&&g.deep[i-1].who===d.who),g.key+' deep '+i+' starts with nobody talking');assert(d.asks.length===3&&d.asks.filter(a=>a.clue).length===1,g.key+' deep '+i);for(const a of d.asks)assert(a.clue||a.t&&a.n,a.q);spots[right]++;all++;longest+=d.asks.every((a,j)=>j===right||a.q.length<d.asks[right].q.length)}
  for(const a of [...g.clues,...g.deep].flatMap(c=>c.asks))assert(!/\bramp\b/i.test(a.q+a.a),g.key+' talks to a customer about Ramp: '+a.q);
  // One of three things fits. “Nothing to sell here” is always on the list, and sometimes it's right.
  assert.equal(g.bring.length,3,g.key);assert.equal(g.bring.filter(o=>o.name==='Nothing to sell here').length,1,g.key);assert.equal(new Set(g.bring.map(o=>o.name)).size,3);
  const fit=g.bring.filter(o=>!o.no);assert.equal(fit.length,1,g.key+' has one thing that fits');assert(fit[0].who&&fit[0].cant,g.key);free+=fit[0].p==='current';ends[g.bring.indexOf(fit[0])]++;for(const o of g.bring)assert(tools[o.p]&&productNotes.all[o.p]&&o.what,g.key+' '+o.name);
  assert(ids.includes(g.end.best));for(const list of Object.values(g.routes))for(const k of list)assert(g.screens[k],g.key+' '+k);
  assert.equal(Object.keys(g.routes).sort().join(),g.screens.decide.picks.map(p=>p[0]).sort().join())
 }
 assert(spots.every(n=>n>=5),'the good question sits in one place too often: '+spots);assert(longest/all<.6,'the good question is usually the longest one: '+longest+' of '+all);assert(free>=2&&free<=3,'nothing to sell '+free);assert(ends.every(n=>n>=2),'the thing that fits sits in one place too often: '+ends)
}));

// 3. Press everything, everywhere. Two states are the same when you know the same things and stand in the same place.
const total=load(wrap(()=>{
 const hard=/\b(NetSuite|department|ledger|accru\w*|reconcil\w*|sync\w*|variance|GL|general ledger|coding|approver|liabilit\w*|stakeholder|discovery|pain point|procurement|month end|signoff|workflow)\b/i;
 let states=0,ends=0;const best={};
 for(const g of gameStories){
  const sign=()=>{const r=st(),s=gameRoom.follow(g,r.log);if(s.why)return [r.at,r.pick,!!s.missed.length,s.deep.length,[...s.tried].sort().join(),s.rest,s.more.filter(t=>!t.clue).length,[...s.bad].sort().join(),s.brought].join('|');return [r.at,r.pick,[...s.found].sort().join(),s.who,s.cur?.id,[...s.asked].sort().join(),[...s.wrong].sort().join(),s.rest,[...s.missed].sort().join(),s.turns.filter(t=>!t.clue).length].join('|')};
  // Every weak question, wrong name and wrong pick says why.
  const note=k=>{const [h,v]=k.split(':'),[id,i]=(v||'').split('.');return h==='bring'?g.bring[v].no:h==='name'?g.solve[v][1]:h==='ask'?g.clues.find(c=>c.id===id).asks[i].n:h==='more'?g.deep[id].asks[i].n:''};
  const seen=new Map(),queue=[];gameRoom.open(g.key);assert.equal(st().at,'decide');queue.push(gameRoom.mark().s);seen.set(sign(),1);
  while(queue.length){
   const here=queue.shift();gameRoom.recall(here);gameRoom.open(g.key);states++;
   const r=st(),t=plain(),at=r.at,label=g.key+' '+at+' '+r.log.join(' ');
   assert(!hard.test(t),label+' uses a finance word: '+(t.match(hard)||[])[0]);assert(/Part [1-4] of 4/.test(t),label);assert(!/(?:you|they|we|vp) (?:lost|saved) \$/i.test(t),label+' claims a loss or a saving');
   if(!['switch','found','end'].includes(at))assert(/You’re (?:the (?:VP of Finance|salesperson)|in Accounts Payable)/.test(t),label+' doesn’t say who you are');
   const main=count('class="fgGo"'),picks=count('class="fgPick')+count('class="fgAsk"');if(at!=='end')assert.equal(main+(picks?1:0),1,label+' asks for '+main+' and '+picks);
   if(!['talk','deep','end'].includes(at))assert(t.split(' ').length<130,label+' is '+t.split(' ').length+' words');
   const on=[...html().matchAll(/data-game="([^"]+)"/g)].map(m=>m[1]).filter(k=>!['back','close','again'].includes(k));
   if(at==='end'){ends++;const s=gameRoom.follow(g,r.log);best[g.key]=Math.min(best[g.key]||99,s.tries);const few=g.clues.length+g.deep.length;assert(t.includes('You did it in '+s.tries+' questions')&&s.tries>=few,label);assert(html().includes(s.tries===few?'perfect score':'best score is '+few),label);assert.equal(on.length,0);continue}
   assert(on.length,label+' has no way on');assert.equal(new Set(on).size,on.length);
   // Back always works, and doing the same thing again brings you to the same place.
   for(const k of on){gameRoom.recall(here);gameRoom.open(g.key);tap(k);const now=sign();assert(st().at!==at||st().log.length>r.log.length||k==='next',label+' '+k+' does nothing');if(note(k))assert(plain().includes(note(k)),label+' '+k+' doesn’t say why');if(!seen.has(now)){seen.set(now,1);queue.push(gameRoom.mark().s)}tap('back');assert.equal(view,'game',label);assert.deepEqual([st().at,st().log],[at,r.log],label+' '+k+' then Back')}
  }
  assert.equal(best[g.key],g.clues.length+g.deep.length,g.key+' can’t be played perfectly')
 }
 return [states,ends]
}));

// 4. The first game's amounts are the April model's own, and so are the tea company's bill and truck.
load(wrap(()=>{
 const usd=aprilModel.money,s=aprilModel.replay(fieldCases.sample.map((v,i)=>i===18?0:v)),plan=s.adPlan+s.creative;gameRoom.open('shoot');
 assert(plain().includes('Money left '+usd(plan)));tap('pick:yes');for(const v of [s.adCost,s.creative,plan,s.adCost+s.creative,s.adCost+s.creative-plan])assert(plain().includes(usd(v)),usd(v));
 tap('next');assert(plain().includes('Really '+usd(plan-s.adCost)));assert.equal(s.adCost+s.creative-plan,600);
 gameRoom.open('bill');for(const w of [aprilModel.count(s.order)+' cases','600 cases',usd(s.order*5)])assert(plain().includes(w),w);
 tap('pick:pay');for(const w of ['$3,000','$5,000','$8,000'])assert(plain().includes(w),w);
 // The pictures add up too.
 for(const g of gameStories)for(const [k,b] of Object.entries(g.bars||{})){const n=x=>Number(String(x).replace(/[^\d]/g,''));assert.equal(b.parts.reduce((t,p)=>t+n(p[2]),0),n(b.total[1]),g.key+' '+k);for(const p of b.parts)assert.equal(p[1],n(p[2]),g.key+' '+k)}
}));

// 5. Closing keeps your place in every game at once. Playing again starts clean and stays finished.
load(wrap(()=>{
 gameRoom.open('event');for(const k of ['pick:check','next','next','next','next','who:it','who:am','ask:back.0'])tap(k);assert(plain().includes('Clue 1 found'));tap('close');assert.equal(view,'home');assert(gameRoom.waiting());
 tap('skip');{const t=plain();for(const w of ['Part 3 of 4','Keep going','Started','The report’s wrong again'])assert(t.includes(w),'Home forgets the game you started: '+w)}gameRoom.open('jars');tap('pick:buy');press('act','home');gameRoom.open('event');assert.deepEqual(st().log,['@it','@am','back.0']);gameRoom.open('jars');assert.equal(st().at,'result');
 gameRoom.open('boxes');for(const k of ['pick:pay','next','next','ask:kim.2','ask:cover.0','next'])tap(k);assert(plain().includes('You found out why')&&plain().includes('One more thing'));
 for(const k of ['next','more:0.2','next'])tap(k);assert(plain().includes('What would you bring them?')&&plain().includes('The trucks stop coming on Monday'));tap('bring:0');assert(plain().includes('That doesn’t fit'));tap('back');tap('bring:1');assert(plain().includes('That fits')&&plain().includes('What it can’t do')&&html().includes('data-act="product:bill"'));tap('next');assert(plain().includes('Nice work')&&plain().includes('perfect score')&&plain().includes('knew what to bring on your first try'));
 const mark=JSON.parse(JSON.stringify(gameRoom.mark().s));tap('again');assert.equal(st().at,'decide');assert(gameRoom.done('boxes'));learningPath.go('home');assert(plain().includes('1 of 7 done'));
 // The browser's own Back button puts an old state in again. It can't undo finishing.
 gameRoom.recall({key:'boxes',run:{at:'talk',pick:'pay',log:['kim.2'],done:false,best:0}});gameRoom.open('boxes');assert.equal(st().at,'talk');assert(gameRoom.done('boxes'));gameRoom.recall(mark);gameRoom.open('boxes');assert(plain().includes('Nice work'));
 press('act','game:boxes');assert.equal(st().at,'decide');persist()
}));

// 6. Saved progress comes back, the first game's old place moves over, and damaged progress never stops the page.
const kept=(data,k='shoot')=>load(wrap(()=>{const s=gameRoom.state(data.k),door=gameRoom.waiting();clean(html(),'home');for(const g of gameStories){gameRoom.open(g.key);clean(html(),g.key);assert(html().length>400)}return {at:s.at,log:s.log.join(),door,done:s.done}}),{saved:JSON.stringify(data),data:{k}});
assert.deepEqual(kept({first:{at:'talk',pick:'yes',asked:['pitch','saw']}}),{at:'talk',log:'saw.0,saw.1',door:true,done:false});
assert.deepEqual(kept({first:{at:'end',pick:'yes',asked:['saw','would'],done:true,best:2}}),{at:'decide',log:'',door:false,done:true});
// A game finished before it had its last part still counts, and starts over the next time.
assert.deepEqual(kept({games:{skip:true,runs:{shoot:{at:'end',pick:'yes',log:['saw.1','would.2'],done:true,best:2}}}}),{at:'decide',log:'',door:false,done:true});
assert.deepEqual(kept({games:{runs:{shoot:{at:'end',pick:'yes',log:['saw.1','would.2','+0.1','$1','$0'],done:true,best:3}}}}),{at:'end',log:'saw.1,would.2,+0.1,$1,$0',door:false,done:true});
assert.deepEqual(kept({games:{runs:{shoot:{at:'bring',pick:'yes',log:['saw.1','would.2','$0','+0.1']}}}}),{at:'deep',log:'saw.1,would.2',door:true,done:false});
assert.equal(kept({first:{at:'result',pick:'check'}}).at,'whatif');assert.equal(kept({first:{skip:true}}).door,false);assert.equal(kept({first:{done:true},games:{runs:{}}}).door,true);
for(const bad of [7,'x',[],{runs:3},{runs:{shoot:7}},{runs:{shoot:{at:'zzz',pick:'yes'}}},{runs:{shoot:{at:'why',pick:'check'}}},{runs:{shoot:{at:'talk'}}},{runs:{shoot:{at:'end',pick:'constructor'}}},{runs:{shoot:{done:'yes',best:-4}},skip:1,now:'nope'}]){const x=kept({games:bad});assert.equal(x.at,'decide',JSON.stringify(bad));assert(x.door,JSON.stringify(bad))}
assert.deepEqual(kept({games:{runs:{event:{at:'end',pick:'use',log:['@it','@am','back.0','often.2','>','nonsense','<b>'],done:true}}}},'event'),{at:'decide',log:'',door:true,done:true});
assert.deepEqual(kept({games:{runs:{event:{at:'solve',pick:'use',log:['@it','@am','back.0','often.2','>','nonsense','<b>']}}}},'event'),{at:'talk',log:'@it,@am,back.0,often.2,>',door:true,done:false});
load(wrap(()=>{gameRoom.open('shoot');for(const k of ['pick:yes','next','next','next','ask:saw.1','ask:would.2','next','next','more:0.1','next','bring:0','next'])tap(k);assert(plain().includes('Nice work'));learningPath.go('home');assert(plain().includes('1 of 7 done'))}),{blocked:true});
console.log('Played seven games through '+total[0]+' different moments and '+total[1]+' endings. Every one has a way on, one thing to do, and no finance words.');
