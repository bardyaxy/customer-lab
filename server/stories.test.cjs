// The opening story. Two approvals share one set of books, and only the people can tell them apart.
const {load}=require('./harness.cjs'),questions=require('./questions.cjs');
const run=()=>{
 const D=decisionDemo,B=D.book,W=witness,go=k=>press('demo',k),state=()=>D.state();
 const april=JSON.stringify(memory.april),sample=fieldCases.sample.slice();learningPath.go('challenge');

 // 1. Same shoot, same books, different reasons.
 const results={};
 for(const [name,path] of Object.entries({blind:['shoot'],knew:['check','shoot'],edit:['check','edit']})){
  go('reset');path.forEach(go);results[name]=words();
  const s=D.context().picks,m=aprilModel.replay(s),total=m.adCost+m.creative;
  assert.deepEqual([total,total-m.adPlan-900,aprilModel.amounts(m).profit,m.a.cash],name==='edit'?[3500,0,1140,46500]:[4100,600,540,46500],name);
  assert.equal(D.context().knew,name!=='blind');
 }
 const money=t=>t.slice(0,t.indexOf('Accounting Manager')).match(/\$[\d,]+/g).join();
 assert.equal(money(results.blind.slice(results.blind.indexOf('Budget shown'))),money(results.knew.slice(results.knew.indexOf('Budget shown'))));
 assert.notEqual(results.blind,results.knew);
 assert(results.blind.includes('The shoot put you $600 over')&&results.knew.includes('You chose to go $600 over'));
 // What each VP saw is marked on a different line.
 assert(/Budget shown\s+You saw this/.test(results.blind)&&/Actually left\s+You saw this/.test(results.knew));

 // 2. The wrong department has one answer in both stories. The decision has two.
 const say=(who,kind,id)=>W.ask(B,who,'',kind,[],id).a;
 assert.equal(say('am','blind','fixed'),say('am','knew','fixed'));
 for(const id of ['saw','would','anyway','warned'])assert.notEqual(say('vp','blind',id),say('vp','knew',id),id);
 go('reset');go('shoot');go('both');
 for(const [id,verdict] of [['fixed','Same answer.'],['saw','Different answers.'],['would','Different answers.']]){go('pair:'+id);assert(words().includes(verdict));for(const kind of ['blind','knew'])assert(html().includes(safe(say(id==='fixed'?'am':'vp',kind,id))))}
 assert(words().includes('Your run'));

 // 3. Nobody answers for somebody else.
 for(const kind of ['blind','knew','edit']){
  for(const id of ['would','anyway','photos','need','regret'])assert.equal(W.ask(B,'am','',kind,[],id).type,'pass','Accounting speaks for Finance on '+id);
  for(const id of ['fixed','posted','cause','failed','often','effort','setup'])assert.equal(W.ask(B,'vp','',kind,[],id).type,'pass','Finance speaks for Accounting on '+id);
 }

 // 4. No reply and no coaching line claims a $3,200 loss or an automatic $600 saving.
 const every=[];
 for(const kind of ['blind','knew','edit'])for(const who of ['am','vp'])for(const id of [...Object.keys(B.facts),...B.claims.map(c=>c.id),'test','pitch','vague'])for(const known of [[],['saw']]){const r=W.ask(B,who,'',kind,known,id);if(id==='found'&&who==='am'||id==='habit'&&who==='am')continue;every.push(r.a,r.know,r.open,r.note,r.title);assert(r.a.length>5,who+' '+kind+' '+id)}
 for(const t of every){assert(!/undefined|NaN/.test(t));assert(!/\b(?:you|we|they|Finance|the company) (?:lost|saved|wasted) \$/.test(t.replace(/didn’t lose \$/,'')),t);assert(!/would(?:’ve| have) saved \$/.test(t),t)}

 // 5. A question, a hunch and a sales pitch get different replies.
 const ask=(q,kind='blind',who='vp',known=[])=>W.ask(B,who,q,kind,known);
 assert.equal(ask('Did the sync fail?','blind','am').type,'fact');
 assert.equal(ask('So the sync failed?').type,'premise');assert.equal(ask('The sync failure cost you $3,200.').type,'premise');
 assert.equal(ask('We should turn on a Marketing default.').type,'pitch');
 assert.equal(ask('We should turn on a Marketing default.','blind','vp',['saw']).type,'later');
 assert.equal(ask('We should turn on a Marketing default.','knew').a.includes('already had the right number'),true);
 assert(ask('Was the $600 avoidable?').a.startsWith('I don’t know'));assert(ask('Why did you approve it anyway?','knew').a.includes('fresh photos'));assert(ask('Why did you approve it anyway?').a.includes('report showed $3,500'));

 // 6. Ordinary phrasings land where they should.
 for(const [who,kind,q,ids,type] of data.campaign){const r=ask(q,kind,who);assert(ids.split('|').includes(r.id),who+' '+kind+' “'+q+'” read as '+r.id);if(type)assert(type.split('|').includes(r.type),q+' typed '+r.type)}

 // 7. Tapping a follow up and typing it give the same page. Typed HTML stays text.
 for(const path of [['shoot'],['check','shoot'],['check','edit']])for(const who of ['am','vp']){
  go('reset');path.forEach(go);go('call');go('ask1');go('follow:'+who);
  for(const [id,label] of W.offers(B,who,D.context().knew?state().run.edit?'edit':'knew':'blind',state().talk.used)){
   go('f.'+id);const tapped=html();go('again');go('own');submit('cfForm','cfTyped',label);assert.equal(html().replace(/id="voice\w+"/g,''),tapped.replace(/id="voice\w+"/g,''),who+' '+id);go('again')
  }
 }
 go('own');submit('cfForm','cfTyped','<img src=x onerror=alert(1)><script>alert(2)</script>');assert(!/<img src=x|<script>alert/.test(html()));

 // 8. A preview keeps its own conversation. Leaving it halfway changes nothing.
 go('reset');go('shoot');go('call');go('ask1');const mine=JSON.stringify(state().run),talk=JSON.stringify(state().talk);
 go('both');go('swap');assert(words().includes('What if.')&&words().includes('In your run you approved $900 from the report'));
 go('call');go('ask0');assert.equal(JSON.stringify(state().talk),talk,'the preview wrote to the real call');
 const left=JSON.stringify(memory.quick);D.recall(JSON.parse(left));D.draw();assert.equal(JSON.stringify(state().run),mine);
 go('home');assert.equal(JSON.stringify([state().run,state().look]),JSON.stringify([JSON.parse(mine),null]));assert(words().includes('The shoot put you $600 over'));
 // The VP who never checked still hasn't, after looking at the edit.
 go('call');assert(words().includes('The report showed $3,500 left when I approved the shoot'));

 // 9. Saved text comes back to the same page, and replies are worked out again.
 go('ask1');go('follow:am');go('f.fixed');const page=html().replace(/id="voice\w+"/g,''),kept=JSON.parse(store['customerlab.progress.v1']).quick;
 assert(!JSON.stringify(kept).includes('April 30, when we closed'),'replies are stored');
 D.recall(kept);D.draw();assert.equal(html().replace(/id="voice\w+"/g,''),page);

 // 10. The learner explains it back. Mixing up a wrong label and a decision gets a nudge, not a score.
 go('debrief');submit('ceForm','ceTyped','The department was wrong so the report was wrong, but only Finance knows if it would still have approved the shoot.');assert(words().includes('That holds up.'));
 submit('ceForm','ceTyped','The wrong department caused Finance to overspend and we would have saved $600.');assert(words().includes('goes further than the evidence'));
 assert(!/\b(?:score|points|\d+%)\b/i.test(words()));
 for(const need of ['You can say','You can’t say yet','It worked if','You’re wrong if','Tuesday'])assert(words().includes(need),need);

 assert.equal(JSON.stringify(memory.april),april);assert.deepEqual(fieldCases.sample,sample);
 console.log('Checked two identical ledgers, '+data.campaign.length+' phrasings, '+every.length/5+' replies for loss or savings claims, previews, saved pages and typed HTML.');
};
load(run,{data:questions});
