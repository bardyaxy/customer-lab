// Invoice 882. Every figure comes from the worked April, and the same screen can hide three different causes.
const {load}=require('./harness.cjs'),questions=require('./questions.cjs');
const run=()=>{
 const I=invoiceStory,B=I.book,W=witness,go=k=>press('inv',k),state=()=>I.state(),still=()=>html().replace(/id="voice\w+"/g,'');
 view='invoice';render();assert(words().includes('Would you pay this $8,000 bill?'));
 const before=JSON.stringify(memory.april);

 // 1. The numbers on screen match the ledger.
 const M=aprilModel,p=fieldCases.sample,s9=M.replay(p.slice(0,9)),s10=M.replay(p.slice(0,10)),s25=M.replay(p.slice(0,25)),end=M.replay(p),n=I.numbers;
 assert.deepEqual([n.order,n.bill,n.here,n.open],[s10.order,s10.order*5,s9.delivered*5,(s10.order-s9.delivered)*5]);
 assert.deepEqual([n.bill,n.here,n.open,n.profit,n.short],[8000,3000,5000,540,200]);
 assert.equal(I.dates.due.cash,s25.a.cash);assert.equal(I.dates.early.cash,s10.a.cash-8000);
 assert.equal(I.dates.due.close,end.a.cash);assert.equal(I.dates.late.close-8000,end.a.cash);

 // 2. Paying early, on time or late moves cash. Profit never moves, and nothing is saved.
 for(const [path,own] of [[['pay'],'early'],[['check','pay'],'early'],[['check','hold'],'due']]){
  go('reset');path.forEach(go);assert(words().includes('Your run'));
  for(const when of ['early','due','late']){go('when:'+when);assert(words().includes('$540'),when);assert(words().includes(M.money(I.dates[when].cash)),when);assert.equal(words().includes(when===own?'What you did':'Try another date'),true,path+' '+when)}
 }
 go('reset');go('check');go('hold');assert(words().includes('Holding the bill saved $0'));

 // 3. Changing the count makes the match pass and the shelf wrong. It can be put back.
 go('reset');go('check');go('force');for(const t of ['The numbers match. The truck is still on the road.','1,600','600'])assert(words().includes(t),t);
 go('undo');assert(words().includes('You held the bill and paid it on time.')||words().includes('Back to your run'));
 // A different choice later is a preview. The first one stays.
 go('reset');go('pay');go('check');go('hold');assert(words().includes('In your run you paid it without checking'));assert.equal(state().run,'paid');go('home');assert.equal(state().look,null);assert(words().includes('You paid for 1,000 cases'));

 // 4. The record moves one date at a time and never contradicts the ledger.
 go('trail');const t=evidence.trail('bill',p);
 t.stops.forEach((x,i)=>{go('stop:'+i);assert(words().includes('April '+x.day+'.'));for(const [,v] of x.rows)assert(html().includes(safe(v)));assert.equal(I.context().day,x.day);assert.equal(I.context().record,'bill')});

 // 5. People, tapped and typed.
 const open=who=>{I.recall({run:'held',page:'ask',who});I.draw()};let tapped=0;
 for(const who of Object.keys(B.asks))for(const [id,label] of B.asks[who]){
  open(who);if(!html().includes('data-inv="q.'+id+'"'))continue;
  go('q.'+id);const page=still();open(who);go('own');submit('ivForm','ivTyped',label);assert(still()===page,who+' '+id+' reads differently when typed');tapped++
 }
 assert(tapped>=14);go('reset');go('pay');go('call');
 for(const [who,,q,ids,type] of data.invoice){const r=W.ask(B,who,q);assert(ids.split('|').includes(r.id),who+' “'+q+'” read as '+r.id);if(type)assert(type.split('|').includes(r.type),q+' typed '+r.type)}
 // Receiving can't discuss payment, and AP can't see the dock.
 assert.equal(W.ask(B,'wh','Was the supplier paid late?').type,'pass');assert.equal(W.ask(B,'ap','Were they on the dock?').type,'pass');
 for(const who of Object.keys(B.asks))for(const id of [...Object.keys(B.facts),...B.claims.map(c=>c.id)]){const r=W.ask(B,who,'','',[],id);assert(!/undefined|NaN/.test(JSON.stringify(r)));assert(!/\b(?:saved|lost) \$/.test(r.a.replace(/That isn’t a saving\./,'')),r.a)}

 // 6. Five suggestions, each answered by the person it lands on. One fits, and one is right for another problem.
 for(const [k,label] of I.ideas){go('advise');go('idea:'+k);assert(html().includes(safe(label)));assert.equal(words().includes('One small test'),k==='split')}
 // Suggesting the right thing without checking first gets called out.
 go('reset');go('pay');go('call');go('advise');go('idea:split');assert(words().includes('You got here before checking where the cases were or what Sales knew'));

 // 7. Three facts, one screen. Accounts Payable sees the same thing every time, and the first move differs.
 go('change');const screens=new Set(),moves=new Set();
 for(const k of Object.keys(I.causes)){go('cause:'+k);screens.add(html().match(/<div class="ivScreen">.*?This screen didn’t change\./s)[0]);moves.add(I.causes[k].first)}
 assert.equal(screens.size,1);assert.equal(moves.size,3);

 // 8. Saved, reopened and escaped.
 go('call');go('who:buyer');go('own');submit('ivForm','ivTyped','<b onclick=x>Where</b> were the other cases?');assert(!/<b onclick/.test(html()));
 const page=still(),kept=JSON.parse(store['customerlab.progress.v1']).invoice;I.recall(kept);I.draw();assert.equal(still(),page);
 for(const bad of [null,{},{run:'x'},{run:'held',page:'asked',asks:[{who:'zz',q:'x'}]},{run:'held',page:'idea',idea:'nope'},{page:'trail'},{run:'forced',look:'paid',page:'forced'}]){I.recall(bad);I.draw();clean(html(),JSON.stringify(bad))}
 assert.equal(JSON.stringify(memory.april),before);
 console.log('Checked invoice 882 against the ledger, '+data.invoice.length+' phrasings, 5 suggestions, 3 hidden causes behind one screen and safe restores.');
};
load(run,{data:questions});
