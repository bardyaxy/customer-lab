/* Selected paths represent possible effects at an illustrative consumer brand.
   Every stop is paired with a question that could disprove the hypothesis. */
const renderOrg = (() => {
 const groups = [
   ['Sales & marketing', ['emp','rep','sales','mkt']],
   ['Operations & support', ['wh','buyer','it','legal']],
   ['Accounting', ['ap','ar','am','ctrl']],
   ['Finance', ['treas','vp','cfo']]
 ];
 // Role, an example in this customer's words, question and evidence to seek.
 const trails = {
 receipts:[
  ['emp','I put the event supplies on my company card. The receipt stayed in my inbox.','What did you do with the receipt when it came in?','Time between purchase and submission'],
  ['am','The charge showed up immediately. I still had to find the rep who bought the supplies.','Which purchases needed a second touch at the last close?','Receipts chased and minutes per follow up'],
  ['ctrl','I can see the charge, but I need to know what it covered before I approve the report.','What do you do with it if the receipt never comes?','Items blocking signoff versus items handled later'],
  ['vp','I held off on the next event until I knew what the first one cost.','Did the missing information actually change when you could make a decision?','Days a spending decision waited for final costs']
 ],
 coding:[
  ['mkt','Our event report looks unusually low. Some of the launch costs are missing.','Which costs did you expect to see in the campaign report?','Spend attributed to the wrong department'],
  ['am','Someone coded the event to Sales. I have to move each charge back to Marketing.','Where did the wrong department first appear?','Number of corrections and minutes per correction'],
  ['ctrl','The company total still balances. It’s the split between teams that looks wrong.','How do you verify the department split after corrections?','Department adjustments after review'],
  ['vp','We paused a sales project because Sales looked over budget. Now we have to revisit it.','Which decisions did you revisit when the corrected numbers came through?','Budget decisions reopened after recoding']
 ],
 sync:[
  ['it','We deactivated a department in the accounting system. Another system still uses its old code.','Which fields changed just before the first failed sync?','Inactive codes still in use'],
  ['am','The charges look right here, but the ledger keeps rejecting that old code.','Can we trace the error on the last failed record?','Failed entries and time to resolve'],
  ['ctrl','I’m still missing entries when I compare our statement with the ledger.','Which differences come from missing entries versus duplicate entries?','Unresolved statement differences'],
  ['vp','We’re forecasting from a second spreadsheet until those entries post.','How long do you keep a separate forecast while the ledger catches up?','Days maintaining two reports']
 ],
 cutoff:[
  ['am','The launch happened last month, but its card charges hadn’t synced when we closed.','What did you already know about the charges before the cutoff?','Unsynced costs at the close date'],
  ['ctrl','We need to recognize the cost once, in the right month, even if the final entry comes later.','How do you check that the temporary entry reverses when the cost posts?','Entries requiring a manual adjustment or reversal'],
  ['vp','The first month looked more profitable than it was, and the next month took the hit.','How did the timing of that cost change your view of launch performance?','Difference in margin before and after correction']
 ],
 close:[
  ['am','The entries were ready. The only approver was away and we worked the weekend to catch up.','Which task was still open after all the coding was done?','Staff hours worked outside the normal schedule'],
  ['ctrl','I couldn’t finish the review until an authorized person signed off.','Who can approve when the usual reviewer is out?','Hours waiting for approval'],
  ['vp','We hit the deadline, but I spent planning time chasing approvals.','Which work slipped while you were helping the team get through close?','Planning work postponed and escalations'],
  ['cfo','Before we hire anyone, I’d want to know whether the backlog repeats with a backup in place.','What would tell you this is a capacity issue instead of a coverage issue?','Repeat overtime after a backup is assigned']
 ],
 rules:[
  ['sales','I read the meal limit differently from the other manager.','What did you check when you approved that dinner?','Similar claims receiving different decisions'],
  ['emp','My receipt was complete. Now I’m explaining the dinner for a second time.','What information had you already supplied when the claim came back?','Repeat requests for the same information'],
  ['am','I recheck the meal limit for each person before I clear the expense.','How do you decide which meals need a second review?','Manual reviews and actual exceptions found'],
  ['vp','I can’t tell if our policy is being applied consistently across managers.','What evidence would make you comfortable narrowing those manual checks?','Share of sampled decisions consistent with policy']
 ],
 overspend:[
  ['mkt','The ad platform kept charging after we hit our campaign budget.','What was supposed to prevent a charge above the campaign cap?','Spend above the agreed limit'],
  ['emp','Other purchases use the same card. I’m worried that a blanket limit could stop our next event.','Which valid purchases would be affected if we changed that limit?','Unrelated purchases using the same spending permission'],
  ['am','I pulled the merchant charges apart from everything else on that account.','Can you isolate the merchant without changing unrelated spend?','Time spent identifying charges and exceptions'],
  ['vp','Now I need to move budget from another launch to cover this one.','What did you have to postpone or reduce to absorb the overage?','Budget moved away from other campaigns']
 ],
 repay:[
  ['rep','I paid for samples personally. I’m waiting for that money before I buy the next batch.','What happened between making the purchase and filing the claim?','Personal funds outstanding and days to repayment'],
  ['sales','I didn’t get the claim until someone forwarded it from the shared inbox.','How long was it waiting before it got to you?','Time before assignment versus time awaiting approval'],
  ['am','I look up each claim by hand when a rep asks for an update.','Where does a completed claim spend the most time before payment?','Claim inquiries and time from approval to payment'],
  ['vp','Some reps are putting off sample runs until we’ve paid them back.','Which field activities, if any, have been delayed by repayment timing?','Customer visits or sample runs postponed']
 ],
 commit:[
  ['mkt','We signed the agency proposal to keep our launch on schedule.','When did the company become committed to this spend?','Requests submitted before signature'],
  ['buyer','By the time I saw the agreement, the price was already locked in.','At what point could you still negotiate with the agency?','Agreements signed before procurement review'],
  ['legal','I first saw the signed contract when someone asked about the cancellation terms.','Which terms normally need your review before signature?','Commitments missing required contract review'],
  ['ap','The agency billed us, but I couldn’t find an approved request for the work.','What record did you have when the invoice arrived?','Invoices without a supporting order or approval'],
  ['am','We searched email to work out who had authorized the work.','Who’d said yes to it?','Time spent reconstructing approval history'],
  ['vp','The scope was already final. I had no chance to move the work to a later quarter.','Which choice would you have had if the request reached you earlier?','Committed spend first seen after signature']
 ],
 approvals:[
  ['ap','The order was approved and delivered. The bill sat in my inbox without a clear reviewer.','Which step took the longest after the invoice came in?','Days from receipt to assignment and approval'],
  ['am','I’m handling supplier calls while we track down who can release the bill.','When did you realize that the payment deadline was at risk?','Past due bills and supplier escalations'],
  ['wh','The supplier wants payment before sending the next batch of packaging.','Did that change your expected delivery date?','Shipments put on hold'],
  ['vp','The next launch may slip if we can’t release that shipment.','What changes for the launch if the shipment arrives late?','Production or launch days at risk']
 ],
 delivery:[
  ['wh','Only part of the order arrived, so I recorded the delivered quantity.','Where did you record the quantity that actually arrived?','Days from delivery to confirmed receipt'],
  ['buyer','The order shows the full quantity. We’re still expecting a second delivery.','How do you represent an open balance on that order?','Outstanding quantity on the purchase order'],
  ['ap','The supplier billed the full order. I’m comparing the bill with our receiving record.','How do you match what was billed to what was received?','Invoices with a quantity difference'],
  ['am','I’m asking the warehouse and AP to agree on what we owe.','How was the discrepancy resolved the last time this happened?','Hours to resolve each mismatch'],
  ['ctrl','Before releasing payment, I need evidence of delivery and the agreed terms.','Which records need to agree before you sign off?','Bills held for missing evidence'],
  ['vp','We could pay for goods we don’t have, or delay the next shipment.','What’s at stake if you pay the full order or hold the entire bill?','Unverified invoice value and shipment delays']
 ],
 renewal:[
  ['it','Some people stopped using the software, but nobody asked for a usage review.','Who checks active use before a renewal decision?','Unused licenses before the notice deadline'],
  ['legal','The deadline to cancel was much earlier than the date on the bill.','When did we have to notify the vendor under the signed agreement?','Days between notice deadline and renewal'],
  ['buyer','By the time the renewal surfaced, the cancellation window had closed.','Who owned the decision before that deadline?','Contracts with a verified deadline and owner'],
  ['am','I can see the recurring charge, but the agreement lives in a separate folder.','Could you identify the owner and notice date from that record?','Recurring charges without linked terms'],
  ['vp','The renewal used budget I’d set aside for a different project.','How much of that commitment would you have changed with earlier notice?','Unwanted contract value confirmed by the budget owner']
 ],
 travel:[
  ['rep','I booked directly with the hotel. I only learned about our limit after the trip.','When did you first see the limit?','Bookings made outside the approved channel'],
  ['sales','The room had already been used when I was asked to approve the exception.','What was still negotiable when the exception reached you?','Exceptions reviewed only after the trip'],
  ['am','I documented why the room cost more than our policy allowed.','How much of that work could happen before the booking is final?','Time documenting each exception'],
  ['vp','Those hotel exceptions leave less room for trips later in the quarter.','Which trips would be affected if the pattern continues?','Travel variance and trips reconsidered']
 ],
 visibility:[
  ['mkt','I need the remaining campaign budget before I can authorize the next launch.','What decision will you make once you see the remaining budget?','Time waiting for a budget answer'],
  ['am','I export the same numbers every week because managers can’t see the report.','Which fields do you change after exporting, if any?','Hours spent rebuilding repeat reports'],
  ['vp','Routine questions are cutting into our planning time.','What would department owners need to decide this themselves?','Questions needing Finance and hours of planning displaced'],
  ['cfo','I want managers to own their budgets without exposing unrelated team data.','What can a department owner decide without a separate finance review?','Routine decisions made within approved authority']
 ],
 collections:[
  ['ar','A single deposit covered several invoices. I hadn’t applied it when we sent the reminder.','How did you work out which invoices that deposit covered?','Unmatched deposits and incorrect reminders'],
  ['am','We had to reconcile that payment and correct the open invoice list.','How long after a deposit do the invoices show as settled?','Time to apply cash and reconcile balances'],
  ['treas','I can already see the cash in the bank. I need to know if the forecast counts it again.','How do you reconcile actual deposits with expected receipts?','Deposits also listed as expected cash'],
  ['vp','Our forecast showed cash coming in that we had already received.','How would correcting those open invoices change your cash forecast?','Cash counted twice in the forecast']
 ],
 funding:[
  ['treas','I move the same amount between the same accounts each cycle.','What changes from one transfer to the next?','Manual transfers and exceptions per cycle'],
  ['ap','I check with Treasury before releasing the payment run.','When do you know there’s enough cash in the payment account?','Payment runs waiting for funding confirmation'],
  ['am','When confirmation comes late I have to reschedule the run.','What checks need to stay in place even with a scheduled transfer?','Delayed runs and manual rescheduling time'],
  ['vp','Missed transfers turn into last minute payment escalations.','Which payment deadlines are exposed if a transfer is late?','Payment commitments at risk'],
  ['cfo','I want predictable funding and a record of who approved it.','What controls would you require before making that process repeatable?','Funding deadlines met with required controls']
 ],
 entry:[
  ['ap','I open each attachment and copy the invoice lines into our system.','Can you walk me through one invoice from the time it lands?','Monthly invoice count and entry minutes per invoice'],
  ['am','I check totals and correct lines that were keyed incorrectly.','How often do you need to fix an invoice after it’s entered?','Share requiring correction and minutes per fix'],
  ['vp','At this volume we may need more help or less time on margin analysis.','What analysis would have to wait if invoice volume grew again?','Analyst hours displaced as volume grows'],
  ['cfo','I’d like to see the workload before we decide whether to hire.','How would freeing up those hours affect your staffing plan?','Capacity recovered versus an actual change in hiring']
 ]
 };
 let active='', selected='', walking=false;
 const action=(a,html,cl='',attr='')=>`<button type="button" class="${cl}" data-org="${a}" ${attr}>${html}</button>`;
 function control(c) {
   return `<div class="om-select">${icon(c.icon,20)}
   <select id="om-case" aria-label="Choose a problem">${groupNames.map(g=>`<optgroup label="${g}">${cases.filter(o=>o.group===g).map(o=>`<option value="${o.id}" ${o===c?'selected':''}>${o.name}</option>`).join('')}</optgroup>`).join('')}</select>${icon('chev',16)}</div>`;
 }
 function company(c,seq){
   return `<div class="om-root"><strong>${icon(c.icon,20)}${c.name}</strong></div><div class="om-grid">${groups.map(([g,rs])=>{
    const active=rs.some(r=>seq.includes(r));
    return `<section class="om-group ${active?'om-hot':''}"><h3>${g}</h3>
     ${rs.map(r=>{
      const i=seq.indexOf(r),hot=i>=0;
      const title=roleName(r);
      return action('person:'+r,`<span class="om-face">${avatar(r,31)}${hot?`<b>${i+1}</b>`:''}</span><span>${title}</span>`,'om-person '+(hot?'om-lit':''),`aria-pressed="${selected===r}" aria-label="${title}. ${hot?'Step '+(i+1):'Explore other scenarios'}"`);
     }).join('')}</section>`;
   }).join('')}</div>
   <div class="om-hint"><span>${seq.length} affected roles</span>The numbers show one way it could spread. Tap anyone.</div>`;
 }
 function walk(c,seq,index){
   const effects=allImp(c);
   return `<div class="om-trail">${seq.map((r,i)=>action('person:'+r,`
      <b>${i<index?icon('check',15):i+1}</b>
      ${avatar(r,40)}
      <span><strong>${roleName(r)}</strong><span>${effects[r]}</span></span>`,
       'om-stop '+(i<index?'om-done':''),`aria-pressed="${i===index}" aria-label="Step ${i+1}. ${roleName(r)}. ${effects[r]}"`)).join('')}</div>`
 }
 function card(c,list,index) {
   const r=selected,step=list[index],role=roles[r],other=list[index+1],matched=index>=0;
   return `<section class="om-card" id="om-details" tabindex="-1" aria-live="polite">
    <div class="om-label">${avatar(r,50)}<div><small>${role[1]}</small><h2>${role[0]}</h2></div></div>
    <div class="om-detail">
    ${matched?`<div class="om-count"><span>Impact ${index+1} of ${list.length}</span>${list.map((_,i)=>`<i class="${i<=index?'om-done':''}"></i>`).join('')}</div>
    <blockquote>“${step[1]}”</blockquote>
    <h3>${icon('chat',18)} Ask this person</h3><p>${step[2]}</p>
    <h3>${icon('target',18)} What to measure</h3><p>${step[3]}</p>
    <div class="om-move">${index?action('back','Back','outline'):''}
    ${other?action('forward','Next role','lime'):action('check','See the next step','lime')}</div>
    ${action('start',walking?'Return to company':'Walk through the impact','inline om-return')}`:
    `<p>${role[2]}</p><h3>Priorities</h3><p>${role[3]}</p>
    <h3>Where they feel the impact</h3><p>This role is outside the current example. Try one of these problems.</p>
    <div class="om-list">${cases.filter(o=>trails[o.id]?.some(item=>item[0]===r)).map(o=>action('pick:'+o.id,icon(o.icon,16)+o.name,'chip')).join('')}</div>
    <div class="om-move">${action('reset','Return to this example','outline')}</div>`}
    <div class="om-links">${learnLink('people',r,'Role lesson')}${learnLink('impact',c.id,'Why it matters')}</div>
   </div></section>`;
 }
 function draw(){
   const c=current,list=trails[c.id];
   if(!list)return openCase(c.id);
   if(active!==c.id){active=c.id;selected=list[0][0]}
   const seq=list.map(s=>s[0]);
   if(walking&&!seq.includes(selected))selected=seq[0];
   const index=seq.indexOf(selected);
   main.innerHTML=`<div class="wrap om-wrap">
   <div class="pagetop"><div><h1>Role walkthroughs</h1><p class="intro">Follow one problem from the first person who feels it to the decision it changes.</p></div>
   <div class="om-tools">${control(c)}${action('shuffle',icon('shuffle',19),'ib outline','aria-label="Random problem" title="Random problem"')}</div></div>
   <div class="om-split"><div class="om-board">
    <div class="om-strip"><div class="segments">${action('company',icon('people',17)+'Company',walking?'':'selected',`aria-pressed="${!walking}"`)}${action('walk',icon('explore',17)+'Walkthrough',walking?'selected':'',`aria-pressed="${walking}"`)}</div>${bookmark(c)}</div>
    ${walking?walk(c,seq,index):company(c,seq)}
   </div>
   ${card(c,list,index)}
   </div>
   <details class="om-test" id="om-test"><summary>${icon('light',20)}<strong>What would you test for ${c.name.toLowerCase()}?</strong>${icon('chev',18)}</summary>
   <div class="om-next"><div><h3>${c.action}</h3><p>${c.why}</p><h3>Check the outcome</h3><p>${c.measure}</p></div>
   <div><h3>Propose a next step</h3><p>“${c.close}”</p></div></div>
   <div class="om-list">${btn('dir:Tools:'+c.tool,icon(tools[c.tool][1],17)+toolName(c.tool),'dark')}${btn('calc:'+c.id,icon('chart',17)+'Calculate impact','outline')}${btn('play:'+c.id,icon('play',14)+'Practice case','lime')}</div>
   </details>
   <p class="caption">A made up brand. Check any of this with your own customer.</p></div>`;
 }
 function refresh(focus){
  const y=main.scrollTop;draw();main.scrollTop=y;
  if(focus==='top'){main.scrollTop=0;return}
  const target=focus==='detail'&&matchMedia('(max-width: 960px)').matches?document.getElementById('om-details'):main.querySelector('[data-org="person:'+selected+'"]');
  if(target){
   target.focus({preventScroll:true});
   if(target.id==='om-details')target.scrollIntoView({block:'start'});
   else target.scrollIntoView({block:'nearest'});
  }
 }
 document.addEventListener('change',e=>{
   if(view!=='org'||e.target.id!=='om-case')return;
   menus.pick(e.target,()=>{current=fcase(e.target.value);refresh('top');menus.back(document.getElementById('om-case'))});
 });
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-org]');if(view!=='org'||!b)return;
   const [type,key]=b.dataset.org.split(':'),seq=trails[current.id].map(z=>z[0]),i=seq.indexOf(selected);
   switch(type){
    case 'shuffle':current=random(cases.filter(c=>c!==current));refresh('top');return;
    case 'person':selected=key;break;
    case 'pick':current=fcase(key);active=current.id;refresh('top');return;
    case 'walk':walking=true;refresh('top');return;
    case 'company':walking=false;refresh('top');return;
    case 'back':selected=seq[i-1]||seq[0];break;
    case 'forward':selected=seq[i+1]||seq[0];break;
    case 'check':{const box=document.getElementById('om-test');box.open=true;box.querySelector('summary').focus({preventScroll:true});box.scrollIntoView({block:'nearest'});return}
    case 'start':walking=!walking;refresh('top');return;
    case 'reset':selected=seq[0];refresh('top');return;
    default:return;
   }
   refresh('detail');
 });
 draw.trails=trails;
 return draw;
})();
