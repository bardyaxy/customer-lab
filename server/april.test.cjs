// The month remembers. Consequences, records and conversations all come from the choices that were saved.
const {load}=require('./harness.cjs');
const run=()=>{
 const E=evidence,M=aprilModel,bad=t=>/undefined|NaN|\[object|null/.test(t),plain=month(()=>0);
 const months=[fieldCases.sample.slice(),fieldCases.plain.slice(),plain,month(()=>1),...Array.from({length:220},anyMonth)];let stops=0;

 for(const p of months){
  const s=M.replay(p),b=E.behind(p),m=M.amounts(s);
  // 1. Days waited and minutes worked are separate, and the minutes match the ledger.
  assert.equal(b.work.reduce((n,w)=>n+w.minutes,0),s.minutes);assert(b.open.every(w=>w.days===(w.to??30)-w.from&&w.days>0));assert.equal(b.closed,true);
  // 2. An outcome only points back to days that already happened.
  for(let day=1;day<=30;day++)for(const e of E.echoes(p.slice(0,day))){assert(!bad(e.text)&&e.from.every(n=>n<day&&n>0),day+' '+e.text)}
  // 3. Six records follow the ledger, one date at a time.
  const at=n=>M.replay(p.slice(0,n));
  for(const id of E.ids){
   const t=E.trail(id,p);assert(t&&!bad(JSON.stringify({...t,rows:0})),id);stops+=t.stops.length;
   assert(t.stops.every((x,i)=>!i||x.day>t.stops[i-1].day));assert(fcase(t.caseId)&&tools[t.tool]&&t.people.every(r=>roles[r]));
   for(const x of t.stops)for(const [r,w] of x.sees)assert(roles[r]&&w.length>4)
  }
  const row=(id,day,k)=>Object.fromEntries(E.trail(id,p).stops.filter(x=>x.day<=day).at(-1).rows.map(([a,v])=>[a,v]))[k];
  assert.equal(E.trail('bill',p).amount,s.order*5);assert.equal(row('bill',30,'Paid'),M.money(s.order*5));
  assert.equal(row('ads',30,'Charged'),M.money(s.adCost));assert.equal(row('ads',30,'Department'),'Marketing');
  const shown=s.adPlan+900-at(19).a.ads;assert.equal(row('ads',19,'Marketing’s report shows'),M.money(Math.abs(shown))+(shown<0?' over':' left'));
  assert.equal(E.trail('creative',p).amount,s.creative);
  // 4. A month in progress never shows what comes next.
  for(const cut of [5,11,17,23]){for(const id of E.ids){const t=E.trail(id,p.slice(0,cut));if(t)assert(t.stops.every(x=>x.day<=cut)&&t.last<=cut)}assert(E.records(p.slice(0,cut)).every(r=>r.day<=cut));assert.equal(E.threads(p.slice(0,cut)).length,0)}
  // 5. Five conversations, most useful first. Quiet ones only appear when nothing went wrong.
  const t=E.threads(p);assert.equal(t.length,5);assert(t.every((x,i)=>!i||x.weight<=t[i-1].weight));assert(t.every(x=>x.days.length&&!bad(JSON.stringify(x))));
  const by=Object.fromEntries(t.map(x=>[x.key,x]));
  assert.equal(by.media.weight===0,!s.budgetError&&s.scoped&&s.adCost+s.creative<=s.adPlan+900);assert.equal(by.people.weight===0,!!s.training&&!!s.backup);assert.equal(by.growth.weight===0,!s.lost);
  assert(!/lost \$|saved \$/.test(JSON.stringify(t)));
  // 6. Every desk has one view and one blind spot on every day.
  for(const r of Object.keys(roles))for(const day of [1,10,19,30]){const v=E.view(r,p,day);assert(v.length===2&&!bad(v.join())&&v.every(x=>x.length>8),r+' '+day)}
 }

 // 7. Play a month on screen. The outcome shows what led to it, and each date opens.
 const pick=(p,upto=30)=>{for(let i=0;i<upto;i++){press('company','pick:'+p[i]);const e=E.echoes(p.slice(0,i+1));assert.equal((html().match(/class="gtEcho"/g)||[]).length,i<29&&e.length?1:0,'April '+(i+1));for(const x of i<29?e:[])assert(html().includes(x.text));if(i<29)press('company','next')}};
 const sample=fieldCases.sample.slice();learningPath.go('company');pick(sample);
 for(const t of ['You closed on time. Here’s what it took.','190 minutes','21 days','Your April in their words','Finance approved $900 while the report was missing $3,200 of ads.'])assert(words().includes(t),t);
 press('company','past:1');assert(dlg.innerHTML.includes('Set spending permissions'));

 // 8. Finish another month. The first one stays, opens again and never touches the new one.
 press('company','reset');press('company','rewind:0');assert.equal(memory.april.choices.length,0);assert.deepEqual(memory.pastAprils,[sample]);
 const next=month(()=>0);pick(next,12);const now=JSON.stringify(memory.april);
 press('company','earlier');assert(dlg.innerHTML.includes('Your last finished April'));press('company','look:0');assert(words().includes('An earlier April.')&&words().includes('You earned $540.')&&words().includes('190 minutes'));
 for(const k of ['pick:0','rewind:0','reset','undo','next'])press('company',k);assert.equal(JSON.stringify(memory.april),now,'looking back changed the current month');
 assert.deepEqual(companyLab.context().choices,sample);
 press('company','unlook');assert.equal(JSON.stringify(memory.april),now);assert(words().includes('April 13 of 30'));
 // Take a call about the earlier month. The customer talks about that one.
 press('company','look:0');press('company','talk:media');assert.equal(view,'investigate');assert.deepEqual(accountStudio.april().picks,sample);
 learningPath.go('company');assert(!words().includes('An earlier April.'));
 // The same finished month is only kept once, and the list stays short.
 for(let i=0;i<9;i++){press('company','rewind:0');pick(anyMonth())}press('company','rewind:0');assert(memory.pastAprils.length<=6&&new Set(memory.pastAprils.map(String)).size===memory.pastAprils.length);

 // 9. The meeting starts with the conversation this April needs most.
 memory.april={choices:sample.slice(),pending:false};press('act','owncase');assert.equal(accountStudio.current().key,E.threads(sample)[0].key);
 const tidy=fieldCases.plain;memory.april={choices:tidy.slice(),pending:false};press('act','owncase');assert.equal(accountStudio.current().key,E.threads(tidy)[0].key);
 // An unfinished month is named as unfinished. It isn't swapped for the worked example.
 memory.april={choices:sample.slice(0,8),pending:false};learningPath.go('training');assert(words().includes('Finish your April to practice with your own numbers')&&!words().includes('Investigate my April'));
 console.log('Checked '+months.length+' Aprils and '+stops+' record dates against the ledger, plus earlier months, live months and the first conversation.');
};
load(run);
