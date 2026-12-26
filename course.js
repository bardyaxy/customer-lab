const guidedCourse=(()=>{
 const cards=[
 {key:'media',short:'Campaign budget',brand:'Grove & Tide',art:'brand',title:'Where did the budget go?',blurb:'Finance saw $3,500 left for a campaign. A $900 photo shoot put the team over budget. How could both be true?',
 summary:['Pick up at the agency charge. Compare what Sales and Marketing saw.','Accounting found the charge under Sales. Watch the AM check when the team caught it.','Accounting fixed the report after the shoot was approved. Find out what the VP would have done differently.','The shoot took the campaign $600 over plan. Separate what happened from what you could have prevented.'],
 first:'Follow one ad charge',context:'Marketing planned $3,500 for ads and photography. On April 11 the agency charged $3,200 to a field rep’s card. The default department was Sales.',
 item:'Field Media',when:'April 11',amount:'$3,200',toggle:['As posted','Correct department'],stats:[['Sales','$3,500'],['Marketing','$300']],fields:['Department','Room before shoot'],details:['The charge reached NetSuite. Because Sales carried the cost, Marketing’s report still showed the whole budget.','With the ad charge assigned to Marketing, you can see the $300 that was available before the shoot. The company spent exactly the same amount.'],
 term:'What is a department code?',explain:'It tells Accounting which team owns a cost. The cardholder works in Sales, but Marketing owns this campaign. A valid department code can still put a charge in the wrong team’s report.',fa:'کد واحد مشخص می‌کند هزینه به حساب کدام تیم ثبت شود. ممکن است کارت متعلق به فروش باشد ولی هزینه برای بازاریابی باشد.',
 watch:'Ask about timing',quote:'Every charge reached NetSuite. The final report is accurate.',expert:'When did you move the charge from Sales to Marketing?',why:'A correct final report can hide an earlier mistake. The date tells you whether the VP made a decision before or after the correction.',answer:'April 30. Finance had already approved the photo shoot on April 19.',
 vp:'The report showed $3,500 left when I approved the $900 shoot.',task:'The report missed $3,200 in ads. Marketing really had $300 left. What would you ask before claiming the team could have saved money?',
 asks:['“Would it help if we turned on more alerts?”','“If you’d seen $300 left that day, what would you have done differently?”','“So a sync failure cost you $3,200, right?”'],
 reacts:['“Which alert would have changed what I saw?”','“I’d have asked Marketing which work could wait. We still needed photos for the launch.”','“The charge went through. We got the ads we paid for.”'],
 notes:['You picked a feature before learning which decision could have changed.','You tested what the VP would have done. The answer supports a better budget check. Savings still need evidence.','NetSuite accepted the charge. The department was wrong. The cost of the ads was real.'],best:1,
 recap:'Separate the overrun from the savings.',proof:'$3,200 in ads plus a $900 shoot equals $4,100. That’s $600 above plan. How much could have been avoided is still open.',next:'Could Accounting and Marketing bring the April 11 charge and the April 19 report on Tuesday? We’ll test the department rule on one campaign purchase and one real Sales purchase.'},
 {key:'receipts',short:'Missing receipts',brand:'Field events',art:'close',title:'Why is Finance still chasing receipts?',blurb:'The card charges are in the books. Accounting is still emailing field reps, and the next event budget is on hold.',
 summary:['Compare the recorded card charge with the missing proof.','The amount is correct. Watch the AM find where the receipt got stuck.','The receipt was already in the rep’s inbox. Find out what Finance had to postpone.','Accounting spent 20 hours chasing proof. Find out which costs could actually change.'],
 first:'Follow the receipt',context:'A rep bought samples on a company card. Accounting saw the charge on day one. On day four they were still emailing the rep.',
 item:'Field samples',when:'Day four',amount:'Receipt',toggle:['Accounting’s view','Employee’s view'],stats:[['Recorded','Missing'],['Recorded','In email']],fields:['Card charge','Proof of purchase'],details:['Accounting can see the amount and department. The team still needs the itemized receipt to review the purchase.','The rep already had the receipt. Nobody had shown the new team how to forward it.'],
 term:'Why does proof matter?',explain:'The card record shows the payment. An itemized receipt shows what was purchased. The reviewer may need both to confirm that the purchase followed company policy.',fa:'گردش کارت پرداخت را نشان می‌دهد. رسید مشخص می‌کند دقیقاً چه چیزی خریده شده است.',
 watch:'Find the missing step',quote:'The amount and department were right. We still had to chase the rep.',expert:'Where was the receipt while your team was waiting?',why:'A missing receipt and a receipt sitting in someone’s inbox need different fixes. Ask where the evidence stopped moving.',answer:'It was in the rep’s inbox. We never showed the new hires how to forward it. Last month we chased 240 receipts at about five minutes each.',
 vp:'We need to run more field events with the same Finance team.',task:'Accounting chased 240 receipts last month, about five minutes each. Find out what that work means to the VP.',
 asks:['“What did you hold off on while you waited for those receipts?”','“So you could cut payroll by 20 hours a month?”','“Should we block every card with a missing receipt?”'],
 reacts:['“We held off on the second field event until we could confirm the cost of the first.”','“Everyone’s still on salary. We need them working on budgets.”','“I can’t have the team stranded during an event.”'],
 notes:['You linked a missing receipt to an actual decision. Now you have a reason to fix the handoff.','That time could be used for other work. A payroll saving would require a real reduction in spend.','Start with the new hire process. A blanket restriction might interfere with the next event.'],best:0,
 recap:'Put the 20 hours in context.',proof:'240 receipts at five minutes each took 1,200 minutes, or 20 hours. The team can test how much of that time better training would free up.',next:'Could we meet Tuesday with Accounting and a field lead to walk a new rep through forwarding a receipt? Let’s check how many of the next ten charges still need chasing.'}
];
 const evidence=[...fieldCases.company(fieldCases.sample),fieldCases.twins[0]];
 const raw=key=>evidence.find(x=>x.key===key);
 cards.push(
 {key:'supply',short:'Partial delivery',art:'stock',title:'Where are the other cases?',blurb:'The supplier wants $8,000. The warehouse has only seen 600 cases. Should anyone pay the bill?',
 first:'Match the shipment to the bill',context:'Grove & Tide ordered 1,600 cases of tea at $5 each. The invoice lists all 1,600. Check what the warehouse could prove on each date.',
 item:'Invoice 882',when:'PO 104',amount:'$8,000',toggle:['April 10','April 18'],stats:[['600 cases','$5,000'],['1,600 cases','$0']],fields:['Received','Unverified value'],details:['The price matches. Receiving can verify only $3,000 of goods. Accounts Payable holds the whole invoice for review.','The second truck brought 1,000 more cases. The quantities now match. The bill still needs authorization.'],
 term:'What is a three way match?',explain:'Compare what you ordered, what arrived and what the supplier billed. If any two disagree, investigate before paying.',fa:'سفارش خرید، رسید انبار و فاکتور فروشنده را با هم مقایسه می‌کنیم.',
 watch:'Locate the missing goods',quote:'The invoice was right. It still took us eight days to match it.',expert:'Where were the other cases?',why:'Both situations look the same in a report. One needs a better handoff inside the company. The other needs a supplier conversation.',answer:'Still on the road. The buyer wanted 800 cases before the second truck arrived.',
 vp:'We filled only 600 cases on that first order.',task:'The invoice and the purchase order matched. Find the consequence of the delivery gap.',
 asks:['“Should we remove the invoice hold?”','“Did holding the bill save you $5,000?”','“What happened to the 200 cases you couldn’t ship?”'],
 reacts:['“That wouldn’t have brought the truck in any faster.”','“No. We paid for all 1,600 once the second truck arrived.”','“The buyer sourced them elsewhere. I need Sales to know what we can actually promise.”'],
 notes:['The payment check protected Finance. The constraint was on the road.','Unverified stock is exposure. Once delivered, the stock was still payable.','You connected the delivery gap to a specific customer promise. Check whether another order used the stock before claiming lost profit.'],best:2,recap:'Separate the held bill from the missed sale.',
 proof:'200 cases at $7 gross profit each represent up to $1,400 of opportunity. The $5,000 was the value of goods still in transit.'},
 {key:'people',short:'Approval coverage',art:'hire',title:'How did they pay on time?',blurb:'An approver took leave. The supplier was paid on time, yet Accounting says the process won’t scale.',
 first:'Look behind the deadline',context:'The reviewer for invoice 882 was away. A new rep also had a missing receipt for a $360 display purchase. Look at the same week through two reports.',
 item:'Exception log',when:'April',amount:'2 items',toggle:['Deadline view','Work log'],stats:[['Paid on time','April 30'],['90 minutes','45 minutes']],fields:['Supplier bill','Books closed'],altFields:['Finding a reviewer','Chasing proof'],details:['Both deadlines look healthy. This view says nothing about the effort it took to meet them.','The Controller stepped in on the bill while a rep located a receipt in email. Two unrelated handoffs used 135 staff minutes.'],
 term:'Who can approve a bill?',explain:'An authorized reviewer checks the purchase. A backup can handle an absence if the policy permits it. A reminder alone gives nobody permission.',fa:'اگر تأییدکننده در دسترس نیست، فرد جایگزین باید از قبل اختیار تأیید داشته باشد.',
 watch:'Uncover invisible effort',quote:'We hit both dates. It took a scramble.',expert:'What was each one waiting for?',why:'A missing approver is an authority problem. An employee sitting on a receipt is an evidence problem. Each needs a different owner.',answer:'The Controller took over the bill. The rep just needed to forward a receipt.',
 vp:'We want more events without adding another person in Finance.',task:'The team spent 135 extra minutes. Check what that time displaced before estimating the annual cost.',
 asks:['“What did that push back?”','“Can we call that a monthly payroll saving?”','“Should we let the requester approve the bill?”'],
 reacts:['“Nothing this time. We absorbed it. I’m worried about repeating that scramble every launch.”','“Those people are still on payroll. This is one launch.”','“That would remove the independent check we require.”'],
 notes:['You established the concern is repeatability. Check the next absence before assuming a permanent trend.','One sample can’t establish frequency. Separate staff time from cash paid.','Preserve independent review. Check for an authorized backup first.'],best:0,recap:'Measure the effort behind a clean close.'},
 {key:'period',short:'Month end close',art:'bill',title:'Which month gets the expense?',blurb:'The photos arrived in April. A $900 charge will post in May. Find out why the Controller adjusted April’s profit.',
 first:'Place the cost in the right month',context:'The agency delivered the photos on April 28. The card charge cleared, but a pending approval kept it out of NetSuite. Compare April’s results.',
 item:'Creative work',when:'April 28',amount:'$900',toggle:['Before review','After accrual'],stats:[['$0','$1,440'],['$900','$540']],fields:['Creative expense','April profit'],details:['The cost is missing from the books even though the work is complete. Profit looks $900 too high.','Accounting records the cost in April. In May, reversing the accrual offsets the final expense entry so the cost only counts once.'],
 term:'What is an accrual?',explain:'Accounting records a cost in the period that received the work, even when the normal entry arrives later. The Controller checks the amount and the timing.',fa:'هزینه را در دوره‌ای ثبت می‌کنیم که خدمت را دریافت کرده‌ایم، حتی اگر ثبت نهایی بعداً انجام شود.',
 watch:'Ask what was waiting',quote:'We had one charge in the card file that I couldn’t find in NetSuite.',expert:'What was that charge still waiting for?',why:'An entry still awaiting approval needs a different response from one the accounting system has rejected.',answer:'It was awaiting approval. We accrued it in April and scheduled a reversal for May.',
 vp:'We signed off on April 30. I don’t want the same expense twice.',task:'The team made a temporary entry. Look for the control that protects next month.',
 asks:['“Did that cost you $900 in lost cash?”','“Who makes sure it only counts once in May?”','“How many days did this delay the close?”'],
 reacts:['“It was a real cost. The adjustment didn’t pay anyone.”','“The Controller signs off. Accounting needs to show me both entries.”','“None. We hit our date.”'],
 notes:['Recording an expense and paying it are separate events.','You found the owner and the evidence that will prove the cost was recorded once.','Check whether there was a delay before asking how long it lasted.'],best:1,recap:'Protect both months from a duplicate expense.'},
 {key:'growth',short:'Retail expansion',art:'sale',title:'Would another hire pay off?',blurb:'Retailers requested 1,650 cases. Grove & Tide delivered 1,100 and finished April with stock still on hand.',
 first:'Find the bottleneck',context:'Two retailers ordered in April. Compare the stock on hand at each order with the volume the customer wanted. Each case sells for $12 and costs $5.',
 item:'Retail orders',when:'April',amount:'$7 per case',toggle:['First buyer','Second buyer'],stats:[['800 cases','600 of 600'],['850 cases','500 of 1,000']],fields:['Requested','Shipped from stock'],details:['The first buyer wanted 200 more than were in the warehouse. A second rep couldn’t have delivered missing stock.','The second truck had arrived. This time the rep could only handle 500 more cases. The remaining 500 cases stayed in stock.'],
 term:'What is gross profit?',explain:'Start with the sales price and subtract the cost of the goods sold. That leaves $7 per case to cover payroll and other expenses before the business earns a profit.',fa:'سود ناخالص برابر است با مبلغ فروش منهای بهای تمام شده کالای فروخته شده.',
 watch:'Test the limit on sales',quote:'We had 500 cases left on the shelf at the end of April.',expert:'What stopped you from shipping more on that second order?',why:'An ending balance hides timing. Check inventory and staffing at the moment of each order.',answer:'Our one rep had capacity for only 500 more cases. The second buyer had asked for 850.',
 vp:'The next rep would cost $2,400. I need to know if that’s worth it.',task:'There were 550 unfilled cases across two orders. Check how many a hire could realistically recover.',
 asks:['“Would a new expense policy fix this?”','“So another rep recovers all 550 cases?”','“How much of that second order could another rep have served?”'],
 reacts:['“Our issue was getting orders out.”','“We didn’t have the first 200 in the warehouse when that buyer needed them.”','“Up to 350 more cases on the second order. We’d need the buyer to commit.”'],
 notes:['No evidence points to a spend control problem.','Only one order was constrained by staffing. Separate the causes before multiplying.','You isolated the demand a hire could address. Now check whether the very small margin justifies the risk.'],best:2,recap:'A real constraint can still be a bad investment.',
 proof:'At $7 gross profit each, 343 more cases cover $2,400 in payroll. Even all 350 would leave just $50 before any other new costs. Confirm demand first.'});
 for(const c of cards){
   const f=raw(c.key);
   c.summary??=[c.context,c.quote,c.task,c.recap];c.next??=f.close;c.proof??=f.math;
   c.brand??='Grove & Tide';
 }
 const steps=['Follow the record','Watch the AM','Take the call','See how it went'];
 const icons=['search','play','chat','book'];
 const b=(key,label,cls='',more='')=>'<button type="button" class="'+cls+'" data-guide="'+key+'" '+more+'>'+label+'</button>';
 // Repair saved cases one field at a time, so one bad value never costs the learner the rest.
 (function tidy(){
  const d=memory.course;if(!d)return;
  const find=k=>cards.find(x=>x.key===k),whole=(v,lo,hi,or)=>Number.isInteger(v)&&v>=lo&&v<=hi?v:or,text=(v,n)=>typeof v==='string'?v.slice(0,n):'';
  const own=f=>f&&typeof f==='object'&&typeof f.q==='string'&&typeof f.a==='string'?{q:f.q.slice(0,480),a:f.a,good:!!f.good,tip:text(f.tip,900)}:null;
  const runs={};
  for(const [k,r] of Object.entries(d.runs&&typeof d.runs==='object'?d.runs:{})){
   const c=find(k);if(!c||!r||typeof r!=='object')continue;
   runs[k]={...r,step:whole(r.step,0,3,0),flip:whole(r.flip,0,c.stats.length-1,0),started:!!r.started,reveal:!!r.reveal,pick:whole(r.pick,-1,c.asks.length-1,-1),seen:Array.isArray(r.seen)?r.seen:[],note:text(r.note,850),draft:text(r.draft,480),free:own(r.free)}
  }
  const recent=(Array.isArray(d.recent)?d.recent:[]).filter(x=>x&&typeof x==='object'&&find(x.key)).map(x=>({key:x.key,pick:whole(x.pick,-1,find(x.key).asks.length-1,-1),free:own(x.free)})).filter(x=>x.free||x.pick>=0).slice(0,12);
  memory.course={...d,key:find(d.key)?d.key:'media',runs,finished:(Array.isArray(d.finished)?d.finished:[]).filter(find),recent}
 })();
 const data=()=>memory.course??={key:'media',runs:{},finished:[],recent:[]};
 const card=()=>cards.find(x=>x.key===data().key)||cards[0];
 const state=()=>data().runs[card().key]??={step:0,flip:0,started:false,reveal:false,pick:-1,seen:[],note:''};
 const context=()=>{const c=raw(card().key);return {id:c.id||'visibility',key:c.key,c,source:'sample',flip:state().flip,step:state().step}};
 const done=k=>data().finished.includes(k);
 const nextCase=()=>cards.find(x=>!done(x.key)&&x.key!==card().key);
 const speaker=(r,txt)=>'<div class="clTalk">'+(r==='you'?'<span class="clYou">'+icon('chat',20)+'</span>':avatar(r,40))+'<div><b>'+(r==='you'?'Account manager':roleName(r))+'</b><p>“'+txt+'”</p></div></div>';
 const tip=(label,txt)=>'<div class="clTip"><b>'+label+'</b><p>'+txt+'</p></div>';
 const act=(k,t,cl='clAction')=>b(k,t,cl);
 const sub=(k,t)=>b(k,t,'clLink');
 const record=(c,r)=>'<section class="clRecord"><div class="clReceipt"><div><small>'+c.when+'</small><b>'+c.item+'</b></div><strong>'+c.amount+'</strong></div>'+c.stats[r.flip].map((x,i)=>'<div class="clAmount"><span>'+((r.flip&&c.altFields)||c.fields)[i]+'</span><strong>'+x+'</strong></div>').join('')+'</section>';
 function trace(c,r){
  return '<h1>'+c.first+'</h1><p class="clIntro">'+c.context+'</p><div class="clSwitch">'+c.toggle.map((t,i)=>b('flip:'+i,t,i===r.flip?'isOn':'','aria-pressed="'+(i===r.flip)+'"')).join('')+'</div><div class="clResult" aria-live="polite">'+record(c,r)+'<p>'+c.details[r.flip]+'</p></div><details class="clTerm"><summary>'+icon('light',19)+c.term+'</summary><p>'+c.explain+'</p><p lang="fa" dir="rtl">'+c.fa+'</p></details>';
 }
 function watch(c,r){
  return '<h1>'+c.watch+'</h1><p class="clIntro">Listen for the detail the account manager needs to check with Accounting.</p>'+speaker('am',c.quote)+speaker('you',c.expert)+tip('Why ask this?',c.why)+(r.reveal?speaker('am',c.answer):'');
 }
 const answered=r=>r.pick>=0||!!r.free;
 const replyText=(c,r)=>r.free?.a||c.reacts[r.pick]?.slice(1,-1);
 function take(c,r){
  const active=answered(r),idx=r.pick;
  const custom='<label class="clNLabel" for="clCustom">Ask the VP of Finance</label><textarea id="clCustom" rows="3" maxlength="480" placeholder="What would you like to understand?">'+safe(r.draft||'')+'</textarea><div class="clSmall">'+act('send','Ask the VP')+sub('retry','Show suggested questions')+'</div><small class="clSave">Scripted practice. Your question stays in this browser.</small>';
  const questions='<div class="clOptions">'+c.asks.map((a,i)=>b('pick:'+i,a)).join('')+'</div><div class="clSmall">'+sub('own','Ask in your own words')+'</div>';
  const good=r.free?r.free.good:idx===c.best;
  const response=active?'<div class="clChosen">You asked '+(r.free?'“'+safe(r.free.q)+'”':c.asks[idx])+'</div><div role="status">'+speaker('vp',safe(replyText(c,r)))+tip(good?'What you uncovered':'Where to dig deeper',r.free?safe(r.free.tip):c.notes[idx])+'</div><div class="clSmall">'+sub('retry','Try another question')+sub('extend','Practice a longer call')+'</div>':'';
  return '<h1>Bring Finance into the conversation</h1>'+speaker('vp',c.vp)+'<p class="clIntro">'+c.task+'</p>'+(active?response:r.writing?custom:questions)
 }
 function recordTurn(c,r){
   data().recent=[{key:c.key,pick:r.pick,free:r.free||null},...data().recent].slice(0,12);
   persist();course();main.querySelector('.clChosen')?.scrollIntoView({block:'nearest'})
 }
 function submitQuestion(c,r){
   const q=($('clCustom').value||'').trim().slice(0,480);
   if(q.length<3){$('clCustom').focus();return toast('Enter a question for the VP')}
   const f=raw(c.key),D=discoveryRoom,turns=[];
   for(const k of D.order.slice(0,6)){const [role,prompt]=D.line(f,k);turns.push(D.answer(f,turns,prompt,role,k))}
   // Selecting a line and typing it should produce the same reaction and explanation.
   const words=x=>x.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
   const choice=c.asks.findIndex(x=>words(x)===words(q));
   if(choice!==-1){
     r.free={q,a:c.reacts[choice].slice(1,-1),good:choice===c.best,tip:c.notes[choice]};
   }else{
     const t=D.answer(f,turns,q,'vp');
     const target=c.key==='period'?'owner':'impact';
     const good=!t.flag&&t.gained===target;
     const note=t.flag==='unclear'?'Try naming the record or decision you want to understand.':t.note;
     r.free={q,a:t.a,good,tip:good?(note||c.notes[c.best]):(note||'You took the conversation in a different direction.')+' Try asking '+c.asks[c.best]};
   }
   r.writing=false;r.pick=-1;r.draft='';recordTurn(c,r)
 }
 function checkNote(){
   const r=state(),f=raw(card().key);
   if(!r.note.trim()){$('clNotes').focus();return toast('Add a next step first')}
   const t=discoveryRoom.closing(f,r.note);
   $('clCheck').innerHTML=tip(t.ok?'What works':'What to check',safe(t.note));
   $('clCheck').scrollIntoView({block:'nearest'})
 }
 function review(c,r){
  const f=raw(c.key);
  return '<h1>'+c.recap+'</h1><p class="clIntro">'+c.proof+'</p>'+tip(answered(r)?'Your question':'One thing to verify',r.free?safe(r.free.tip):r.pick>=0?c.notes[r.pick]:f.boundaries)+'<div class="clSmall">'+sub('tool:money',icon('chart',17)+'Try the numbers')+sub('tool:map',icon('people',17)+'See who’s affected')+'</div><section class="clPlan"><h2>What to test next</h2><p>'+f.move+'</p><details class="clTerm"><summary>See an example close</summary><p>“'+c.next+'”</p></details></section><label for="clNotes" class="clNLabel">What would you say to the customer?</label><textarea id="clNotes" placeholder="Propose a check, a person and a day…" maxlength="850" rows="3">'+safe(r.note||'')+'</textarea><div class="clCheckRow">'+sub('check','Check my next step')+'<small class="clSave">'+(localOK?'Notes stay in this browser.':'Notes stay in this session.')+'</small></div><div id="clCheck" aria-live="polite"></div>';
 }
 const status=c=>done(c.key)?'Complete':data().runs[c.key]?.started?'Step '+(data().runs[c.key].step+1)+' of 4':'';
 const casesList=(practice=false)=>'<div class="clList">'+cards.map(c=>b((practice?'try:':'choose:')+c.key,'<span class="clArt">'+groveArt(c.art)+'</span><span><b>'+c.short+'</b><small>'+(practice?c.vp:c.title)+'</small></span><span class="clSub">'+status(c)+'</span>',!practice&&card()===c?'isHere':'')).join('')+'</div>';
 function selection(){show('Choose a case',casesList())}
 const route=(r,where='')=>'<div class="clSteps '+where+'">'+steps.map((s,i)=>b('step:'+i,'<span>'+icon(r.seen.includes(i)?'check':icons[i],19)+'</span>'+s,i===r.step?'here':r.seen.includes(i)?'visited':'',i===r.step?'aria-current="step"':'')).join('')+'</div>';
 function course(){
   const c=card(),r=state(),i=r.step;
   let forward=[['step:1','Watch the AM'],r.reveal?['step:2','Take the call']:['reveal','Show Accounting’s reply'],!answered(r)?null:['step:3','Review the evidence'],!answered(r)?['step:2','Try the conversation']:['finish',done(c.key)?'Back to the cases':'Finish case']][i];
   main.innerHTML='<div class="clCourse"><div class="clHeading">'+sub('outline',icon('panel',18)+c.short+' · '+(i+1)+' of 4')+sub('exit','Save & exit')+'</div><div class="clProgress">'+steps.map((s,j)=>'<span class="'+(i===j?'active':r.seen.includes(j)?'seen':'')+'"></span>').join('')+'</div><article class="clSheet"><div class="clEyebrow">'+steps[i]+'</div>'+[trace,watch,take,review][i](c,r)+'<div class="clFoot">'+(i?sub('step:'+(i-1),'Back'):sub('tool:map',icon('people',18)+'Who’s affected?'))+(forward?act(...forward):sub('step:3','Skip to review'))+'</div></article></div>';
 }
 function showStep(n){
   const r=state();r.started=true;r.step=n;r.seen=uniq([...r.seen,n]);persist();
   view='course';render();
 }
 function select(key){data().key=key;persist()}
 function replay(){const r=state();r.pick=-1;r.free=null;r.writing=false;showStep(2)}
 function finish(){
   const c=card(),r=state();if(!answered(r))return showStep(2);
   data().finished=uniq([...data().finished,c.key]);persist();
   learningPath.go('cases')
 }
 function handle(k,val){
   const c=card(),r=state();
   switch(k){
   case 'choose':select(val);return showStep(state().step);
   case 'start':return showStep(r.step);
   case 'finish':return finish();
   case 'next':select(nextCase()?.key||c.key);return showStep(state().step);
   case 'step':return showStep(+val);
   case 'switch':return selection();
   case 'tool':return learningPath.tool(val);
   case 'exit':persist();learningPath.go('cases');return toast(localOK?'Case saved in this browser':'Case saved for this session');
   case 'outline':return show('Case outline',route(r,'vertical')+'<div class="clSmall">'+sub('switch','Switch case')+sub('watch','Watch the full call')+'</div>');
   case 'flip':r.flip=+val;persist();course();return main.querySelector('[data-guide="flip:'+val+'"]')?.focus({preventScroll:true});
   case 'reveal':r.reveal=true;persist();course();return main.querySelector('.clFoot')?.scrollIntoView({block:'nearest'});
   case 'pick':r.pick=+val;r.free=null;return recordTurn(c,r);
   case 'send':return submitQuestion(c,r);
   case 'check':return checkNote();
   case 'own':r.writing=true;persist();course();return $('clCustom').focus();
   case 'retry':return replay();
   case 'try':select(val);return replay();
   case 'recap':{let rec=data().recent[+val];if(rec){select(rec.key);state().pick=rec.pick;state().free=rec.free||null;showStep(3)}return}
   case 'extend':return accountStudio.open(c.key,'investigate',6);
   case 'watch':return accountStudio.open(c.key,'observe');
   case 'full':return accountStudio.open(c.key,'investigate');
   }
 }
 document.addEventListener('input',e=>{if(e.target.id==='clNotes'){state().note=e.target.value;$('clCheck').innerHTML='';persist()}if(e.target.id==='clCustom'){state().draft=e.target.value;persist()}});
 document.addEventListener('click',e=>{const el=e.target.closest('[data-guide]');if(!el)return;if(dlg.open)dlg.close();handle(...el.dataset.guide.split(':'))});
 return {start:(key,n)=>{select(key);showStep(n??state().step)},card,state,cards,steps,done,route,act,sub,status,data,casesList,course,context,nextCase,b}
})();
