// Pure, deterministic training model. All amounts in whole fictional US dollars.
// Store decisions only. Replaying the same history reconstructs each entry and each operational consequence.
const aprilModel=(()=>{
 const money=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US');
 const count=n=>n.toLocaleString('en-US');
 const names={cash:'Bank cash',stock:'Inventory',ar:'Customer invoices',goods:'Goods received, unbilled',ap:'Supplier bills',card:'Card balance due',deposit:'Unapplied customer cash',owed:'Accrued expenses',capital:'Starting capital',revenue:'Wholesale sales',cost:'Cost of goods sold',wages:'Sales payroll',supplies:'Launch materials',ads:'Marketing ads',wrong:'Sales ads',rush:'Delivery service',creative:'Creative services',travel:'Field travel',employee:'Employee payable'};
 const assets=['cash','stock','ar'],liabilities=['goods','ap','card','deposit','owed','employee'],expenses=['wages','supplies','ads','wrong','rush','creative','travel'];
 const debits=[...assets,'cost',...expenses];
 const titles=['Hire the launch team','Set spending permissions','Order the first batch','Choose the approval path','Brief the field team','Buy the launch materials','Plan the ad campaign','Choose a spending control','Count the first delivery','Check the supplier bill','Launch the campaign','Promise a ship date','Handle the second shipment','Ship the first order','Pay for a field visit','Read the department report','Resolve the travel claim','Finish receiving stock','Book a creative team','Fill the second order','Identify the deposit','Follow up on the balance','Approve the supplier bill','Prepare the payment run','Settle the supplier bill','Pay the launch team','Clear the evidence queue','Reconcile card activity','Record the late cost','Close the books'];
 function start(){
  const s={a:Object.fromEntries(Object.keys(names).map(k=>[k,0])),day:0,history:[],journal:[],open:{},minutes:0,people:0,order:0,delivered:0,sold:0,adPlan:0,backlog:0,lost:0,department:'Marketing',creative:0,late:0,channel:0,closed:false};
  post(s,'cash','capital',50000,'Opening balance');return s
 }
 function post(s,dr,cr,value,label){
   if(!value)return;
   if(!Number.isInteger(value)||value<0||!names[dr]||!names[cr])throw Error('Invalid posting');
   s.a[dr]+=debits.includes(dr)?value:-value;s.a[cr]+=debits.includes(cr)?-value:value;
   s.journal.push({day:s.day,dr,cr,value,label})
 }
 function amounts(s){
   const a=s.a,sum=keys=>keys.reduce((n,k)=>n+a[k],0);
   const gross=a.revenue-a.cost,op=sum(expenses),profit=gross-op;
   return {cash:a.cash,stock:a.stock/5,ar:a.ar,liabilities:sum(liabilities),assets:sum(assets),gross,op,profit,sales:a.revenue,queue:Object.keys(s.open).length,minutes:s.minutes,capital:a.capital+profit}
 }
 function receive(s,n){s.delivered+=n;post(s,'stock','goods',n*5,'Received '+count(n)+' cases')}
 function ship(s,n){
   if(!n)return;
   if(n*5>s.a.stock)throw Error('Insufficient inventory');
   s.sold+=n;post(s,'ar','revenue',n*12,'Delivered '+count(n)+' cases on credit');post(s,'cost','stock',n*5,'Removed the sold cases from inventory')
 }
 function event(s){
   const a=s.a,n=s.day+1,d=money,q=count;
   const put=(dr,cr,v,label)=>post(s,dr,cr,v,label);
   const flag=(k,txt)=>s.open[k]=txt,clear=k=>delete s.open[k];
   const choice=(label,detail,run)=>({label,detail,run});
   const ask=(role,scene,caseId,tour,story,why,...opts)=>({n,title:titles[n-1],role,scene,caseId,tour,story,why,opts});
   const action=(label,run)=>choice(label,'',run);
   const bill=s.order*5,rest=s.order-600,missing=!!s.open.proof;
   switch(n){
    case 1:return ask('sales','brand','visibility','card',
      'You run Grove & Tide, a sparkling tea brand launching in retail. You have $50,000 in the bank and 30 days to get tea onto shelves. Each new rep costs $2,400 for April. How big should the field team be?',
      'Hiring sets your capacity and future payroll. It doesn’t move cash today. In this exercise one rep can handle 1,100 cases this month. Two can handle 1,600.',
      choice('Hire one rep','1,100 cases · $2,400 payroll',()=>{s.people=1;return 'You brought on one rep. Payroll comes out on April 26. If demand exceeds 1,100 cases, some orders will go unfilled.'}),
      choice('Hire two reps','1,600 cases · $4,800 payroll',()=>{s.people=2;return 'Two reps can support a wider launch. The extra $2,400 is due even if the extra orders never arrive.'}));
    case 2:return ask('mkt','hire','coding','coding',
      'Your new field team will buy supplies and ads for Marketing. The existing field card defaults to Sales. That default fills the department field before Accounting reviews the charge.',
      'A cardholder can belong to Sales while a purchase belongs to Marketing. An accurate account code can still feed the wrong department report.',
      choice('Set a launch fund','Marketing default · Specific purpose',()=>{s.scoped=true;return 'The launch fund gives the team permission for this project. The campaign uses Marketing as the starting department. Accounting still reviews exceptions.'}),
      choice('Reuse the field setup','Sales default · Shared across projects',()=>{s.scoped=false;return 'You saved setup time. The campaign will inherit Sales unless someone changes the department. Look at both reports after launch.'}));
    case 3:return ask('buyer','stock','commit','stock',
      'A supplier offers finished cases of tea at $5 each. A retailer is considering 800 cases at $12 each. Additional demand will depend on your campaign. How much stock will you order?',
      'A purchase order records a commitment. We record inventory when the cases arrive and expense the $5 cost only as cases sell. The first shipment will contain 600 cases.',
      ...[1000,1600].map(v=>choice('Order '+q(v)+' cases',d(v*5)+' committed · '+q(v-800)+' beyond the first order',()=>{s.order=v;s.po=v*5;return 'PO 104 is approved for '+d(v*5)+'. Cash and profit haven’t changed. '+(v===1600?'Extra inventory gives you room to grow but ties up another $3,000 when you pay.':'A smaller order preserves cash but may limit campaign sales.')})));
    case 4:return ask('ap','bill','approvals','bill',
      'The budget owner for PO 104 will be out when the invoice needs approval. The invoice needs authorized review before the bank can release payment.',
      'Permission to order and permission to pay are two separate decisions. The supplier expects payment on April 25.',
      choice('Arrange a backup','Controller confirms a second reviewer',()=>{s.backup=true;return 'A named backup can approve a matched invoice within policy. This doesn’t waive the receiving check.'}),
      choice('Keep a single reviewer','Escalate only if necessary',()=>{s.backup=false;return 'There is one queue for the bill. If approval stalls, AP will have to find an authorized substitute before the cutoff.'}));
    case 5:return ask('rep','hire','receipts','card',
      'Field staff are about to buy display materials. They have a company card, but they have never submitted a receipt here. How do you want to collect purchase details?',
      'A posted charge tells Accounting the merchant and amount. The receipt explains the items and a memo explains their purpose.',
      choice('Show receipt forwarding','Demonstrate one purchase with a memo',()=>{s.training=true;return 'The team knows where to send the itemized receipt. The reviewer can check a match rather than chasing an inbox.'}),
      choice('Send a weekly reminder','Collect receipts later',()=>{s.training=false;return 'The team knows a receipt is needed, but nobody has practiced forwarding one. See what actually reaches Accounting tomorrow.'}));
    case 6:return ask('emp','campaign','receipts','card',
      'A rep buys $360 of display materials on the company card.'+(s.scoped?'':' A reviewer switches this purchase from Sales to Marketing.')+' They are used at a tasting today. The charge has cleared.'+(s.training?' The rep forwards the receipt with the event name.':' The itemized receipt is still in a personal inbox.'),
      'The economic cost is real even when documentation is missing. Here the bookkeeper has enough other evidence to record it, with any missing receipt tracked separately.',
      action(s.training?'Check the match and record it':'Record and request the receipt',()=>{put('supplies','card',360,'Tasting displays used');if(!s.training)flag('proof','Missing display receipt');return 'Launch expense rises by $360 and the card balance rises by $360. Bank cash is unchanged until the statement is paid. '+(s.training?'The proof is attached.':'You still have one open evidence request.')}));
    case 7:return ask('mkt','campaign','overspend','budget',
      'The first retailer wants 800 cases. A media partner offers two campaign sizes to win a second wholesale order. You ordered '+q(s.order)+' cases, with field capacity for '+q(s.people===1?1100:1600)+'.',
      'The modeled demand figures are assumptions for this story. Extra inquiries create value only when the team can fulfill them. Each delivered case earns $7 before operating costs.',
      ...[[1200,500,'Local launch'],[2600,850,'Regional launch']].map(([v,u,l])=>choice(l,d(v)+' plan · '+q(u)+' potential cases',()=>{s.adPlan=v;s.demand=u;return 'You have allocated '+d(v)+' for ads. The order is still uncertain. April 20 will show how many cases you can actually ship.'})));
    case 8:return ask('vp','campaign','overspend','budget',
      'The agency can charge up to $600 more if traffic spikes. The team has approved '+d(s.adPlan)+'. Decide what happens at the point of purchase.',
      'A budget is a plan. A fund limit is a control. A broader limit can preserve flexibility but can also allow charges the team didn’t plan for.',
      choice('Limit this merchant','Cap new charges at '+d(s.adPlan),()=>{s.limit=true;return 'The media partner has a dedicated spending limit. If traffic spikes, additional spend requires a new decision.'}),
      choice('Allow flexible spend','Leave $600 of extra capacity',()=>{s.limit=false;return 'You can keep the campaign running without a pause. Finance will need to check actual spend against the plan.'}));
    case 9:return ask('wh','stock','delivery','stock',
      'A truck brings 600 of the '+q(s.order)+' cases on PO 104. Your receiving lead counted them. The rest are still with the supplier.',
      'A goods receipt documents actual delivery. The brand takes ownership when cases arrive. The offset sits in a temporary balance until the supplier bill is posted.',
      action('Receive 600 cases',()=>{receive(s,600);return 'Inventory increases by $3,000. Goods received but not yet billed also increase by $3,000. '+q(rest)+' cases remain outstanding. No expense or cash movement yet.'}));
    case 10:return ask('ap','bill','delivery','stock',
      'Invoice 882 arrives for '+d(bill)+' covering all '+q(s.order)+' cases. Receiving confirms only 600. The order and the bill agree, but the warehouse hasn’t verified '+d(rest*5)+' of goods.',
      'This customer holds a full invoice for review until all goods arrive. A three way match compares the order, the receipt and the bill. The unmatched amount is exposure, not a saving.',
      choice('Call about early delivery','Offer $400 for a separate rush service',()=>{s.rush=true;flag('bill','Invoice 882 awaiting delivery');return 'The supplier promises the remaining '+q(rest)+' cases on April 13. The rush service will be billed separately when performed. The original invoice stays on hold.'}),
      choice('Wait for standard shipping','The balance arrives April 18',()=>{s.rush=false;flag('bill','Invoice 882 awaiting delivery');return 'You avoid the rush charge. Only 600 cases will be available for the April 14 shipment. The buyer may accept a split delivery.'}));
    case 11:return ask('mkt','campaign','coding','coding',
      'The media partner delivers the campaign. Traffic spikes.'+(s.limit?' Your dedicated limit holds the charge at '+d(s.adPlan)+'.':' The agency uses the extra $600. There are no extra confirmed orders from that spend.')+' The card defaults to '+(s.scoped?'Marketing.':'Sales.'),
      'A charge can be technically valid while the department allocation is wrong. Inspect a real record and its default before prescribing an integration change.',
      action('Post the cleared ad charge',()=>{s.adCost=s.adPlan+(s.limit?0:600);put(s.scoped?'ads':'wrong','card',s.adCost,'Media partner campaign');if(!s.scoped)flag('coding','Ad charge posted to Sales');return 'Card payable is now '+d(a.card)+'. '+(s.scoped?'Marketing sees the campaign.':'Sales appears to have spent '+d(a.wrong)+' on ads, while Marketing sees none.')+(s.limit?'':' The campaign is $600 over plan.')}));
    case 12:return ask('sales','sale','delivery','stock',
      'The first retailer wants 800 cases on April 14. You have 600 today. '+(s.rush?'More are due tomorrow.':'More are due April 18.')+' They will accept the final 200 later only if you agree on a split now.',
      'Your promise is an operating decision. We record revenue only when the buyer takes delivery. A promise alone doesn’t create cash or sales.',
      choice('Agree on two shipments','600 now scheduled, 200 on April 18',()=>{s.split=true;return 'The buyer agrees to wait for 200 cases. Your first customer invoice and initial collection will cover just the first 600.'}),
      choice('Commit to one shipment','Send up to 800 on April 14',()=>{s.split=false;return 'The retailer will take what you can deliver in that shipment and source any shortfall elsewhere. Check delivery against the promise.'}));
    case 13:return ask('wh','stock','delivery','stock',s.rush?'The rush truck arrives. Receiving counted '+q(rest)+' cases. The separate $400 launch logistics service is complete.':'The supplier confirms standard delivery for April 18. You have 600 cases available to ship.',
      'The rush fee in this scenario is a separate launch service charged to the card. We keep the inventory cost fixed at $5 per case.',
      action(s.rush?'Receive and record the service':'Confirm available stock',()=>{if(s.rush){receive(s,rest);put('rush','card',400,'Launch logistics service');clear('bill');return 'All units are verified. The rush service increased expenses and the card balance by $400. The supplier bill can now be reviewed.'}return 'Nothing new reached the warehouse. '+(s.split?'The customer already knows when to expect the other 200.':'Only 600 of the 800 promised cases will ship tomorrow.')}));
    case 14:{
     const total=Math.min(s.split?600:800,a.stock/5);
     return ask('ar','sale','collections','cash','The retailer accepts '+q(total)+' cases at $12 each on credit. Each case cost $5. The buyer will pay part of this invoice on April 21.',
     'One shipment creates two entries. Record what the customer owes and the revenue. Then move the cost of the cases sold out of inventory.',
     action('Deliver and invoice '+d(total*12),()=>{s.first=total;ship(s,total);s.backlog=s.split?200:0;s.lost=800-total-s.backlog;return 'Revenue rises '+d(total*12)+'. The cases cost '+d(total*5)+', leaving '+d(total*7)+' in gross profit. Cash received today is $0.'+(s.lost?' You missed 200 cases on this order.':s.backlog?' You still owe a delivery of 200 cases.':' The order is complete.')}))}
    case 15:return ask('rep','hire','repay','expense',
      'A field rep takes a $180 trip to visit the second buyer. The trip is a business expense either way. Who should put up the money?',
      'A company card creates a balance owed to the card issuer. A personal payment creates an obligation to the employee. Both can end up in the same travel expense account.',
      choice('Use the company card','Charge the company account',()=>{put('travel','card',180,'Field visit on company card');return 'You owe the issuer $180 next month. The rep has no claim to file.'}),
      choice('Use the rep’s own card','Review a reimbursement claim',()=>{s.personal=true;put('travel','employee',180,'Approved employee claim');flag('claim','Rep waiting for $180');return 'The rep is out $180. Accounting has approved the claim and the company owes them a repayment.'}));

    case 16:{
     const fix=()=>{if(a.wrong){s.minutes+=20;put('ads','wrong',a.wrong,'Correct department from Sales to Marketing');clear('coding')}};
     return ask('vp','campaign','coding','coding',
      'The department report shows '+d(a.ads)+' of advertising in Marketing and '+d(a.wrong)+' in Sales. The agency charged '+d(s.adCost)+'. Finance is considering another promotion.',
      'A department correction can change the decision without changing total profit. Check what got approved based on each report.',
      ...(a.wrong?[choice('Correct the assignment','Spend 20 minutes with Accounting',()=>{fix();return 'The same '+d(s.adCost)+' now sits in Marketing. Total expense, profit and cash did not change.'}),
       choice('Use the report as it stands','Defer validation until close',()=>{s.budgetError=true;return 'Marketing appears to have '+d(s.adCost)+' more room than it really does. This error will shape the creative brief on April 19.'})]:
       [action('Confirm the department total',()=> 'The report reflects the actual charge. '+(s.limit?'The campaign stayed on plan.':'Marketing has $600 less than planned for the next project.'))]))}
    case 17:return ask('sales','hire','repay',s.personal?'expense':'travel',s.personal?'Your rep asks when the $180 will come back. You can settle now or include them in the April 26 payment run.':'The rep has no outstanding balance. Accounting confirms the travel charge and receipt were reviewed.',
      'Processing a repayment settles an existing obligation. It doesn’t create a second travel expense.',
      ...(s.personal?[choice('Pay the rep today','Release $180 now',()=>{put('employee','cash',180,'Claim settled');clear('claim');return 'Cash falls by $180 and the reimbursement balance clears. No new travel cost.'}),
       choice('Wait for the normal run','The rep carries the cost for 11 days total',()=>{s.wait=true;return 'You retain $180 for now. The employee has to wait until April 26.'})]:[action('Verify the trip',()=> 'The travel entry remains on the card statement for next month. The employee has nothing to wait for.')]));
    case 18:return ask('wh','stock','delivery','stock',
     (s.rush?'All cases arrived earlier.':'The warehouse counts the final '+q(rest)+' cases today.')+' '+(s.backlog?'The retailer is ready for the 200 cases you promised.':'The first retail order is already closed.'),
     'Receipt and delivery are different events. A shipment into the warehouse builds inventory. A shipment the customer accepts creates revenue and reduces inventory.',
     action('Confirm stock and complete deliveries',()=>{if(!s.rush)receive(s,rest);clear('bill');if(s.backlog){ship(s,s.backlog);s.backlog=0}
      return 'The warehouse has '+q(a.stock/5)+' cases left. Sales to this retailer total '+d(a.revenue)+'. All '+q(s.order)+' cases on PO 104 are now verified. '+(s.lost?'Your earlier one shipment commitment left 200 cases unfilled.':'You delivered the full 800.')}))
    case 19:{
     const available=s.adPlan+900-a.ads;
     return ask('mkt','campaign','visibility','budget',
      'Marketing has a combined media and creative plan of '+d(s.adPlan+900)+'. The current report shows '+d(available)+' left. An agency offers a $900 launch shoot or a $300 edit. The service will be delivered on April 28.',
      'The display may exclude miscoded spend. The real amount left is the plan less every actual campaign charge, regardless of department. Neither option changes this month’s contracted orders.',
      ...[900,300].map(v=>choice(v===900?'Commission the shoot':'Reuse existing footage',d(v)+' commitment',()=>{s.creative=v;const over=s.adCost+v-s.adPlan-900;
        if(over>0)flag('over','Campaign exceeds plan by '+d(over));
        return 'The agreement reserves '+d(v)+' before the charge appears. '+(over>0?'Actual media plus committed creative is '+d(over)+' over plan. '+(s.budgetError?'The Sales coding error hid part of that spend.':'The agency overage used the headroom.'):'Total committed spend is within the plan.')})))}
    case 20:{
     const cap=(s.people===1?1100:1600)-s.sold,stock=a.stock/5,total=Math.min(s.demand,cap,stock);
     return ask('sales','sale','visibility','cash',
      'The second buyer requests '+q(s.demand)+' cases at $12 each. You have '+q(stock)+' in stock and your reps can still handle '+q(cap)+' this month. The buyer accepts a partial order today.',
      'Demand, available inventory and team capacity each set a ceiling. The smallest one determines how much you can fulfill. Sales you couldn’t deliver are opportunities, not booked losses.',
      action(total?'Ship '+q(total)+' cases':'Notify the buyer of the shortfall',()=>{ship(s,total);s.second=total;s.lost+=s.demand-total;s.bottleneck=total===s.demand?'Demand met':stock===cap?'Stock and staffing':stock<cap?'Inventory':'Rep capacity';
       return s.bottleneck+'. '+q(total)+' cases add '+d(total*7)+' gross profit. '+(total<s.demand?q(s.demand-total)+' requested cases went unfilled on this order.':'The buyer got everything requested.')+' Payment is due next month.'}))}
    case 21:{
      const v=s.first*6;
      return ask('ar','bill','collections','cash',
       'A deposit of '+d(v)+' hits the bank. The first buyer says this covers half the April 14 invoice. You need to connect the money to the right transaction.',
       'Cash can be in the bank even while the customer’s invoice appears unpaid. The payment reference tells Accounting what to clear.',
       choice('Match the deposit now','Use the remittance reference',()=>{put('cash','ar',v,'Payment against April 14 invoice');return 'Cash increases and open invoices fall by '+d(v)+'. Revenue doesn’t change because the sale happened on delivery.'}),
       choice('Leave it unapplied','Park it until the bank review',()=>{put('cash','deposit',v,'Deposit awaiting identification');flag('match','Deposit not linked to invoice');return 'Cash is correct, but the open invoice list still includes '+d(v)+' already collected. The offset is parked in a temporary unapplied cash account.'}))}
    case 22:{
      const pay=()=>{if(a.deposit){put('deposit','ar',a.deposit,'Apply the previously recorded deposit');clear('match');s.minutes+=15}};
      return ask('ar','sale','collections','cash',
       'A reminder is queued for the first buyer. '+(a.deposit?'The invoice still shows the full amount because yesterday’s deposit is unapplied.':'The balance reflects yesterday’s deposit.')+' The customer can settle the rest of the April 14 invoice today for a $120 prompt payment credit.',
       'An early collection can improve cash but reduce the value of the sale. Here the credit reduces revenue. Waiting leaves a valid customer balance for May.',
       choice('Accept the $120 credit','Collect '+d(s.first*6-120)+' now',()=>{pay();put('cash','ar',s.first*6-120,'Collect remaining first invoice after credit');put('revenue','ar',120,'Prompt payment credit');s.credit=120;return 'The first invoice is closed. You brought cash forward at a cost of $120. Later deliveries still have their own open invoices.'}),
       choice('Keep the original terms','Collect next month at full value',()=>{pay();return 'The invoice reflects the payment already received. '+d(a.ar)+' remains due across customers. The full sale value stands.'}))}
    case 23:return ask('ap','bill','approvals','bill',
     'AP compares the '+d(bill)+' order, both delivery records and invoice 882. They agree. '+(s.backup?'The authorized backup you selected on April 4 is available.':'The usual reviewer is out. The team must now escalate to the Controller.'),
     'The holding account for received goods moves to a named supplier payable. The supplier is still owed money, and there is no new inventory to record.',
     action(s.backup?'Approve with the backup':'Escalate and secure approval',()=>{if(!s.backup)s.minutes+=90;put('goods','ap',bill,'Post matched vendor bill 882');return 'The bill is approved for '+d(bill)+'. '+(s.backup?'Your backup kept the normal process moving.':'The Controller authorized a substitute. Finding one took 90 staff minutes.')+' Payment is a separate action.'}))
    case 24:return ask('treas','bill','funding','bill',
     'Treasury confirms '+d(a.cash)+' in cash. The approved supplier bill is due tomorrow. The supplier accepts settlement either today or tomorrow.',
     'The two options settle the same bill. Our example assumes same day settlement on the selected date. Real delivery and bank timing need verification.',
     choice('Settle today','Send '+d(a.ap)+' a day early',()=>{put('ap','cash',a.ap,'Supplier settlement');return 'Cash falls and the payable clears. Inventory and profit don’t change. The team will check the bank record tomorrow.'}),
     choice('Schedule for April 25','Hold the cash for one more day',()=>{return 'The payment is scheduled. Until settlement the bill and bank cash stay on the books.'}))
    case 25:return ask('ap','bill','approvals','bill',
     a.ap?'The scheduled payment has settled. AP checks the withdrawal against invoice 882.':'The supplier confirms payment. The bank withdrawal matches the payment already posted.',
     'The vendor bill and the bill payment are different records. Matching the withdrawal checks the payment. Recording a fresh expense here would double count the purchase.',
     action(a.ap?'Record and match the payment':'Confirm the existing match',()=>{put('ap','cash',a.ap,'Scheduled supplier settlement');return 'Invoice 882 is paid. Bank cash is '+d(a.cash)+'. You have '+d(a.stock)+' of unsold tea in inventory. Only delivered cases have hit cost of goods sold.'}))
    case 26:{
     const payroll=s.people*2400;
     return ask('vp','hire','visibility','expense',
      'Your April field team costs '+d(payroll)+'. '+(a.employee?'The $180 employee claim is also due today.':'There are no employee claims left to repay.')+' The team delivered '+q(s.sold)+' cases.',
      'For this simplified month the full sales payroll is recognized and paid today. Employee reimbursement is a separate settlement, even if paid on the same date.',
      action('Run the April payment batch',()=>{put('wages','cash',payroll,'April sales payroll');put('employee','cash',a.employee,'Reimburse approved field visit');clear('claim');return 'Payroll reduces both cash and profit by '+d(payroll)+'. '+(s.wait?'Repayment uses $180 more cash without adding another expense.':'The trip was already accounted for.')+' Gross profit stays at '+d(amounts(s).gross)+'.'}))}
    case 27:return ask('am','close','receipts','card',
     missing?'The field rep didn’t attach the display receipt on April 6. It took a reminder and a search through email to find the $360 receipt.':'The rep forwarded the $360 receipt on April 6. It is ready for a final check.',
     'An evidence gap can consume time even if the dollars are accurate. This practice company tracks the extra follow up separately from ordinary review time.',
     action(missing?'Collect the outstanding receipt':'Confirm the evidence',()=>{if(missing){s.minutes+=45;clear('proof')}return (missing?'The rep and reviewer spent an extra 45 minutes.':'There was no extra chase.')+' The charge was already recorded. No new expense or cash movement.'}))
    case 28:return ask('am','close','sync','sync',
     'The creative team delivers the work and charges '+d(s.creative)+' to the company card. The cleared charge is visible in Ramp but still lacks final approval. The other card activity totals '+d(a.card)+'.',
     'Comparing the card activity with posted entries reveals timing differences. A transaction awaiting approval shouldn’t silently disappear from the period review.',
     action('Reconcile and flag the difference',()=>{s.late=s.creative;flag('accrual','Unsynced creative charge of '+d(s.late));return 'Cleared card activity totals '+d(a.card+s.late)+'. The posted card balance is '+d(a.card)+'. The difference is one unsynced cost. April profit currently looks '+d(s.late)+' too high.'}))
    case 29:return ask('ctrl','close','cutoff','accrual',
      'The Controller confirms the '+d(s.late)+' creative service belongs in April. The team can complete the approval and sync today or record an accrual while the final posting waits until May.',
      'Both approaches recognize one April expense. The accrual path needs a May reversal before the final card entry. Never book both paths as separate April costs.',
      choice('Complete approval and sync','Post the actual card transaction',()=>{put('creative','card',s.late,'Approved April creative charge');s.minutes+=30;s.late=0;clear('accrual');return 'An extra 30 minutes secured review. The actual cost is recorded in April. There is no temporary entry to reverse.'}),
      choice('Record an April accrual','Schedule a May reversal',()=>{put('creative','owed',s.late,'April creative cost pending card sync');s.accrued=true;s.late=0;clear('accrual');return 'You recognized the cost now. In May, reverse the temporary entry and post the final charge once. Those May expenses should net to zero.'}))
    case 30:return ask('ctrl','close','close','accrual',
     'It’s April 30. '+(a.wrong?d(a.wrong)+' of Marketing costs still sit in Sales. The Controller will correct that before signing. ':'The departments agree with the source records. ')+(s.open.over?'Finance has documented the campaign variance. ':'')+'The card balance is due next month.',
     'At close, reconcile cash and open balances, verify the period of each expense, review department reporting and confirm the next month’s obligations. A balanced ledger alone can’t prove every label is correct.',
     action('Review adjustments and close April',()=>{if(a.wrong){put('ads','wrong',a.wrong,'Close adjustment to Marketing');s.minutes+=40;clear('coding')}clear('over');s.closed=true;return 'April is closed. Review the operating result, cash bridge and outstanding obligations. You can replay decisions without changing the completed run.'}))
   }
 }
 function apply(s,index){
   const e=event(s),option=e?.opts[index];if(!option)throw Error('Invalid day or decision');
   const before=amounts(s),start=s.journal.length;s.day++;
   const result=option.run(),after=amounts(s);
   if(after.assets!==after.capital+after.liabilities||after.stock<0||s.a.ar<0)throw Error('Ledger mismatch on day '+s.day);
   s.history.push({day:s.day,title:e.title,label:option.label,role:e.role,result,before,after,entries:s.journal.slice(start),why:e.why,tour:e.tour,caseId:e.caseId});
   return s
 }
 const replay=answers=>answers.reduce((s,i)=>apply(s,i),start());
 return {start,event,apply,replay,amounts,names,assets,liabilities,expenses,titles,money,count}
})();
