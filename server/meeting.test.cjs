// The account meeting. Plain questions are understood, honest calls aren't punished and leaving things alone can be right.
const {load}=require('./harness.cjs'),questions=require('./questions.cjs');
const run=()=>{
 const D=discoveryRoom,F=fieldCases,go=k=>press('fd',k),S=F.company(F.sample);
 // 1. Ordinary phrasings in five April topics.
 for(const [key,who,got,q,want] of data.meeting){
  const c=S.find(x=>x.key===key),turns=[];for(const k of got){const [r,l]=D.line(c,k);turns.push(D.answer(c,turns,l,r,k))}
  const t=D.answer(c,turns,q,who);assert(want.split('|').some(w=>w[0]==='!'?t.flag===w.slice(1):t.k===w||t.gained===w),key+' '+who+' “'+q+'” read as '+t.k+' '+t.flag)
 }
 const earned=(c,ks=['example','cause','impact'])=>{const t=[];for(const k of ks){const [r,l]=D.line(c,k);t.push(D.answer(c,t,l,r,k))}return t};

 // 2. Leaving it alone. Right when the current setup worked, and not before anyone has asked.
 const fine=F.company(F.plain),calm=fine.filter(D.quiet);assert.deepEqual(calm.map(c=>c.key).sort(),['media','people']);
 for(const c of calm){
  const early=D.answer(c,[],'I’d leave it alone.','vp');assert.equal(early.flag,'early');
  const t=D.answer(c,earned(c),'I would leave this alone and check back if it changes next month.','vp');assert.equal(t.gained,'meeting',c.key);assert(!t.flag);
  assert(D.closing(c,'Nothing needs to change here. Let’s look again next month.').ok)
 }
 const media=S[0];assert.equal(D.quiet(media),false);assert.equal(D.closing(media,'I’d leave it alone.').ok,false);
 assert.equal(D.answer(media,earned(media),'I’d leave it alone.','vp').flag,'fit');
 // Keeping the software and naming the real handoff is accepted where the cause sits outside it.
 const supply=S.find(c=>c.key==='supply');assert.equal(D.answer(supply,earned(supply),'I’d leave the invoice check alone and change how Sales promises dates.','vp').gained,'confirm');
 // A close without a success measure still counts, and the note asks for one.
 const close='Could Accounting bring the April 11 charge on Tuesday to review?';assert(D.closing(media,close).ok&&D.closing(media,close).note.includes('prove you right or wrong'));
 assert(!D.closing(media,close+' If the next report is right we stop.').note.includes('prove you right or wrong'));

 // 3. Someone changes the subject once in a call without hints. Rolling with it works, pitching doesn't.
 const say=q=>{$('fdQuestion').value=q;for(const f of listeners.submit)f({target:{id:'fdAsk'},preventDefault:noop});clean(html(),q)};
 const start=(n,key='media')=>{memory.amStudio={log:[]};accountStudio.clear();for(let i=0;i<n;i++){accountStudio.open('media','solo');go('end');go('finish')}accountStudio.open(key,'solo')};
 const lines=['Can you just show me something?','We’re growing. That’s probably all this is.','Honestly, everything is fine.','I have to go in five minutes. What do you need from me?'];
 const replies=[['vp','Sure. Which one record would you like to see?'],['vp','What went up first?'],['am','Good to hear. If orders doubled, what would you want to protect?'],['vp','If you had seen $300, what would you have done?']];
 for(let n=0;n<4;n++)for(const pitch of [false,true]){
  start(n);go('role:am');say('Can you give me an example?');assert(!words().includes(lines[n]));say('How did it get coded to Sales?');assert(words().includes(lines[n]),lines[n]);
  assert.equal(lines.filter(l=>words().includes(l)).length,1);
  const [who,good]=replies[n];go('role:'+who);say(pitch?(n===3?'What was the exact posting date in the ledger?':'Can I show you Ramp Budgets?'):good);
  go('end');go('finish');
  if(pitch)assert(words().includes('What happened')&&/Ask the (?:VP of Finance|Senior Accounting Manager)/.test(words()),'a missed interruption isn’t coached '+n);
  else assert(!words().includes('What happened'),'a good reply was marked as a slip '+n);
 }
 // With the coach on, nobody interrupts.
 memory.amStudio={log:[]};accountStudio.clear();accountStudio.open('media','guided');go('role:am');say('Can you give me an example?');say('How did it get coded to Sales?');say('How often does this happen?');assert(!lines.some(l=>words().includes(l)));

 // 4. The debrief. A strong call has no invented faults, and one slip is one moment.
 start(0);go('role:am');say('Can you give me an example?');say('How did it get coded to Sales?');go('role:vp');say('Sure. Which one record would you like to see?');say('What number did you see when you approved the shoot?');say('If you had seen $300, what would you have done?');
 go('end');$('fdPlan').value='x';for(const f of listeners.input)f({target:{id:'fdPlan',closest:()=>null,value:'Could Accounting and Marketing compare the April 11 charge with the April 19 report on Tuesday? If the next one is right, we stop.'}});go('finish');
 for(const t of ['This call held up','What you confirmed','Where it stops','One step further'])assert(words().includes(t),t);for(const t of ['Moments to retry','What happened','Not asked yet','Missed'])assert(!words().includes(t),t);
 start(1);go('role:am');say('Can you give me an example?');say('How often does this happen?');go('role:vp');say('Can I show you Ramp Budgets?');go('end');go('finish');
 assert(words().includes('One moment to retry'));assert.equal((html().match(/fdGap isReal/g)||[]).length,1);assert(words().includes('They said “'));assert(words().includes('Not asked yet'));
 // The retry starts from that exchange. What came before stays.
 const retry=html().match(/data-fd="(retry:\d+:cut)"/)[1];go(retry);assert(words().includes('Can you give me an example?')&&!words().includes('Can I show you Ramp Budgets?'));

 // 5. The month and the call agree, and the way back is named.
 memory.april={choices:F.plain.slice(),pending:false};view='company';accountStudio.open('people','guided',0,'mine');assert(words().includes('Back to your April'));assert.deepEqual(accountStudio.april().picks,F.plain);
 view='invoice';accountStudio.open('supply','guided');assert(words().includes('Back to invoice 882'));
 console.log('Checked '+data.meeting.length+' phrasings, leaving things alone, 4 interruptions, honest debriefs and calls that match the month.');
};
load(run,{data:questions});
