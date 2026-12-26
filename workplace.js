// An independent training ledger. No payments, bookings or customer records leave the browser.
const workplace=(()=>{
 const desks=[
  ['Employee','rep','Fund a campaign','budget','A spending limit is permission. A booking is a reservation. Watch for the moment someone actually charges the card.','What does the traveler have to do after the trip?'],
  ['Ramp review','am','Review the card feed','coding','The receipt proves what was purchased. Coding determines where the cost lands. A technically valid default can distort a budget.','When a field rep buys something for another team, how do you know whose budget to charge?'],
  ['Accounts payable','ap','Match the supplier bill','stock','A purchase order shows intent. A receiving record shows the goods arrived. An invoice is the supplier’s claim. Compare all three before releasing the bill.','When these quantities disagree, whose confirmation do you need before you can pay?'],
  ['NetSuite','am','Reconcile the card','sync','Reconciliation checks whether the records agree. It takes a separate review to catch the wrong department. A balanced entry can still mislead a manager.','Which checks do you still do by hand after a sync succeeds?'],
  ['Controller','ctrl','Close the period','accrual','Recognize costs in the period that received the benefit. A late bill can leave profit overstated even when the entire card feed matches.','What’s holding up your signoff?'],
  ['VP of Finance','vp','Allocate the next dollar','budget','A budget decision depends on a trustworthy report. Separate the impact of a coding error from the impact of a purchase you actually approved.','What would you have approved differently if you had seen the actual balance earlier?']
 ];
 const dollars=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US');
 const fresh=()=>({stage:0,limit:2600,personal:false,ordered:false,receipt:false,dept:'Sales',held:false,truck:false,quantity:0,matched:false,paid:false,cleared:false,check:false,fixed:false,accrual:false,bank:false,closed:false,creative:900,planned:false,late:false});
 // Only validated action tokens are serialized. Undo and returning to any handoff replay those actions.
 const transitions=[
   {'cap':s=>s.limit=2600,'flex':s=>s.limit=3200,'own':s=>s.personal=true,'company':s=>s.personal=false,'book':s=>s.ordered=true,'attach':s=>s.receipt=true,'submit':s=>s.stage++},
   {'sales':s=>s.dept='Sales','marketing':s=>s.dept='Marketing','ask':s=>{s.receipt=true;s.late=true},'post':s=>{s.held=!s.receipt;s.stage++}},
   {'locate':s=>s.truck=true,'receive':s=>s.quantity=400,'match':s=>s.matched=true,'settle':s=>{s.paid=true;s.stage++},'terms':s=>s.stage++},
   {'clear':s=>{s.cleared=true;s.receipt=true;s.late=true},'fix':s=>s.fixed=true,'reconcile':s=>s.check=true,'review':s=>s.stage++},
   {'correct':s=>s.fixed=true,'accrue':s=>s.accrual=true,'cash':s=>s.bank=true,'close':s=>{s.closed=true;s.stage++}},
   {'shoot':s=>s.creative=900,'edit':s=>s.creative=300,'delay':s=>s.creative=0,'plan':s=>s.planned=true,'change':s=>s.planned=false}
 ];
 const replay=events=>events.reduce((s,k)=>{if(Object.hasOwn(transitions[s.stage],k))transitions[s.stage][k](s);return s},fresh());
 let events=Array.isArray(memory.workplace?.events)?memory.workplace.events.filter(v=>typeof v==='string'&&/^[a-z]+$/.test(v)).slice(0,5000):[];
 let cursor=replay(events).stage,resetting=false,warning='',rewind=false;
 const action=(k,txt,c='',a='')=>`<button type="button" data-wp="${k}" class="${c}" ${a}>${txt}</button>`;
 const go=(k,txt)=>action(k,txt,'wpGo');
 const link=(k,txt)=>action(k,txt,'wpLink');
 const tag=(txt,w=false)=>`<span class="wpTag${w?' wpWarn':''}">${txt}</span>`;
 const rows=items=>`<div class="wpRows">${items.map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join('')}</div>`;
 const field=(txt,opts)=>`<div class="wpField"><b>${txt}</b><div class="wpRadio">${opts.map(([k,label,on])=>action(k,label,'','aria-pressed="'+on+'"')).join('')}</div></div>`;
 const block=(title,txt,style='')=>`<section class="wpBox ${style}"><h3>${title}</h3>${txt}</section>`;
 const note=(txt,alert=false)=>`<div class="wpNote${alert?' wpRisk':''}">${icon(alert?'light':'check',18)}<p>${txt}</p></div>`;
 const jr=items=>`<table class="wpGl"><thead><tr><th>Debit</th><th>Credit</th><th>Amount</th></tr></thead><tbody>${items.map(([l,r,n])=>`<tr><td>${l}</td><td>${r}</td><td>${dollars(n)}</td></tr>`).join('')}</tbody></table>`;
 const book=s=>!s.held||s.cleared;
 const coding=s=>s.fixed?'Marketing':s.dept;
 const card=s=>s.limit+(s.personal?0:180);
 const booked=s=>(book(s)?s.limit:0)+(s.personal?0:180);
 const out=s=>s.paid?5000:0;
 const ready=(s,k)=>{
   if(s.stage===2&&k==='match'&&!s.quantity)return 'Only 600 cases are recorded. The other $2,000 is unverified. Ask Receiving for the second delivery record before matching the bill.';
   if(s.stage===2&&k==='receive'&&!s.truck)return 'The warehouse has not confirmed the rest. Ask for the receiving slip first.';
   if(s.stage===3&&k==='reconcile'&&!book(s))return 'The difference equals the held ad spend. Check the evidence request before adding a manual entry. Otherwise the charge could appear twice after sync.';
   if(s.stage===4&&k==='close'){
    if(coding(s)==='Sales')return 'The company total balances but Marketing is understated. Move the advertising cost before Finance uses the report.';
    if(!s.accrual)return 'The April service was delivered. Leaving it out overstates this period’s result by $450.';
    if(!s.bank)return 'Compare the bank activity with the supplier payment status before signoff.';
   }
   return ''
 };
 function employee(s){
  if(!s.ordered)return `<p>A field rep is running retail ads for Marketing. The agency expects $2,600 and may attempt a second $600 placement. The entire media and creative plan is $3,500.</p>
   <div class="wpPair">${block(icon('card',20)+' Campaign funds',rows([['Merchant','Field Media'],['Owner','Marketing'],['Planned media','$2,600']])+field('Request a limit',[['cap','$2,600',s.limit===2600],['flex','$3,200',s.limit===3200]])+`<p>${s.limit===3200?'The extra placement could clear.':'A second placement needs a new decision.'}</p>`)}
   ${block(icon('plane',20)+' Store visit',rows([['West Hotel','One night'],['Nightly cap','$200'],['Room rate','$180']])+field('Payment at checkout',[['company','Company',!s.personal],['own','Personal',s.personal]])+`<p>${s.personal?'The rep will need a reimbursement.':'The hotel will charge the company directly.'}</p>`)}</div>
   <p class="wpMeta">The manager approves the request in this example. The next screen moves ahead to the completed trip and ad campaign.</p>${go('book','Request funds and book the trip')}`;
  return `<p>Your limit was approved and the trip is complete. The ads ran. Attach your evidence before handing the records to Accounting.</p>
   <div class="wpPair">${block('Field Media · Receipt',rows([['Core placement','$2,600'],['Extra placement',s.limit>2600?'$600':'Declined'],['Charged',dollars(s.limit)],['Purpose','Tea launch']])+(s.receipt?tag('Proof attached'):action('attach',icon('receipt',18)+'Attach itemized proof','outline')),'wpPaper')}
    ${block('West Hotel · Folio',rows([['One night','$180'],['Paid by',s.personal?'Employee':'Company'],['Evidence','Folio attached'],['Rep is owed',s.personal?'$180':'$0']])+tag(s.personal?'Claim filed':'No claim needed'))}</div>
   ${note(s.receipt?'Accounting can review both purchases.':'If you send this through now, Accounting will have to chase the advertising receipt.',!s.receipt)}${go('submit',s.receipt?'Send to Accounting':'Send with missing proof')}`
 }
 function reviewer(s){
  return `<p>Review the purchases. Here the department defaults to the rep’s team. The business purpose on the ad request says Marketing.</p>
   ${block('Field Media · '+dollars(s.limit),rows([['Expense account','Advertising'],['Buyer','Field Sales'],['Evidence',s.receipt?tag('Verified'):tag('Missing',true)]])+(!s.receipt?action('ask','Request and collect proof','outline'):'')+field('Department to report',[['sales','Sales',s.dept==='Sales'],['marketing','Marketing',s.dept==='Marketing']]))}
   ${block('West Hotel · $180',rows([['Account','Field travel'],['Repayment',s.personal?'Manual Pay · Bill due':'Company card · No claim']]))}
   ${note(!s.receipt?'The company holds undocumented charges. Only the hotel will be posted.':s.late?'The rep found the receipt after a reminder. You can now release the ad charge.':'Both records can post. Check which team will see the advertising expense.',!s.receipt)}
   ${go('post',s.receipt?'Approve and sync purchases':'Post hotel and hold ads')}`
 }
 function payable(s){
  const units=600+s.quantity;
  return `<p>The supplier billed the entire order of finished tea. The company requires a full quantity match before approving the bill. Each case costs $5.</p>
   ${block('Grove Packing · Invoice 882',`<table class="wpGl"><thead><tr><th>Document</th><th>Cases</th><th>Value</th></tr></thead><tbody>
    <tr><td>PO 104</td><td>1,000</td><td>$5,000</td></tr><tr><td>Received</td><td>${units.toLocaleString('en-US')}</td><td>${dollars(units*5)}</td></tr><tr><td>Billed</td><td>1,000</td><td>$5,000</td></tr></tbody></table>`+
    rows([['Unverified value',tag(dollars((1000-units)*5),units!==1000)]]))}
    ${!s.truck?action('locate',icon('chat',18)+'Ask Receiving about the gap','outline'):block('Receiving lead · Slip 2','<p>“The second truck brought 400 cases. We signed the slip but never entered it.”</p>'+(s.quantity?tag('400 recorded'):action('receive','Record the verified 400 cases','outline')))}
    ${!s.matched?go('match','Match and approve the bill'):note('Receiving added $2,000 of stock. Posting the matched bill transfers the full $5,000 from goods received to accounts payable. Payment is a separate event.')+`<div class="wpActions">${go('terms','Pay next month on terms')}${action('settle','Settle $5,000 today','outline')}</div>`}`
 }
 function reconcile(s){
  const wrong=coding(s)==='Sales',diff=card(s)-booked(s);
  return `<p>Compare the card statement with the posted balance. A personal expense claim belongs in the employee balance, outside the company card total.</p>
   ${block('Statement reconciliation',rows([['Cleared card activity',dollars(card(s))],['Posted to the card account',dollars(booked(s))],['Unexplained difference',tag(dollars(diff),!!diff)]])+(diff?action('clear','Collect proof and sync the held ads','outline'):''))}
   ${block('Journal · This case only',jr([
    ...(book(s)?[['Ads · '+s.dept,'Card payable',s.limit]]:[]),['Field travel',s.personal?'Employee payable':'Card payable',180],
    ['Inventory','Received, unbilled',5000],['Received, unbilled','Accounts payable',5000],...(s.paid?[['Accounts payable','Bank cash',5000]]:[]),
    ...(s.fixed?[['Ads · Marketing','Ads · Sales',s.limit]]:[])
   ])+(book(s)&&wrong?link('fix','Move the ads from Sales to Marketing'):'')+'<details><summary>How to read this journal</summary><p>Each row is one entry with the same amount on both sides. Debits increase assets or expenses. Credits increase liabilities or reduce assets. The two delivery entries are combined here.</p></details>')}
   ${s.check?note(wrong?'Card balances match. The ads still sit in Sales. You can move them here or leave that work for the Controller.':'The card amount and advertising department both agree with the supporting records.',wrong)+go('review','Send to the Controller'):go('reconcile','Confirm the card balance')}`
 }
 function controller(s){
  const wrong=coding(s)==='Sales';
  return `<p>The studio finished $450 of packaging design in April. Its invoice will arrive in May. The service is outside the media budget. Review the cutoff before signing.</p>
   ${block('Department review',rows([['Marketing ads',dollars(wrong?0:s.limit)],['Sales ads',dollars(wrong?s.limit:0)]])+(wrong?action('correct','Move ads to Marketing','outline'):tag('Department verified')))}
   ${block('Period cutoff',rows([['Recorded April expenses',dollars(s.limit+180+(s.accrual?450:0))]])+(s.accrual?jr([['Design expense','Accrued liability',450]])+'<p>Reverse $450 in May before posting the actual invoice. That keeps the service expense in April.</p>':action('accrue','Accrue $450 and schedule reversal','outline')))}
   ${block('Bank review',rows([['Opening cash','$10,000'],['Supplier withdrawal',dollars(out(s))],['Ending cash',dollars(10000-out(s))]])+(s.bank?tag('Checked'):action('cash',s.paid?'Match the $5,000 withdrawal':'Confirm the supplier is unpaid','outline')))}
   ${go('close','Sign off on April')}`
 }
 function debrief(s){
  const probe=s.held?'“Who chases a missing receipt?”':s.dept==='Sales'?'“What did people decide before you moved that charge?”':'“What caught it this time?”';
  return block('Debrief as the account manager',
   '<p><b>Start with Accounting.</b> '+probe+'</p>'+
   '<p><b>Bring in the VP.</b> “The campaign has '+dollars(3500-s.limit)+' left before creative. How does that change what you can commit to next?”</p>'+
   '<p><b>Check your claim.</b> '+(s.personal?'The employee advanced $180. Switching payment methods could remove that burden, but the trip still cost $180.':'The second delivery slip explained $2,000 of missing evidence. Finding paperwork doesn’t save $2,000.')+'</p>'+
   '<p><b>Agree on a next step.</b> '+(s.held||s.dept==='Sales'?'Offer to trace a recent purchase with Accounting this week. Ask Finance to confirm whether the corrected report would change an approval.':'Ask the receiving lead to review a delayed slip with AP this week. Check whether the delay actually affected supplier payment before recommending a change.')+'</p>');
 }
 function vp(s){
  const plan=3500,net=plan-s.limit-s.creative,old=plan-(s.dept==='Sales'?0:s.limit),due=(s.paid?0:5000)+card(s)+(s.personal?180:0)+450;
  return `<p>Plan the next creative purchase against the full $3,500 campaign budget. The first coding choice assigned the ads to ${s.dept}. Any corrections are now reflected in the final report.</p>
   ${block('Marketing · Available for creative',rows([['Before department review',dollars(old)],['After review',dollars(plan-s.limit)]])+`<div class="wpBar" role="img" aria-label="${dollars(s.limit)} media plus ${dollars(s.creative)} planned creative"><span style="width:${s.limit/41}%"></span><b style="width:${s.creative/41}%"></b><i></i></div><div class="wpKey"><span>Media ${dollars(s.limit)}</span><span>Creative ${dollars(s.creative)}</span><span>Limit $3,500</span></div>`+(!s.planned?field('Draft a plan',[['shoot','Shoot $900',s.creative===900],['edit','Edit $300',s.creative===300],['delay','Defer',s.creative===0]]):'')+rows([['After planned spend',tag(net<0?dollars(-net)+' over':dollars(net)+' left',net<0)]]))}
   ${block('Cash forecast · No new inflows',rows([['Bank cash',dollars(10000-out(s))],['Supplier balance',s.paid?'$0':'$5,000'],['Company card',dollars(card(s))],['Employee payable',s.personal?'$180':'$0'],['Accrued design service','$450'],['Cash after obligations and plan',dollars(10000-out(s)-due-s.creative)]])+'<p>Assume all open balances and the proposed purchase settle next month. The purchase is still a forecast.</p>')}
   ${s.planned?note((net<0?'This proposal needs more budget. The bank balance alone can’t authorize it. ':s.creative?'Your proposal fits the remaining budget. ':'Deferring the work preserves flexibility. ')+(s.dept==='Sales'?'Fixing the department changed apparent room by '+dollars(s.limit)+' without saving cash. ':'Marketing was correct at initial posting. ')+(s.limit>2600?'The flexible limit allowed $600 more actual spend.':'The dedicated limit blocked the extra $600 attempt.'),net<0)+debrief(s)+`<div class="wpActions">${action('change','Revise forecast','outline')}${btn('nav:investigate','Investigate as an AM','dark')}</div>`:go('plan','Review this forecast')}`
 }


 const make=[employee,reviewer,payable,reconcile,controller,vp];
 const arrivals=[
  s=>s.ordered?'Permission became spend. The hotel and media costs have occurred. No bank settlement has been recorded.':'Marketing has $3,500 for ads and creative. Travel and supplier stock have their own budgets.',
  s=>(s.receipt?'The itemized proof is in hand.':'The rep hasn’t provided ad receipts yet.')+(s.personal?' The company owes the rep $180.':' The rep owes nothing personally.'),
  s=>(s.held?'The ads are still missing from the ledger.':'The synced advertising charge went to '+s.dept+'.')+' Payables now has a separate supplier bill to review.',
  s=>(s.paid?'The vendor is paid. Cash fell by $5,000.':'The vendor is owed $5,000. Cash is unchanged.')+' The tea is still inventory. No cases have been sold.',
  s=>s.fixed?'The ad cost now appears in Marketing. Company expense stayed the same.':coding(s)==='Sales'?'The card balance matches, yet Marketing sees $0 of advertising.':'Both the card balance and department agree with the source records.',
  s=>'April expenses in this case total '+dollars(s.limit+180+450)+'. There is also $5,000 in tea inventory. The next decision concerns creative spend only.'
 ];
 function recap(s,i){
   return [
    ()=>[['Limit granted',dollars(s.limit)],['Hotel paid by',s.personal?'Rep':'Company'],['Ad proof',s.receipt?'Attached':'Missing']],
    ()=>[['Advertising',s.held?'Held':dollars(s.limit)],['Department selected',s.dept],['Proof',s.late?'Collected on request':s.receipt?'On file':'Pending']],
    ()=>[['Cases received','1,000'],['Supplier balance',s.paid?'$0':'$5,000'],['Bank cash',dollars(10000-out(s))]],
    ()=>[['Posted card balance',dollars(booked(s))],['Difference','$0'],['Advertising department',coding(s)]],
    ()=>[['Recorded expenses',dollars(s.limit+180+450)],['Accrued cost','$450'],['Bank cash',dollars(10000-out(s))]],
    ()=>[]
   ][i]()
 }
 function boundary(n){
   if(!n)return 0;let state=fresh();
   for(let i=0;i<events.length;i++){const ev=events[i];if(Object.hasOwn(transitions[state.stage],ev))transitions[state.stage][ev](state);if(state.stage===n)return i+1}
   return events.length
 }
 function ledger(s){
   return rows([
    ['Media budget used',s.ordered?dollars(s.limit):'$0'],
    ['Personal claim',s.ordered&&s.personal?'$180':'$0'],
    ['Posted card balance',s.stage>=2?dollars(booked(s)):'$0'],
    ['Bank cash',dollars(10000-out(s))],
    ['Verified cases',s.stage<2?'Pending':(600+s.quantity).toLocaleString('en-US')]
   ])
 }
 function draw(){
   const live=replay(events);cursor=Math.min(cursor,live.stage);
   const archive=cursor<live.stage,s=archive?replay(events.slice(0,boundary(cursor+1))):live;
   const [name,r,title,tour,lesson,question]=desks[cursor];
   const stop=resetting||rewind;
   const readOnly=archive&&block('At handoff',rows(recap(s,cursor)))+note(arrivals[cursor+1](s))+`<div class="wpActions">${go('resume','Resume at '+desks[live.stage][0])}${action('rewind','Try a different path','outline')}</div>`;
   main.innerHTML=`<div class="wpWrap">
    <div class="wpHead"><div><div class="wpOver">Grove &amp; Tide</div><h1>Six desks</h1></div>
     <div class="wpActions">${action('undo',icon('replay',16)+'Undo','wpLink',events.length?'':'disabled')}${action('reset','Start over','wpLink',events.length?'':'disabled')}</div></div>
    ${stop?`<div class="wpConfirm" role="alert"><div><b>${rewind?'Return to '+name+'?':'Start the workplace again?'}</b><p>${rewind?'Your work from this desk onward will be cleared.':'This only clears your work in this exercise.'} Your April simulation stays intact.</p></div><div class="wpActions">${action('cancel','Cancel','outline')}${action('confirm','Confirm','dark')}</div></div>`:''}
    <div class="wpRail" aria-label="Workplaces">${desks.map(([label],i)=>action('desk'+i,icon(i<live.stage||i===5&&live.planned?'check':['wallet','card','invoice','bank','shield','chart'][i],17)+label,i===cursor?'wpSelected':'',i>live.stage?'disabled':i===cursor?'aria-current="step"':'')).join('')}</div>
    <div class="wpGrid"><article class="wpTicket"><div class="wpWho">${avatar(r,36)}<div><b>${roleName(r)}</b><span>${archive?'Handoff history':'Working as '+name}</span></div>${tag(archive?'Completed':s.planned?'Forecast ready':'Desk '+(cursor+1)+' of 6')}</div>
    <h2 tabindex="-1" id="wpTitle">${title}</h2>
    ${archive?readOnly:make[cursor](s)}
    <div aria-live="polite" id="wpStatus">${warning?note(warning,true):''}</div></article>
    <div class="wpSide">
    <section class="wpCoach"><div class="wpOver">${icon('light',20)} How an AM thinks</div><p>${lesson}</p><h3>Ask the ${roleName(r)}</h3><blockquote>“${question}”</blockquote>${btn('tour:'+tour,icon('play',17)+'See the related example','wpTour')}</section>
    <section class="wpTotals"><h3>${archive?'Position at handoff':'Company position'}</h3>${ledger(s)}
    <p>${arrivals[cursor](s)}</p></section></div></div>
    <p class="wpFoot">Made up records. The next desk opens when you pass the work along, and you can go back to any desk you’ve finished. Nothing is sent to Ramp, NetSuite or a bank.</p></div>`
 }
 function commit(){
   memory.workplace={events:events.slice()};persist()
 }
 document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-wp]');if(!el||el.disabled||view!=='workplace')return;
  const k=el.dataset.wp,s=replay(events),oldStage=s.stage;
  warning='';
  if(k==='reset'||k==='rewind'){
   resetting=k==='reset';rewind=k==='rewind';draw();main.querySelector('[data-wp="cancel"]')?.focus();return
  }
  if(k==='cancel'){resetting=rewind=false;draw();return}
  if(k==='confirm'){events=rewind?events.slice(0,boundary(cursor)):[];commit()}
  else if(k==='undo'){events.pop();commit()}
  else if(k==='resume')cursor=s.stage;
  else if(/^desk[0-5]$/.test(k))cursor=Math.min(+k.slice(-1),s.stage);
  else if(cursor===s.stage&&Object.hasOwn(transitions[s.stage],k)){
   warning=ready(s,k);
   if(!warning){
    transitions[s.stage][k](s);
    if(JSON.stringify(s)===JSON.stringify(replay(events)))return;
    events.push(k);commit()
   }
  }else return;
  resetting=rewind=false;
  if(!k.startsWith('desk'))cursor=replay(events).stage;
  draw();
  const relaunch=oldStage!==cursor||k==='resume'||k==='confirm'||k.startsWith('desk')||k==='book'||k==='undo';
  if(relaunch){jump();main.querySelector('#wpTitle')?.focus({preventScroll:true})}
  else if(warning||k==='plan')main.querySelector(warning?'#wpStatus':'.wpTicket .wpNote')?.scrollIntoView?.({block:'nearest'});
  else main.querySelector('[data-wp="'+k+'"]')?.focus({preventScroll:true})
 });
 return {draw,context:()=>({role:desks[cursor][1],tour:desks[cursor][3]})}
})();

