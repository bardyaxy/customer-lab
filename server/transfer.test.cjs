// The same complaint from two customers. The cause differs, so the sensible next step has to differ too.
const {load}=require('./harness.cjs'),questions=require('./questions.cjs');
const run=()=>{
 const T=sameWords,W=witness,go=k=>press('same',k),state=()=>T.state();
 view='samewords';render();assert(words().includes('Two customers said the same thing.'));
 for(const [id,p] of Object.entries(T.pairs)){
  const [a,b]=p.customers;assert.notEqual(a.best,b.best,id);
  // Both answer every topic, and the line that splits them is different.
  const who=p.cast.find(r=>a.say[p.key][r]?.[0]!=='>');assert.notEqual(a.say[p.key][who],b.say[p.key][who]);
  for(const c of [a,b]){assert(c.ideas[c.best][2].includes('fits'));assert.equal(Object.keys(c.ideas).length,4);for(const r of c.reveals){const [w,t]=r.split('.');assert(c.say[t][w]&&c.say[t][w][0]!=='>',id+' '+r)}}
 }
 // At least one good answer in the set sells nothing.
 assert(Object.values(T.pairs).some(p=>p.customers.some(c=>c.best==='leave')));

 // Three questions each. No coaching until the end.
 go('meet:0');go('who:ap');go('q.guess');
 for(const t of ['You jumped','Check the premise','Now you know','Still open'])assert(!words().includes(t),t);
 assert(words().includes('2 questions left'));
 // A question the rules can't read costs nothing and stays in the box.
 go('people');go('who:wh');go('own');submit('swForm','swTyped','purple elephants');assert(words().includes('doesn’t count')&&html().includes('>purple elephants</textarea>'));assert.equal(state().runs.count0.asks.length,1);
 submit('swForm','swTyped','Where are the missing jars?');assert(words().includes('1 question left'));
 go('people');go('who:vp');go('q.impact');assert(!html().includes('data-same="people"'),'a fourth question is offered');
 go('advise');go('idea:product');assert(words().includes('One moment to retry')&&words().includes('Would automatic invoice capture fix this?'));
 go('advise');go('idea:setting');assert(words().includes('That fits this customer.'));
 // Same guess, second customer. It no longer fits.
 go('meet:1');go('who:wh');go('q.where');go('people');go('who:ap');go('q.agree');go('advise');go('idea:setting');assert(words().includes('That fixes a step that works.'));
 go('advise');go('idea:process');assert(words().includes('What held up')&&!words().includes('to retry'),'a clean call got invented faults');
 go('side');for(const c of T.pairs.count.customers)assert(words().includes(c.say.where.wh));assert(words().includes('What was different.'));assert.equal((html().match(/class="isClue"/g)||[]).length,2);
 // Retry goes back to the question that needed it.
 T.recall({pair:'count',at:0,page:'review',runs:{count0:{asks:[{who:'wh',q:'What did you count?'},{who:'buyer',q:'So the supplier sent you short, right?'},{who:'vp',q:'Did this change a decision you made?'}],idea:'process'}}});T.draw();
 assert(words().includes('Moments to retry'));go('retry:1');assert.equal(state().runs.count0.asks.length,1);assert(words().includes('2 questions left'));

 // Rules can misread somebody's own words. Taking the question back returns it, and the words, at no cost.
 T.recall({pair:'count',at:0,page:'ask',who:'ap'});T.draw();go('who:ap');go('own');submit('swForm','swTyped','Did the second truck ever show up?');assert(words().includes('2 questions left')&&html().includes('data-same="undo"'));
 go('undo');assert(words().includes('3 questions left')&&words().includes('doesn’t count'));assert(html().includes('Did the second truck ever show up?</textarea>'));assert.equal(state().runs.count0.asks.length,0);
 go('lines');go('q.'+T.books.count0.asks.ap[0][0]);assert(!html().includes('data-same="undo"'),'a supplied question can’t be misread');

 // The second pair ends with a recommendation to leave things alone.
 go('back');T.open('report');T.draw();go('meet:1');go('who:am');go('q.wrong');go('people');go('who:vp');go('q.used');go('advise');go('idea:leave');assert(words().includes('they agree to leave it'));

 for(const [who,key,q,ids,type] of data.samewords){const r=W.ask(T.books[key],who,q);assert(ids.split('|').includes(r.id),key+' '+who+' “'+q+'” read as '+r.id);if(type)assert(type.split('|').includes(r.type),q+' typed '+r.type)}
 // The same hunch is right for one customer and wrong for the other.
 assert.equal(W.ask(T.books.report0,'am','So the sync failed?').type,'checked');assert.equal(W.ask(T.books.report1,'am','So the sync failed?').type,'premise');
 // Tools can't give the cause away before the learner commits.
 T.recall(null);T.draw();assert(T.context().blind&&!T.context().id);
 for(const bad of [{pair:'zz'},{pair:'count',page:'side'},{pair:'count',page:'review',runs:{count0:{asks:'x',idea:'zz'}}},{runs:[1],seen:'count'}]){T.recall(bad);T.draw();clean(html(),JSON.stringify(bad))}
 console.log('Checked 4 customers with 2 shared complaints, '+data.samewords.length+' phrasings, hidden coaching, fair retries and side by side calls.');
};
load(run,{data:questions});
