// Free text in the account meeting. Everyday wording lands, both people answer from what they knew and a change of subject is part of the call.
const {load}=require('./harness.cjs'),questions=require('./questions.cjs');
const run=()=>{
 const D=discoveryRoom,F=fieldCases,M=aprilModel,S=[...F.company(F.sample),...F.twins],by=k=>S.find(c=>c.key===k);
 const some=['workflow','example','cause'].map(g=>({gained:g,r:'am',q:'x',a:'x'}));
 // Accounting hands decisions to Finance, and Finance hands records to Accounting. Anything else should be answered.
 const handoff=(r,want)=>r==='am'?want==='impact':['cause','scale','contrast','workflow'].includes(want);
 let asked=0;
 for(const [key,people] of Object.entries(data.talk))for(const [r,sets] of Object.entries(people))for(const [want,list] of Object.entries(sets))for(const q of list){
  asked++;const t=D.answer(by(key),some,q,r),at=key+' '+r+' “'+q+'” read as '+t.k+' '+t.flag;
  assert.equal(t.k,want,at);assert(!['vague','unclear','early'].includes(t.flag),at);if(t.flag==='redirect')assert(handoff(r,want),at);clean(t.a+t.note,at)
 }

 // 1. “What did you know when you decided?” belongs to Finance, whenever it comes up and in any April.
 const knew=['What number did you see when you approved the shoot?','What were you looking at when you said yes?','What did the report show when you approved it?','What did you know when you approved the $900?','Had you seen the ads yet?','Who told you there was $3,500 left?','What was that decision based on?','What made you say yes?'];
 for(const q of knew){const t=D.answer(by('media'),[],q,'vp');assert.equal(t.a,'The report said $3,500 was left, so I said yes to $900. The ads weren’t in it yet.',q);assert.equal(t.flag,'')}
 for(const [k,q] of [['supply','Did you know a truck was missing?'],['period','What number did you see for April?'],['people','Did you know about the extra work?'],['growth','Did you know orders went unfilled?']])assert.equal(D.answer(by(k),[],q,'vp').a,D.knew(by(k)).a,q);
 // Right after that, a short follow up is clear. On its own it still needs a record.
 const saw=D.answer(by('media'),[],knew[1],'vp');for(const q of ['What would you have done differently?','What would you have cut?','Would you still have gone ahead?']){assert(D.answer(by('media'),[saw],q,'vp').a.startsWith('I would have asked Marketing what could wait.'),q);assert.equal(D.answer(by('media'),[],q,'vp').flag,'vague',q)}

 // Naming the record counts as an example, so the first question can earn the cause or the numbers.
 for(const [q,k] of [['How did the ads end up in Sales?','cause'],['How many charges had the wrong department?','scale']]){const t=D.answer(by('media'),[],q,'am');assert.equal(t.gained+t.also,k+'example',q);assert(D.getKnown([t]).has('example')&&D.getKnown([t]).has(k),q)}
 assert.equal(D.answer(by('media'),[],'Why does this keep happening?','am').gained,'example');

 // 2. Every direct answer agrees with the books of the April it came from.
 let months=0;
 for(let i=0;i<300;i++){
  const p=anyMonth(),s=M.replay(p.slice(0,18)),end=M.replay(p),C=Object.fromEntries(F.company(p).map(c=>[c.key,c]));months++;
  const say=(k,q,r='am')=>{const t=D.answer(C[k],some,q,r);clean(t.a,k+' '+q);return t.a};
  const shown=s.budgetError?s.adPlan+900:s.adPlan+900-s.adCost,spent=p[18]?300:900;
  const line=say('media','What did you know when you approved it?','vp');assert(line.includes(M.money(shown)+' was left')&&line.includes('yes to '+M.money(spent)),line);assert.equal(line.includes('weren’t in it yet'),!!s.budgetError,line);
  assert(say('media','Was the amount right?').includes(M.money(s.adCost)));assert(/^No\./.test(say('media','Was the receipt missing?')));
  assert.equal(say('media','How did you find out?','vp'),s.budgetError?'Accounting moved the ads on April 30. That’s when I saw it.':'It was in the report on April 19.');
  assert(say('supply','Was anything lost?').includes(M.count(end.order-600)+' were on a truck'));
  assert.equal(/^Yes/.test(say('people','Was it stuck waiting for approval?')),!end.backup,say('people','Was it stuck waiting for approval?'));assert.equal(/^No\./.test(say('people','Was the receipt missing?')),!!end.training,say('people','Was the receipt missing?'));
  assert.equal(/May reversal/.test(say('period','Was it a duplicate?')),!!end.accrued,say('period','Was it a duplicate?'));
  assert.equal(/extra minutes/.test(say('people','Did you know about the extra work?','vp')),!end.backup||!end.training,say('people','Did you know about the extra work?','vp'));
 }

 // 3. Nine ways to change the subject. A real reply follows the turn, a pitch is coached and a case question goes back to the case.
 const where={have:'supply',scramble:'period'},turn=(k,c=by(where[k]||'media'))=>[c,D.turnsFor(c).find(a=>a.key===k)];let replies=0;
 for(const [list,ok] of [[data.turns.good,true],[data.turns.bad,false]])for(const [k,lines] of Object.entries(list))for(const q of lines){const [c,a]=turn(k),t=D.handle(c,[],q,a.r,a);replies++;assert.equal(t.cut?.ok,ok,k+' “'+q+'” → '+t.a);clean(t.a+(t.note||''),q)}
 const back={am:['Can you give me an example?','How did the charge end up in Sales?','Who fixed the department?','Was the receipt attached?'],vp:['What number did you see when you approved the shoot?','What did the report show on April 19?','Would you still have approved the shoot?']};
 for(const a of D.turnsFor(by('media')))if(a.key!=='time')for(const q of back[a.r])assert.equal(D.handle(by('media'),[],q,a.r,a).a,D.answer(by('media'),[],q,a.r).a,a.key+' took “'+q+'”');
 // Each turn has to fit the April on the table, and every one can come up.
 const heard=new Set();for(const c of F.company(F.sample)){const n=D.turnsFor(c).length;for(let i=0;i<n;i++)heard.add(D.aside(i,c).key)}assert.equal(heard.size,9);
 assert(!D.turnsFor(by('people')).some(a=>['promise','have','scramble'].includes(a.key)));
 // 4. The Discovery room reads questions the same way. It has no ruled out reply, so those go to the cause.
 let same=0;for(const [key,people] of Object.entries(data.talk))for(const [r,sets] of Object.entries(people))for(const [want,list] of Object.entries(sets))for(const q of list)same+=(D.kind(q,r,key)||questionModel.classify(q))===(want==='contrast'?'cause':want);
 assert(same/asked>.97,'the Discovery room reads '+same+' of '+asked);
 for(const q of ['So the sync failed and you lost $3,200, right?','Can I show you Ramp Budgets?','Could Accounting bring the April 11 charge on Tuesday to review?','So the ads were in Sales until April 30. Is that right?'])for(const r of ['am','vp'])assert.equal(D.kind(q,r),'',q);
 console.log('Checked '+asked+' everyday questions, what each person knew in '+months+' Aprils, '+replies+' replies across nine changes of subject.');
};
load(run,{data:questions});
