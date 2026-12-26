// What customers say, and the way around. One name per page, one way back, and no question that breaks its own rules.
const {load}=require('./harness.cjs');
const run=()=>{
 const A=discoveryAsks,len=t=>t.trim().split(/\s+/).length;let asked=0;
 // 1. Every question is short, single, about the customer's own work, and its reply holds the clue.
 for(const id of A.order){
  const c=A.all[id];assert.equal(c.maybe.length,3,id);assert(c.turns.length>=3&&c.next.length>40,id);assert.equal(c.asks[0][0],'example',id);assert.equal(c.asks.at(-1)[0],'back',id);
  assert.equal(new Set(c.asks.map(x=>x[1])).size,2,id+' speaks to both people');assert(c.asks.some(x=>x[0]==='bridge'),id+' carries a fact across');assert(c.asks.some(x=>x[0]==='stake'),id+' finds the date');
  for(const [step,to,q,reply,clue,why,weak] of c.asks){asked++;assert(A.steps[step]&&['am','vp'].includes(to)&&why,id);assert(reply.includes(clue),id+' '+clue);assert(!/\bramp\b/i.test(q),q);assert(!/[—–]/.test(q+reply+why+(weak||'')),q);if(step!=='back'){assert(len(q)<=20,q);assert((q.match(/\?/g)||[]).length<=1,q);assert(!questionRoom.check(q)||questionRoom.check(q)[0]==='good',q+' breaks its own rule: '+questionRoom.check(q))}}
  for(const [,,q] of c.turns)assert(questionRoom.check(q)?.[0]!=='fix',q);
  if(c.map)assert(fcase(c.map),id);if(c.tour)press('act','tour:'+c.tour);
 }
 for(const [w,l,clue,why,q,skill,then] of nextLines.lines){assert(['am','vp'].includes(w)&&l&&why&&q&&nextLines.kinds[skill],l);assert(l.includes(clue),l);for(const t of [q,then].filter(Boolean)){assert(!/[—–]/.test(t));assert(questionRoom.check(t)?.[0]!=='fix',t)}}
 for(const [bad,good] of A.swaps)assert(questionRoom.check(good)?.[0]!=='fix',good);
 // 2. The quick check speaks up only when it's sure.
 for(const [t,kind] of [['Can I show you a demo?','fix'],['Why didn’t they send it?','fix'],['What happened and who fixed it?','fix'],['Is that a big problem?','fix'],['What are they waiting for?','good'],['Tell me about the last one','good'],['Could you walk me through the last one?',undefined],['',undefined]])assert.equal(questionRoom.check(t)?.[0],kind,t);
 // 3. Read one, try one first, and move on. Reading is remembered.
 for(const id of A.order){press('act','ask:'+id);assert.equal(view,'ask');assert(words2().includes(A.all[id].asks.at(-1)[2].slice(0,40)),id);press('ask','mode:1');assert(!words2().includes(A.all[id].asks[0][2]),id+' gives the question away');for(let i=0;i<A.all[id].asks.length;i++)press('ask','show');assert(words2().includes('If they say this instead'));assert(questionRoom.seen(id),id);press('ask','mode:0')}
 // Typed first tries. A pitch gets one Not yet, then a real question opens the reply. Markup stays text.
 press('act','ask:approvals');press('ask','mode:1');submit('ezAsk','ezAskText','Want to see Bill Pay?');assert(words2().includes('Not yet')&&!words2().includes('due on the 3rd'),'a pitch opened the reply');
 submit('ezAsk','ezAskText','Which <b>bill</b> did they call about?');assert(words2().includes('You asked')&&words2().includes('due on the 3rd'));assert(!html().includes('<b>bill</b>'));submit('ezAsk','ezAskText','where was it between the 3rd and the 14th');assert(words2().includes('Word for word what you asked'));$('ezAskText').value='';press('ask','show');assert(words2().includes('She left in August'));press('ask','mode:0');assert(!words2().includes('You asked'));
 press('ask','all');assert.equal(view,'questions');assert(words2().includes('18 of 18 read'));
 // 4. Six lines, typed or not, and the ones he marks come back first.
 press('ask','lines');const first=[];for(let i=0;i<6;i++){$('ezTyped').value=i%2?'What are they waiting for?':'';for(const f of listeners.submit)f({target:{id:'ezForm'},preventDefault:noop});clean(html(),'line '+i);first.push(memory.asks.marks);press('ask',i<2?'again':'had')}
 assert(words2().includes('That’s six'));assert.equal(questionRoom.rounds(),1);const again=Object.keys(memory.asks.marks).filter(k=>memory.asks.marks[k]===0);assert.equal(again.length,2);press('ask','more');assert(again.some(i=>words2().includes(nextLines.lines[i][1].replace(/&/g,'&'))),'a marked line comes back first');
 // 7. One name per page, and one way back to its tab.
 const pages='cases challenge invoice company tours course levers org workplace learn explore calc questions ask lines funnel calls samewords observe investigate variations compare sim practice review reviews'.split(' ');
 for(const p of pages){learningPath.go(p);const t=$('trail').innerHTML;assert(/data-act="nav:(lab|cases|training)"/.test(t),p+' has no way back');assert(/<b>[^<]{3,}<\/b>/.test(t),p+' has no name')}
 for(const p of ['home','lab','training','library']){learningPath.go(p);assert.equal($('trail').innerHTML,'',p);if(!gameRoom.waiting())assert.equal(($('header').innerHTML.match(/data-act="nav:(?:home|lab|training)"/g)||[]).length,3,'three tabs')}
 // Learn and Practice stay short. Four cards and one fold, and nothing in the lab got lost.
 for(const [p,n] of [['lab',4],['training',4]]){learningPath.go(p);assert.equal((html().match(/class="ezCard"/g)||[]).length,n,p);assert.equal((html().match(/<details/g)||[]).length,1,p)}
 // 8. The path ends with every step ticked, and Home moves on to the month.
 learningPath.go('challenge');for(const k of ['shoot','call','ask1','debrief'])press('demo',k);learningPath.go('invoice');for(const k of ['check','hold','call','who:buyer','q.where','advise','idea:split','change'])press('inv',k);
 // Both pairs of lookalike customers, then the way on to the company.
 for(const [pair,runs] of [['count',[['who:wh','q.where','idea:setting'],['who:wh','q.where','idea:process']]],['report',[['who:am','q.wrong','idea:setting'],['who:am','q.wrong','idea:leave']]]]){press('act','twins:'+pair);assert.equal(view,'samewords');runs.forEach(([who,q,idea],i)=>{for(const k of ['meet:'+i,who,q,'advise',idea])press('same',k)});press('same','side');assert(sameWords.state().seen.includes(pair),pair);assert(html().includes('Next, the $900 photo shoot'),pair+' has no way on')}
 for(const g of gameStories){gameRoom.open(g.key);press('game','pick:'+Object.keys(g.routes)[0]);for(let i=0;i<80&&gameRoom.state(g.key).at!=='end';i++){const r=gameRoom.state(g.key),s=gameRoom.follow(g,r.log),c=g.clues.find(c=>!s.found.includes(c.id)&&(c.needs||[]).every(n=>s.found.includes(n)));press('game',r.at==='solve'?'name:'+g.solve.findIndex(o=>!o[1]):r.at==='deep'&&!s.rest&&g.deep[s.deep.length]?'more:'+s.deep.length+'.'+g.deep[s.deep.length].asks.findIndex(a=>a.clue):r.at==='bring'&&!s.brought?'bring:'+g.bring.findIndex(o=>!o.no):r.at!=='talk'||s.all||s.rest?'next':!s.who?'who:'+c.who:'ask:'+s.cur.id+'.'+s.cur.asks.findIndex(a=>a.clue))}assert(words().includes('perfect score'),g.key)}
 learningPath.go('home');assert(words2().includes('7 of 7 done')&&words2().includes('Now run the company yourself'),words2().slice(0,400));assert(words2().includes('Not made or endorsed by Ramp'));
 persist();console.log('Checked '+asked+' questions in '+A.order.length+' conversations, '+nextLines.lines.length+' quick lines, '+pages.length+' names and the whole path.');
 return store['customerlab.progress.v1']
};
const src='const words2=()=>words().replace(/&quot;/g,\'"\');';
const wrap=new Function('return '+run.toString().replace('const run=','').replace('()=>{','()=>{'+src))();
const saved=load(wrap);
// 9. The same progress opens again, and damaged progress never stops a page.
load(()=>{assert(words().includes('7 of 7 done'));for(const p of ['questions','ask','training','lines']){learningPath.go(p);clean(html(),p)}},{saved});
const good=JSON.parse(saved);
for(const bad of [{asks:7},{asks:{seen:'x',at:4,marks:[],rounds:'z'}},{asks:{seen:['five','growth'],at:'five'}},{rooms:{at:'zz'}}])load(()=>{for(const p of ['home','questions','ask','training','lines']){learningPath.go(p);assert(html().length>200,p);clean(html(),p)}},{saved:JSON.stringify({...good,...bad})});
load(()=>{for(const p of ['questions','ask','lines']){learningPath.go(p);assert(html().length>200,p)}},{blocked:true});
console.log('Checked that the new progress comes back, that damaged progress opens anyway, and that blocked storage still plays.');
