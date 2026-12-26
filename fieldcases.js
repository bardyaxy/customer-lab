// A launch meeting is reconstructed only from a completed, immutable copy of decisions.
// Every contrast case shares an opening. These are fictional practice companies.
const fieldCases=(()=>{
 const M=aprilModel,{money:d,count:n}=M;
 const sample=Array.from({length:30},(_,i)=>+[2,3,4,5,7,8,10,12,15,16,17,21,24,29].includes(i+1));
 const plain=Array(30).fill(0);
 const available=()=>memory.april?.choices?.length===30;
 const opening=['We’re growing, and I need Finance to keep up.','We fix too many things by hand.'];
 function company(picks){
  const s=M.replay(picks),a=s.a,inspected=s.history[15],review=s.history[18],late=s.budgetError;
  const plan=s.adPlan+900,paid=s.adCost,left=plan-paid,screen=late?plan:left,diff=s.creative-left;
  const line=(!s.scoped?'coding':!s.limit?'overspend':'visibility'),launch=late?'The campaign report looked fine. Why did we have to revisit it?':!s.limit?'We spent more on media than I originally planned.':'I want to know if we can run the next launch the same way.';
  const packet=[{
   key:'media',id:line,title:late?'A valid charge in the wrong department':!s.scoped?'Accounting caught the default in time':!s.limit?'Available card funds exceeded the plan':'A working campaign control',
   topic:'Campaign review',intro:[launch,'The agency charge went through. The books match now.'],
   signal:'I check the card charges against our department report before Marketing uses it.',
   example:'On April 11, Field Media charged us '+d(paid)+'. It went in under '+(s.scoped?'Marketing':'Sales')+'. We had the receipt.',
   cause:!s.scoped?'The field card fills in Sales on its own. '+(late?'We didn’t fix it until April 30. Marketing had already booked the work.':'We caught it on April 16, before Marketing spent anything else.'):!s.limit?'The card let the agency charge $600 more than we’d planned. A plan in a report can’t stop a card.':'The launch card was set to Marketing, and its limit held. This one went where it should.',
   contrast:'It wasn’t the sync. NetSuite took the charge. '+(s.limit?'The ads cost what we’d planned.':'And the extra $600 was real. Fixing the department doesn’t change that.'),
   scale:'The whole plan was '+d(plan)+'. Before the creative work, the report showed '+d(screen)+' left. With all the ads counted, it was '+d(left)+'.',
   impact:'We committed '+d(s.creative)+' on April 19. '+(diff>0?'That put us '+d(diff)+' over the plan.':diff===0?'That used up exactly what was left.':'We finished '+d(-diff)+' under the plan.')+(late?' The number I was looking at was too high.':' The report I used already had the ads in it.'),
   owner:'Marketing owns the budget. I check the department. Our card admin sets the limits.',
   tried:!s.scoped?'We moved it by hand. That fixed this report, but I’ll have to check the next one too.':'We gave the launch its own card and checked the department before any creative work.',
   goal:'Before I say yes to anything else, I want to know what’s really left, including what we’ve already promised.',
   probe:!s.scoped?'How did it end up in Sales?':!s.limit?'What let that additional spend through?':'What kept that charge within the plan?',bridge:'What did you approve off that number?',
   reasoning:late?'A sync that worked only tells you the charge arrived. The department was fixed after Marketing had decided. Which report did the VP use that day?':!s.scoped?'It was fixed before the next decision. Check if the wrong department changed anything at all.':'The department is right. Check what was approved, and what the agency could charge. Those can be two different numbers.',
   math:d(plan)+' plan less '+d(paid)+' in ads leaves '+d(left)+'. '+d(left)+' less '+d(s.creative)+' for creative leaves '+d(-diff)+'. '+(!s.scoped?'Moving the charge changes the team reports. The company’s profit stays the same.':'Raising a limit doesn’t cost anything until someone spends it.'),
   move:!s.scoped?'Try a Marketing default for launch spending only. Check that a real Sales purchase still lands in Sales. Look at the agency’s limit separately.':!s.limit?'Look at the card’s limit with Marketing. Try a request for more than the plan allows.':'Keep the existing setup. Check it on a second campaign before you suggest any changes.',
   close:'Could Marketing and Accounting bring the original charge and the April 19 report on Tuesday? We’ll compare the budget before and after posting.',
   boundaries:'A card charge tells you what they spent. Check if a different report would really have changed the decision.',
   days:[2,7,8,11,16,19,30],tour:'coding',terms:'Department',records:[['Media plan',d(s.adPlan)],['Posted to',s.scoped?'Marketing':'Sales'],['Real room on April 19',d(left)],['Final spend',d(s.creative+paid)]]
  }];
  const waiting=(s.order-600)*5,firstLoss=s.split||s.rush?0:200;
  packet.push({
   key:'supply',id:'delivery',topic:'Supplier follow up',title:'A full invoice before final delivery',
   intro:['I want the next retailer launch to go smoothly.','We got the order paid. There was some back and forth on the invoice.'],
   signal:'Before we pay, I check the order, the warehouse count and the bill against each other.',
   example:'On April 10 we got invoice 882 for '+d(s.order*5)+'. We’d ordered '+n(s.order)+' cases. The warehouse had counted 600.',
   cause:'The rest was still on a truck. '+(s.rush?'It got here on April 13.':'It got here on April 18.'),
   contrast:'The bill matched the order. Reading it faster wouldn’t have made the truck any faster.',
   scale:n(s.order-600)+' cases we couldn’t confirm, at $5 each. We held the whole bill until both trucks were counted.',
   impact:(s.rush?'We paid $400 to get it here sooner. ':'We waited for the regular truck. ')+(firstLoss?'We could only ship 600 of the first 800 cases, and the buyer got the rest somewhere else.':s.split?'We agreed on two deliveries, and the whole first order went out.':'All 800 went out on April 14.'),
   owner:'Receiving counts what comes in. AP checks the bill. Sales made the promise to the buyer.',
   tried:s.rush?'We asked for an earlier truck. It came with a fee.':'We kept the bill on hold and waited for the truck.',
   goal:'I want Sales to know what we can promise, while AP works out what’s safe to pay.',
   probe:'Where were the other cases?',bridge:'What happened to your first retail order while you waited?',
   reasoning:'A count nobody wrote down and a truck that hasn’t come look the same to AP. Ask where the cases were before you suggest anything.',
   math:n(s.order-600)+' cases × $5 = '+d(waiting)+' nobody could confirm. '+(firstLoss?'The 200 cases they couldn’t ship × $7 is $1,400 of gross profit at most. The reps may have sold that time to someone else.':s.rush?'The $400 fee was real money. Compare it with waiting for the regular truck.':'The whole first order shipped, so no sale was lost on it.'),
   move:'Keep the receiving check. Look at one split delivery with AP and Receiving, and see how their matching is set up today. Take the late truck up with the supplier.',
   close:'Can AP and Receiving bring PO 104, both item receipts and invoice 882 on Wednesday? We’ll check when each team could see the second shipment.',
   boundaries:'A check can show you a difference. It can’t deliver a truck. And a bill on hold isn’t money saved.',
   days:[3,9,10,12,13,14,18,23],tour:'stock',terms:'Purchase order',records:[['PO 104',n(s.order)+' cases'],['First receipt','600 cases'],['Unverified',d(waiting)],['Invoice 882',d(s.order*5)]]
  });
  packet.push({
   key:'period',id:'cutoff',topic:'Closing April',title:s.accrued?'The April accrual and May reversal':'An approval gap at cutoff',
   intro:['April’s closed. I still want to understand that last adjustment.','For a while, the card and the books didn’t agree.'],
   signal:'Before we sign off, I match what cleared on the cards to what’s in the books.',
   example:'On April 28 a '+d(s.creative)+' charge cleared, for creative work we got that same day. It wasn’t in NetSuite yet.',
   cause:'It was still waiting for someone to approve it. The work was done, so it belonged in April.',
   contrast:'Nothing was rejected, and nothing was in there twice. It was one approval nobody had given.',
   scale:'One charge for '+d(s.creative)+'. '+(s.accrued?'I booked an estimate in April and set it to come back out in May.':'It took 30 extra minutes to get it approved, and the real charge went into April.'),
   impact:'Without it, April’s profit looked '+d(s.creative)+' too high. The final number has it in. We still closed on April 30.',
   owner:'I match the charges. The Controller decides what belongs in April.',
   tried:s.accrued?'I booked the estimate. Next month I have to check that it comes back out and the real one goes in.':'We got the late approval, and the charge went in once.',
   goal:'I want that cost in April, once, with something the Controller can check.',
   probe:'What was that charge still waiting for?',bridge:'What would April have looked like without it?',
   reasoning:'Approving, delivering and paying can happen on three different days. Ask what was delivered, what’s missing, and if the month is still open.',
   math:'Before the fix, '+d(M.amounts(s).profit+s.creative)+' less '+d(s.creative)+' = '+d(M.amounts(s).profit)+' of profit when they signed off. '+(s.accrued?'In May the estimate comes out and the real charge goes in, so May gets $0 of new cost.':'The real charge is already in April. An estimate on top would count it twice.'),
   move:s.accrued?'Look at the reversal and the real charge together. Check the dates before you change how they estimate.':'Look at the last day to approve, and name someone to cover. Check for charges that haven’t synced before you close.',
   close:'Can we meet Tuesday with the Controller? We’ll trace this charge from the reconciliation report into the ledger and check for duplicate expense.',
   boundaries:'A profit that looks too high for a while isn’t money lost. And nothing says this delayed close.',
   days:[19,28,29,30],tour:'accrual',terms:'Accrual',records:[['Delivered','April 28'],['At review','Awaiting approval'],['Cost',d(s.creative)],['April record',s.accrued?'Accrual':'Card charge']]
  });
  const chase=!s.training,back=!s.backup,total=(chase?45:0)+(back?90:0);
  packet.push({
   key:'people',id:back?'approvals':'receipts',topic:'Team capacity',title:back?'The cost of missing approval coverage':chase?'Proof arrived after the expense':'A process worth preserving',
   intro:['We’re doing more events. I want to know how much work that makes.','The books are right. They don’t show who had to chase what.'],
   signal:'I make sure every purchase has a receipt, and every supplier bill has someone who’s allowed to approve it.',
   example:'One of our reps spent $360 on displays. '+(chase?'We were still chasing the receipt on April 27.':'The receipt came straight in.')+' And the person who approves that supplier’s bills was out.',
   cause:(back?'Nobody was set to cover invoice 882, so we had to go to the Controller.':'Our backup approved invoice 882.')+' '+(chase?'The receipt was sitting in the rep’s email.':'The rep already knew how to send in a receipt.'),
   contrast:'The charge was already in the books, and the tea had arrived before the bill needed a yes.',
   scale:'On those two, it was '+(back?'90':'zero')+' extra minutes finding someone to approve, and '+(chase?'45':'zero')+' chasing the receipt.',
   impact:'We paid the supplier on time and closed on April 30. '+(total?'It was a scramble, though. I want to know if we can do the next launch without one.':'Nothing there makes me want another tool.'),
   owner:'The Controller decides who can cover. Field Sales shows new reps where receipts go.',
   tried:(s.training?'We showed the rep how to send in a receipt.':'We sent a weekly reminder.')+' '+(s.backup?'We picked a backup ahead of time.':'When the approver was out, we went to the Controller.'),
   goal:'I want the bills paid on time and the receipts in, without the scramble.',
   probe:'Which of those did somebody have to chase?',bridge:'What did that extra work push back?',
   reasoning:'A clean close can hide the work behind it. Keep time spent working apart from time spent waiting.',
   math:(back?90:0)+' + '+(chase?45:0)+' = '+total+' extra minutes on these two. That’s one month, so don’t assume it’s every month.',
   move:back?'Agree with AP who covers the next time someone’s out. Somebody still has to approve it.':chase?'Show the next new rep how to send in a receipt. Then count the minutes on the next few.':'Keep the current controls. Look at the next few new hires before you offer anything.',
   close:'Could the Controller and Sales lead join us Friday? We’ll compare the next batch of exceptions and the time spent following up.',
   boundaries:'Minutes are time, not money. It only turns into savings if the business ends up paying for less.',
   days:[4,5,6,23,27],tour:back?'bill':'card',terms:back?'Approval routing':'Receipt',records:[['Receipt follow up',chase?'45 min':'0 min'],['Coverage',back?'90 min':'0 min'],['Bill paid','On time'],['Close','April 30']]
  });
  const cap=s.people===1?1100:1600,unfilled=s.lost,units=s.sold;
  packet.push({
   key:'growth',credit:s.credit||0,recoverable:Math.max(0,Math.min(s.demand-s.second,a.stock/5,cap===1100?500:0)),id:null,topic:'Retail expansion',title:unfilled?'An operational limit on sales':'Demand met at current capacity',
   intro:['Should we invest more for the next retail launch?','I can show you the sales and the stock records.'],
   signal:'I look at how many cases buyers asked for, and how many we could ship.',
   example:'Our second customer wanted '+n(s.demand)+' cases. We shipped '+n(s.second)+'.',
   cause:'We had '+n(s.order-s.sold+s.second)+' cases left, and the reps could handle '+n(cap-units+s.second)+' more. '+({'Demand met':'We filled it.','Rep capacity':'We ran out of people before we ran out of tea.',Inventory:'We ran out of tea before we ran out of people.'}[s.bottleneck]||'We ran out of people and tea at the same time.'),
   contrast:'It wasn’t billing. Everything we shipped got invoiced.',
   scale:'Buyers asked for '+n(800+s.demand)+' cases in April, and we shipped '+n(units)+'. We sell a case for $12 and pay $5 for it.',
   impact:unfilled?'We couldn’t fill '+n(unfilled)+' cases. I need to know if adding people or stock would pay for itself.':'We filled every order. I’d want a real forecast before I add anything.',
   owner:'Sales decides on people. Operations decides on stock. Finance checks that it pays off.',
   tried:'We launched with '+s.people+' field '+(s.people===1?'rep':'reps')+' and ordered '+n(s.order)+' cases.',
   goal:'Show me what the extra cases would earn, next to what it’d cost to sell them.',
   probe:'What stopped you from shipping more on that order?',bridge:'What are you weighing up for the next launch?',
   reasoning:'Falling short can come from people, stock or demand. Check each one. There may be no finance software problem here.',
   math:n(unfilled)+' unfilled cases × ($12 less $5) = '+d(unfilled*7)+' of gross profit at most, before any extra costs. A $2,400 rep has to sell 343 more cases at $7 to pay for themselves.',
   move:'Have Sales and Operations compare what they can handle with what buyers want. Leave Ramp out of it until you find a spending problem it can fix.',
   close:'Can Sales and Operations meet with Finance on Friday? We’ll compare orders, available stock and rep capacity before you decide on another hire.',
   boundaries:'Cases they couldn’t ship aren’t sales they’ve lost for sure.',
   days:[1,3,7,14,18,20,26],tour:'cash',terms:'Gross profit',records:[['Requested',n(800+s.demand)],['Delivered',n(units)],['On hand',n(a.stock/5)],['Capacity',n(cap)]]
  });
  return packet
 }

 const types=[
 ['receipts','Receipts','What was missing when you opened the charge?','What decision was waiting on that proof?','240 charges × 5 minutes = 20 staff hours. Only the part you remove can go to something else.','The charge was there. The receipt was what held it up. Ask how new reps learn to send one in.','Could a field lead and Accounting trace ten receipts on Tuesday? We’ll measure how many still need chasing.','card','Receipt'],
 ['coding','Department defaults','Which department was on the charge before it went to the ledger?','What did you decide off that first report?','85 corrections × 4 minutes = 340 minutes, or 5 hours and 40 minutes. Moving a cost between departments doesn’t change total profit.','Check where it started and where it landed. A department can be a real one and still be the wrong one.','Could Marketing and Accounting compare a Sales charge and a campaign charge on Tuesday, before anyone changes the default?','coding','Department'],
 ['approvals','Bill approvals','Where did the bill sit while everyone was waiting?','What did that wait do to the next shipment?','12 bills × 10 minutes = 2 hours of work. Five days of waiting is something else.','Compare the day it was approved with the day it was paid. Paying faster can’t fix a bill that’s stuck in an old inbox.','Can AP bring a delayed invoice and the current approval route on Wednesday? We’ll check who covers for whom.','bill','Approval routing'],
 ['commit','Purchasing','When did Finance first see it?','What could you still change by the time you saw the invoice?','Four contracts worth $48,000 were seen too late. Nobody knows how much could have been avoided.','Find the last moment it could still change. If the price was set when they signed, reviewing the invoice faster won’t help.','Could Procurement and Marketing bring a signed proposal on Thursday? We’ll trace when a request should enter review.','stock','Commitment'],
 ['sync','Rejected entries','What did NetSuite return when you tried to post one?','What were you using while that entry was missing?','36 rejected entries × 10 minutes = 6 hours. 36 out of 900 entries is 4%.','A charge NetSuite refused is different from one that went in wrong. Check that it isn’t already in the books before you try again.','Could Accounting and the systems administrator trace one failed entry on Tuesday? We’ll verify it posts once.','sync','Sync']
 ];
 const twins=types.map(([id,label,probe,bridge,math,reasoning,close,tour,terms])=>{
   const f=caseNotes.data[id],c=fcase(id);
   return {...f,topic:label,intro:opening,key:id,probe,bridge,math,reasoning,close,tour,terms,move:c.action+' '+c.why,boundaries:f.challenge}
 });
 twins.push({
   key:'adoption',id:'repay',topic:'Adoption',intro:opening,title:'Employees are bypassing an existing process',
   signal:'Our AP specialist retypes expense claims from email into a system we already have.',
   example:'A new rep emailed us a hotel bill. On the same trip, someone who’s been here longer just used the form.',
   cause:'Our onboarding handout still gives the old email address. New hires never see the form.',
   contrast:'We tried the form with someone who’s been here a while, and it worked. Nobody’s missing access.',
   scale:'Eight of ten new reps emailed their claims last month. AP spent about fifteen minutes retyping each one.',
   impact:'The new hires waited longer to get paid back. I had to ask the field lead to explain it to the team.',
   owner:'The field lead runs onboarding. AP can see how each claim came in.',
   tried:'We reminded AP to check the inbox twice a day. That made replies faster, but people kept emailing.',
   goal:'I want a new rep’s first claim to land in the right place without anyone moving it.',
   probe:'Did experienced reps have the same problem with the form?',bridge:'What did that do to the people waiting for their money?',
   reasoning:'Compare someone it works for with someone it doesn’t. The difference can be what they were told on day one.',
   math:'8 claims × 15 minutes = 2 hours of typing it in again. That’s one group of new hires, so it’s a small sample.',
   move:'Fix the handout, then watch a new rep send in one claim. See how the next group does before you add any software.',
   close:'Can AP and the field lead walk through the next hire’s first claim on Friday? We’ll verify where it lands.',
   boundaries:'The form works. Another tool won’t fix an old handout.',tour:'expense',terms:'Reimbursement'
 },{
   key:'physical',id:null,topic:'Inventory counts',title:'An inventory count outside the spend workflow',intro:opening,
   signal:'We spend hours at month end comparing the warehouse count with our records.',
   example:'The order, the bill and the count all said 600 cases. A week later the shelf had 580.',
   cause:'Operations moved 20 cases to our second site and didn’t write it down. They turned up in the count there.',
   contrast:'The bill was right, we paid the right amount, and everything had arrived. The cases moved after that.',
   scale:'Three of those last month, about two hours each. We found all 20 cases.',
   impact:'I held off on a reorder until we knew which site had the stock. Nothing was written off.',
   owner:'The warehouse supervisors run the moves. We match the two counts.',
   tried:'We checked every supplier bill again. They all matched.',
   goal:'I need to know what each site really has before I reorder.',
   probe:'When did the count first disagree?',bridge:'What had to wait until the two sites agreed?',
   reasoning:'Ask when the two numbers last agreed. A spending tool can’t fix a case that moved after it was counted.',
   math:'3 moves × 2 hours = 6 hours of looking. Nobody lost 20 cases. They lost track of them.',
   move:'Ask Operations to follow one move between sites with whoever runs the stock system. Leave buying alone unless you find something else.',
   close:'Can the warehouse supervisors and Accounting compare both site logs for one transfer on Wednesday?',
   boundaries:'This one sits outside the spending software. It’s fine to say nothing in Ramp needs to change.',terms:'Reconciliation'
 });
 return {sample,plain,company,twins,available,opening}
})();
