// One April, many views. Every amount, date and consequence is replayed from the decisions passed in.
// Pass the learner's own choices or a worked example. This file never reads or writes saved progress.
const evidence=(()=>{
 const M=aprilModel,{money:d,count:q}=M;
 const upto=(picks,day)=>M.replay(picks.slice(0,day));
 const apr=n=>'April '+n;
 const words=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]||String(n);
 const plural=(n,one,many=one+'s')=>words(n)+' '+(n===1?one:many);
 const upper=t=>t[0].toUpperCase()+t.slice(1);
 const arrival=s=>s.rush?13:18;

 // What was open, for how long and how much work it took. Waiting is counted in days and work in minutes.
 const waits={
  proof:['Display receipt','Waiting for the rep’s email','emp'],
  bill:['Invoice 882','Waiting for a truck','wh'],
  coding:['Ads filed under Sales','Waiting for someone to check','am'],
  claim:['The rep’s $180','Waiting for the pay run','rep'],
  match:['Customer deposit','Waiting to be matched','ar'],
  accrual:['Creative charge','Waiting for approval','ctrl']
 };
 const chores={16:['Fix the department','am'],22:['Match the deposit','ar'],23:['Find someone to approve invoice 882','ap'],27:['Track down the receipt','am'],29:['Get the late charge approved','am'],30:['Fix the department at close','am']};
 function behind(picks){
  const s=M.start(),found={},work=[];let spent=0;
  picks.forEach((pick,i)=>{
   M.apply(s,pick);const day=i+1;
   for(const k of Object.keys(s.open))if(waits[k])found[k]??={key:k,label:waits[k][0],why:waits[k][1],role:waits[k][2],from:day,to:null};
   for(const w of Object.values(found))if(w.to===null&&!s.open[w.key])w.to=day;
   if(s.minutes>spent){work.push({day,minutes:s.minutes-spent,label:chores[day][0],role:chores[day][1]});spent=s.minutes}
  });
  const open=Object.values(found).map(w=>({...w,days:(w.to??picks.length)-w.from})).filter(w=>w.days>0).sort((a,b)=>b.days-a.days||a.from-b.from);
  return {open,work,minutes:spent,longest:open[0]||null,closed:s.closed}
 }

 // Earlier choices that explain what just happened on the last day played.
 function echoes(picks){
  const day=picks.length,s=M.replay(picks),out=[],a=s.a;
  const because=(from,text,good=false)=>out.push({from:[].concat(from),text,good});
  const wrong=s.history.some(h=>h.day===11&&h.entries.some(e=>e.dr==='wrong'));
  if(day===6)s.training?because(5,'You showed the rep how to forward a receipt. This one arrived with the charge.',true):because(5,'You sent a reminder instead of showing the rep how. This receipt is still in an inbox.');
  if(day===10)because(3,'You ordered '+q(s.order)+' cases. That leaves '+d((s.order-600)*5)+' of this bill with no proof of delivery yet.');
  if(day===11){
   s.scoped?because(2,'The launch fund put this charge in Marketing.',true):because(2,'You reused the field card, so it filled in Sales.');
   s.limit?because(8,'The limit stopped the agency at '+d(s.adPlan)+'.',true):because(8,'You left $600 of room on the card. The agency used it.');
  }
  if(day===13)because(10,s.rush?'You paid $400 to bring this truck forward.':'You chose standard shipping, so nothing arrived today.',!!s.rush);
  if(day===14){
   if(s.split)because(12,'You agreed on two shipments, so the buyer will wait for the other 200 cases.',true);
   else if(s.lost)because([10,12],'You waited for standard shipping and offered one shipment. The buyer found 200 cases somewhere else.');
   else because(10,'The truck you paid to bring forward covered the full order.',true);
  }
  if(day===16&&wrong)because(2,'The charge landed in Sales because of the card you chose.');
  if(day===18&&s.split)because(12,'You promised these 200 cases on April 12, and the buyer waited.',true);
  if(day===19){
   if(s.budgetError)because([2,16],'The report still left out '+d(s.adCost)+' of ads. The card filed them under Sales, and you left the check for month end.');
   else if(wrong)because(16,'The report was right today because you fixed the department three days ago.',true);
   if(!s.limit)because(8,'The agency’s extra $600 had already used part of this budget.');
  }
  if(day===20){
   if(s.bottleneck==='Rep capacity')because(1,'One rep can handle 1,100 cases this month. That’s why '+q(s.demand-s.second)+' went unfilled.');
   if(s.bottleneck==='Inventory')because(3,'You ordered '+q(s.order)+' cases, and the shelf ran out before the reps did.');
   if(s.bottleneck==='Stock and staffing')because([1,3],'Stock and staffing ran out together. More of one alone wouldn’t have shipped another case.');
  }
  if(day===22&&s.history[21].after.minutes>s.history[21].before.minutes)because(21,'You left the deposit unmatched yesterday. Finding where it belonged took 15 minutes.');
  if(day===23)s.backup?because(4,'The backup you named approved it the same day.',true):because(4,'You kept a single reviewer, and they were out. Finding someone else took 90 minutes.');
  if(day===26&&s.wait)because(17,'You left the rep’s claim for this pay run. They waited 11 days for $180.');
  if(day===27)s.training?because(5,'Nobody had to chase this. The rep forwarded it on April 6.',true):because(5,'The rep never learned how to send it. Getting it took 45 minutes.');
  if(day===28)because(19,'This is the '+(s.creative===900?'shoot':'edit')+' you approved nine days ago. The work is done, and the charge still needs approval.');
  if(day===30&&s.history[29].entries.length)because([2,16],'This cost sat in Sales for 19 days. Moving it took 40 minutes and changed no totals.');
  return out
 }

 // The people who touched each record and what they could see that day.
 const trails={
  bill(p,s){
   const total=s.order*5,rest=s.order-600,matched=arrival(s),paid=p[23]===0?24:25,wait=matched-10;
   const rows=n=>{const x=upto(p,n);return [['Ordered',q(s.order)+' cases'],['Counted',x.delivered?q(x.delivered)+' cases':'None yet'],['Billed',n<10?'No bill yet':d(total)],['Approved',n<23?'No':'April 23'],['Paid',n<paid?'$0':d(total)]]};
   const status=n=>n<9?'Ordered':n<10?'Part received':n<matched?'On hold':n<23?'Matched':n<paid?'Approved':'Paid';
   const short=800-s.first;
   return {name:'Invoice 882',vendor:'Tea supplier',amount:total,owner:'Operations',source:'Supplier bill',caseId:'delivery',topic:'supply',tool:'buy',people:['buyer','wh','ap','sales','ctrl','treas','vp'],rows,status,stops:[
    [3,()=>['The order is a promise.',[['buyer',q(s.order)+' cases at $5 each.'],['vp',d(total)+' promised. Nothing spent yet.']],['Promised, not spent','No tea has arrived and no money has moved. The company has agreed to buy.'],'budget']],
    [9,()=>['One truck arrives.',[['wh','I counted 600 cases.'],['buyer',q(rest)+' cases are still to come.'],['am','$3,000 of tea is on the shelf. The bill will follow.']],['Tea on the shelf isn’t a cost yet','It’s something the company owns. It becomes a cost when it sells.'],'stock']],
    [10,()=>['The bill gets here first.',[['ap','The bill says '+q(s.order)+'. The count says 600.'],['wh','I’ve only seen one truck.'],['sales','A retailer wants 800 cases on April 14.']],['Three different numbers','The bill is '+d(total)+'. The count backs up $3,000. The other '+d(rest*5)+' has no proof yet. None of it is a saving.'],'exposure']],
    ...(s.rush?[[13,()=>['The rest arrives early.',[['wh','I counted '+q(rest)+' more cases today.'],['ap','The order, the count and the bill all say '+q(s.order)+'.'],['buyer','The faster truck cost $400.']],['Matched isn’t approved','Matching shows the goods arrived. Someone still has to say the bill can be paid.'],'matching']]]:[]),
    [14,()=>['The first retailer takes '+q(s.first)+' cases.',[['sales',s.split?'600 today. The other 200 go out on April 18, as agreed.':short?'The buyer wanted 800. They bought '+q(short)+' somewhere else.':'The buyer got all 800.'],['wh',q(s.first)+' cases left the building.'],['vp',d(s.first*12)+' in sales. No cash yet.']],['Selling turns tea into a cost',q(s.first)+' cases at $5 leave inventory and become cost of goods sold. The buyer still has to pay.'],'revenue']],
    ...(!s.rush?[[18,()=>['The rest arrives and the numbers agree.',[['wh','I counted '+q(rest)+' more cases today.'],['ap','The order, the count and the bill all say '+q(s.order)+'.']],['Matched isn’t approved','Matching shows the goods arrived. Someone still has to say the bill can be paid.'],'matching']]]:[]),
    [23,()=>['Someone has to say yes.',[['ap',s.backup?'The backup approved it the same day.':'Our reviewer was out. It took me 90 minutes to find someone who could approve it.'],['ctrl',s.backup?'I named that backup on April 4.':'I had to find a substitute.'],['vp','We owe '+d(total)+'. It’s due April 25.']],s.backup?['Approved isn’t paid','The company now owes the supplier '+d(total)+'. No money has left the bank.']:['Waiting isn’t work','The truck took '+plural(wait,'day')+'. Finding an approver took 90 minutes. Those need two different fixes.'],s.backup?'reconcile':'time']],
    [paid,()=>['The money leaves.',[['treas',d(total)+' left the bank.'],['ap','Invoice 882 is paid. It was due April 25.'],['vp','Cash went down. Profit didn’t.']],['Paying isn’t a second cost','The tea was already in the books. Paying clears what the company owed.'],'accrual']],
    [30,()=>['The report looks clean.',[['vp','The supplier was paid on time.'],['ctrl','Nothing on this order is open.'],['sales',short&&!s.split?'The report doesn’t show the '+q(short)+' cases we didn’t ship.':'The first retailer got what we promised.']],['What a clean close hides','The books don’t show '+plural(wait,'day')+' of waiting'+(s.backup?'':(short&&!s.split?', ':' or ')+'90 minutes of chasing')+(short&&!s.split?' or a retailer who came up short':'')+'.'],'time']]
   ]}
  },
  ads(p,s){
   const wrong=!s.scoped,fixed=wrong?(s.budgetError?30:16):11,plan=s.adPlan+900,shown=n=>{const x=upto(p,n);return plan-x.a.ads-x.a.creative},left=n=>plan-s.adCost-(n>19?s.creative:0);
   const signed=v=>v<0?d(-v)+' over':d(v);
   const rows=n=>[['Planned for ads',n<7?'Not set yet':d(s.adPlan)],['Charged',n<11?'Nothing yet':d(s.adCost)],['Department',n<11?(wrong?'Sales, by default':'Marketing, by default'):n<fixed?'Sales':'Marketing'],['Marketing’s report shows',n<11?(n<7?'No plan yet':d(plan)+' left'):signed(shown(n))+(shown(n)<0?'':' left')],['Really left',n<7?'No plan yet':n<11?d(plan)+' left':signed(left(n))+(left(n)<0?'':' left')]];
   const status=n=>n<11?'Not charged yet':n<fixed?'Posted to Sales':'Posted to Marketing';
   const over=left(30);
   return {name:'Field Media',vendor:'Ad agency',amount:s.adCost||s.adPlan,owner:'Marketing',source:'Company card',caseId:wrong?'coding':s.limit?'visibility':'overspend',topic:'media',tool:wrong?'coding':'cards',people:['rep','mkt','am','ctrl','vp'],rows,status,stops:[
    [2,()=>['A card setting picks the team.',[['rep','I buy the ads. Marketing owns the campaign.'],['mkt','It comes out of my budget.'],['am','This card fills in '+(wrong?'Sales':'Marketing')+' unless someone changes it.']],['A default is a guess','The person holding the card works in Field Sales. The purchase can belong to another team.'],'coding']],
    [8,()=>['The plan and the limit can differ.',[['mkt','We planned '+d(s.adPlan)+' for ads.'],['vp',s.limit?'The agency can charge '+d(s.adPlan)+' and no more.':'I left $600 of room in case traffic spikes.']],['A plan isn’t a limit','A budget says what you meant to spend. A limit decides what can go through.'],'budget']],
    [11,()=>['The charge posts.',[['rep','I bought these ads for Marketing.'],['am',d(s.adCost)+' posted to '+(wrong?'Sales':'Marketing')+'. NetSuite accepted it.'],['mkt',wrong?'My report hasn’t moved.':'I can see the ads in my report.']],wrong?['Accepted isn’t the same as right','NetSuite checked that Sales is a real department. It can’t know the ads were for Marketing.']:['Right team, first time','The purchase and the department agree. Accounting still checks the odd ones.'],'coding']],
    [16,()=>[wrong?(s.budgetError?'The check gets put off.':'Accounting fixes it early.'):'The report is already right.',wrong?(s.budgetError?[['am','I’ll correct it at month end.'],['mkt','My report still shows '+d(plan)+' left.'],['sales','Why did my team’s ad spending jump?']]:[['am','I moved '+d(s.adCost)+' to Marketing. It took 20 minutes.'],['mkt','Now I can see '+d(plan-s.adCost)+' left.']]):[['am','The department matches the purpose.'],['mkt','I can see '+d(plan-s.adCost)+' left.']],wrong?(s.budgetError?['Nothing looks broken','The next person to read this report won’t know a charge is missing.']:['Same money, right team','Company spending didn’t change. The next decision will start from the real number.']):['Nothing to fix here','The setup worked. A good customer review can stop at that.'],'coding']],
    [19,()=>['Marketing asks for '+d(s.creative||900)+'.',[['mkt','The report shows '+d(plan-upto(p,18).a.ads)+' left.'],['am',s.budgetError?'I can see the ads in Sales. Nobody has asked me yet.':'The report includes the ads.'],['vp',s.budgetError?'I’m deciding from the report.':'I know there’s '+d(plan-s.adCost)+' left.']],s.budgetError?['Which number was in the room?','The report said '+d(plan)+'. Really '+d(plan-s.adCost)+' was left. Ask what Finance would have done with the real number.']:['The right number still leaves a choice',over<0?'Finance could see this would go '+d(-over)+' over and approved it.':'Finance could see the real balance and stayed inside it.'],'coding']],
    [30,()=>[s.budgetError?'The department gets fixed.':'April closes.',s.budgetError?[['ctrl','I moved '+d(s.adCost)+' to Marketing before I signed.'],['vp','April’s total didn’t change.'],['mkt','Now my report is right.']]:[['ctrl','The departments agree with the records.'],['vp','The campaign finished '+(over<0?d(-over)+' over plan.':over?d(over)+' under plan.':'on plan.')]],s.budgetError?['The final report is right','It can’t tell you what Finance saw on April 19.']:['A clean result can be real','Not every campaign review ends with a problem.'],'coding']]
   ]}
  },
  creative(p,s){
   const shoot=s.creative===900,what=shoot?'shoot':'edit',v=d(s.creative);
   const rows=n=>[['Approved',v],['Work delivered',n<28?'Not yet':'April 28'],['On the card',n<28?'Nothing yet':v],['In the books',n<29?'$0':v+(s.accrued?', as an accrual':'')],['Paid','Not until May']];
   const status=n=>n<28?'Promised':n<29?'Waiting for approval':s.accrued?'Recorded in April':'Posted';
   return {name:shoot?'Photo shoot':'Footage edit',vendor:'Creative agency',amount:s.creative,owner:'Marketing',source:'Company card',caseId:'cutoff',topic:'period',tool:'accrual',people:['mkt','vp','am','ctrl','treas'],rows,status,stops:[
    [19,()=>['Finance says yes.',[['mkt','I can book the agency.'],['vp',v+' promised for the '+what+'.'],['am','There’s nothing to record yet.']],['A yes isn’t a cost yet','The company has promised to spend. The cost counts when the work is done.'],'budget']],
    [28,()=>['The work arrives.',[['mkt',shoot?'The photos are in.':'The new edit is in.'],['am','The card shows '+v+'. The books don’t.']],['Reconciling finds the gap','Comparing the card with the books shows one charge is missing. It doesn’t approve the charge.'],'reconcile']],
    [29,()=>['April carries the cost.',[['ctrl','The work was done in April, so April gets the cost.'],['am',s.accrued?'I recorded it now. I’ll swap in the real charge in May.':'I got the charge approved today. It took 30 minutes.']],s.accrued?['Recorded isn’t paid','An accrual puts the cost in the right month. No money moves.']:['One cost, one entry','The real charge is in April. Adding an accrual too would count it twice.'],'accrual']],
    [30,()=>['May still has a job to do.',[s.accrued?['am','In May I reverse the '+v+' and post the real charge once.']:['am','Nothing left to reverse.'],['treas','The card gets paid in May.'],['vp','April’s profit includes it. April’s cash doesn’t.']],['Profit and cash moved apart','The cost belongs to April. The money leaves in May.'],'accrual']]
   ]}
  },
  displays(p,s){
   const rows=n=>[['Bought','$360 of displays'],['Receipt',s.training?'Attached':n<27?'Still in an inbox':'Attached'],['Department','Marketing'],['In the books',n<6?'$0':'$360']];
   const status=n=>n<6?'Not bought yet':s.training||n>=27?'Checked':'Receipt missing';
   return {name:'Display Works',vendor:'Display maker',amount:360,owner:'Marketing',source:'Company card',caseId:'receipts',topic:'people',tool:'expenses',people:['emp','am','ctrl','vp'],rows,status,stops:[
    [6,()=>['A rep buys displays.',[['emp','I used the company card. '+(s.training?'I forwarded the receipt.':'The receipt went to my email.')],['am',s.training?'The receipt came with the charge.':'I have the amount. I don’t have the receipt.']],['The charge isn’t the proof','The card shows who was paid and how much. The receipt shows what was bought.'],'matching']],
    [27,()=>[s.training?'There’s nothing to chase.':'The receipt turns up.',[['am',s.training?'It matched on April 6.':'It was in the rep’s email. It took us 45 minutes to get it.'],['ctrl','The $360 was already in the books.']],['Same cost, '+(s.training?'less':'more')+' work','The purchase was recorded on April 6 either way. Only the time spent on it changed.'],'time']]
   ]}
  },
  visit(p,s){
   const own=!!s.personal,back=!own?0:s.wait?26:17;
   const rows=n=>[['Trip cost','$180'],['Paid with',own?'The rep’s own card':'Company card'],['Owed to the rep',own&&n<back?'$180':'$0'],['In the books','$180']];
   const status=n=>own?n<back?'Rep is waiting':'Paid back':'On the company card';
   return {name:'Field visit',vendor:'Hotel',amount:180,owner:'Field Sales',source:own?'Personal card':'Company card',caseId:own?'repay':'travel',topic:'people',tool:own?'repay':'travel',people:['rep','sales','am','vp'],rows,status,stops:[
    [15,()=>['A rep visits a buyer.',[['rep',own?'I paid with my own card.':'I used the company card.'],['am',own?'The company owes the rep $180.':'The company owes the card issuer $180.']],['One trip, one cost','It’s $180 of travel either way. What changes is who gets paid back.'],'accrual']],
    ...(own?[[back,()=>['The rep gets paid back.',[['rep',s.wait?'I waited 11 days for my $180.':'I got my $180 back in two days.'],['am','That clears what we owed.']],['Paying back isn’t a second trip','The cost was already in the books. This only moves cash.'],'accrual']]]:[[17,()=>['There’s nothing to claim.',[['rep','I don’t have anything to submit.'],['am','The charge is on the card statement.']],['No claim, no wait','A company card purchase never owes the employee anything.'],'accrual']]])
   ]}
  },
  deposit(p,s){
   const half=s.first*6,sale=s.first*12,late=p[20]===1,credit=s.credit||0;
   const rows=n=>[['Billed to the retailer',d(sale)],['Money in the bank',n<21?'$0':n<22?d(half):d(credit?sale-credit:half)],['Matched to the bill',n<21?'$0':n<22&&late?'$0':n<22?d(half):d(credit?sale-credit:half)],['The list says they owe',n<21?d(sale):n<22?d(late?sale:half):d(credit?0:half)]];
   const status=n=>n<21?'Waiting for payment':n<22&&late?'Not matched':n<22?'Half paid':credit?'Closed':'Half paid';
   return {name:'Retailer’s payment',vendor:'First retailer',amount:half,owner:'Accounts Receivable',source:'Bank deposit',caseId:'collections',topic:'growth',tool:'ar',people:['sales','ar','treas','am','vp'],rows,status,stops:[
    [14,()=>['You ship, then send a bill.',[['sales',q(s.first)+' cases delivered.'],['ar','They owe us '+d(sale)+'.'],['treas','Nothing in the bank yet.']],['A sale isn’t cash','The company earned '+d(sale)+' by delivering. The buyer pays later.'],'revenue']],
    [21,()=>['Money arrives.',[['treas',d(half)+' landed in the bank.'],['ar',late?'I don’t know which bill it’s for yet.':'It covers half of the April 14 bill.'],['vp',late?'Cash looks right. The list of who owes us doesn’t.':'Cash went up and what they owe went down.']],late?['Right cash, wrong list','The money is real. Until it’s matched, a paid customer can still get a reminder.']:['Matching a payment earns nothing new','The sale already counted on April 14. This is the money for it.'],'revenue']],
    [22,()=>[credit?'They pay the rest early.':'The rest can wait.',[['ar',credit?'They paid the rest today and we gave up $120.':'They still owe '+d(half)+'. It’s due in May.'],['vp',credit?'The cash came sooner. It cost us $120.':'We keep the full price and wait for the money.']],credit?['Faster cash had a price','The $120 credit comes off sales. Decide whether getting paid early was worth it.']:['Waiting has no cost here','Nobody is late. The full amount is still coming.'],'revenue']]
   ]}
  }
 };
 const ids=Object.keys(trails),firstDay={bill:3,ads:2,creative:19,displays:6,visit:15,deposit:14};
 function trail(id,picks){
  if(!Object.hasOwn(trails,id)||picks.length<firstDay[id])return null;
  const s=M.replay(picks),t=trails[id](picks,s);
  // Later days stay unread, so an unfinished April never shows a result it hasn't reached.
  const stops=t.stops.filter(([n])=>n<=picks.length).sort((a,b)=>a[0]-b[0]).map(([day,make],i,all)=>{
   const [head,sees,why,pair]=make();
   const h=upto(picks,day).history.at(-1),own={bill:['stock','goods','ap','cash','cost','ar','revenue'],ads:['ads','wrong','card'],creative:['creative','owed','card'],displays:['supplies','card'],visit:['travel','employee','card','cash'],deposit:['cash','ar','deposit','revenue','cost','stock']}[id];
   const rows=t.rows(day),before=i?t.rows(all[i-1][0]):null;
   const entries=h.entries.filter(e=>own.includes(e.dr)&&own.includes(e.cr)).filter(e=>id!=='bill'||day!==30).map(({dr,cr,value})=>({dr,cr,value}));
   return {day,head,sees,why:{title:why[0],text:why[1]},pair,rows:rows.map(([k,v],j)=>[k,v,!!before&&before[j][1]!==v]),status:t.status(day),entries}
  });
  return {id,...t,stops,rows:undefined,status:t.status(Math.min(picks.length,30)),last:stops.at(-1).day}
 }
 const records=picks=>ids.map(id=>trail(id,picks)).filter(Boolean).map(({id,name,vendor,amount,owner,source,status,caseId,topic,tool,people,stops})=>({id,name,vendor,amount,owner,source,status,caseId,topic,tool,people,day:id==='ads'?Math.min(11,picks.length):id==='bill'?Math.min(10,picks.length):id==='deposit'?Math.min(21,picks.length):stops[0].day}));

 // One line on what a role can see at the end of a day, and one on what that view leaves out.
 // A day still waiting for a decision uses the balances from the night before.
 function view(role,picks,day=picks.length){
  const n=Math.max(1,Math.min(day,picks.length+1,30)),s=upto(picks,n),a=s.a,m=M.amounts(s),plan=s.adPlan+900,rest=s.order-s.delivered,total=s.order*5;
  const hidden=a.wrong>0,shown=plan-a.ads-a.creative,billed=n>=10&&s.order,paid=billed&&n>=23&&!a.ap;
  const money=v=>v<0?d(-v)+' over plan':d(v)+' left';
  const nothing=['Nothing from this month has reached this desk.','Ask whether this problem touches them at all.'];
  return ({
   mkt:()=>s.adPlan?['The campaign report shows '+money(shown)+'.',hidden?'It leaves out '+d(a.wrong)+' of ads filed under Sales.':n>=11?'The report includes the ads.':'Nothing has been charged yet.']:['A launch to plan and no budget set yet.','What the ads will cost.'],
   am:()=>[a.card?'Card charges in the books come to '+d(a.card)+'.':'No card charges yet.',hidden?'The ads are filed under Sales, and nobody has said who used the report.':s.open.accrual?'One charge is on the card and missing from the books.':s.open.proof?'One receipt is still missing.':'Which numbers other teams are deciding from.'],
   ctrl:()=>[Object.keys(s.open).length?upper(plural(Object.keys(s.open).length,'thing'))+' still open before signing.':'Nothing open right now.','Why each choice was made. The records only show what happened.'],
   vp:()=>[(s.adPlan?'The campaign report shows '+money(shown)+'. ':'')+'The bank has '+d(a.cash)+'.',hidden?'The report is missing '+d(a.wrong)+' of ads.':m.minutes?'The team has spent '+m.minutes+' extra minutes on follow up.':'How much work sits behind the numbers.'],
   cfo:()=>['Profit so far is '+d(m.profit)+' and the bank has '+d(a.cash)+'.','Which problems will repeat next month.'],
   treas:()=>['The bank has '+d(a.cash)+'.',billed&&!paid?d(total)+' for tea still has to be paid by April 25.':'Payroll and the card still have to be paid.'],
   ap:()=>billed?[paid?'Invoice 882 is paid.':a.ap?'Invoice 882 is approved and due April 25.':rest?'A bill for '+q(s.order)+' cases and a count of '+q(s.delivered)+'.':'The order, the count and the bill agree.',rest?'Where the other '+q(rest)+' cases are.':paid?'What the wait meant for Sales.':'Who can approve it if the reviewer is out.']:['No supplier bill yet.','When the bill will arrive.'],
   wh:()=>[s.delivered?q(s.delivered)+' cases counted in. '+q(a.stock/5)+' on the shelf.':'No trucks yet.',rest&&s.order?'What Sales has promised, and when the other '+q(rest)+' cases will land.':'What each buyer has been promised.'],
   buyer:()=>s.order?['Order 104 is for '+q(s.order)+' cases. '+(rest?q(rest)+' are still to come.':'All of them arrived.'),'What Sales has promised the buyers.']:['No order placed yet.','How much the launch will sell.'],
   sales:()=>[s.first?q(s.sold)+' cases delivered this month.':n>=12?'A buyer wants 800 cases on April 14.':s.people+(s.people===1?' rep':' reps')+' ready to sell.',hidden?'Why the team’s ad spending jumped by '+d(a.wrong)+'.':rest&&s.order?'Whether the next truck will be on time.':'Whether another rep would pay for themselves.'],
   rep:()=>[a.employee?'I’m still out $180 of my own money.':n>=15?'My trip is settled.':'Buyers to visit.',a.employee?'When the money is coming back.':'Whose budget my purchases land in.'],
   emp:()=>[n<6?'No purchases yet.':s.open.proof?'The display receipt is in my email.':'My receipt is attached.',s.open.proof?'That Accounting is waiting for it.':'How Accounting codes what I buy.'],
   ar:()=>[a.ar?'Buyers owe '+d(a.ar)+'.':'No customer bills open.',a.deposit?'Which bill a '+d(a.deposit)+' deposit was meant to cover.':'Which buyers will pay early.']
  }[role]||(()=>nothing))()
 }

 // The conversations a closed April gives you, most useful first. Quiet topics stay in the list.
 function threads(picks){
  if(picks.length!==30)return [];
  const s=M.replay(picks),packets=fieldCases.company(picks),back=behind(picks),gap=s.adCost+s.creative-s.adPlan-900,chase=back.work.filter(w=>[23,27].includes(w.day)).reduce((n,w)=>n+w.minutes,0),short=800-s.first-(s.split?200:0);
  const say={
   media:s.budgetError?[5,'Finance approved '+d(s.creative)+' while the report was missing '+d(s.adCost)+' of ads.',[2,16,19]]:gap>0?[3,'The campaign went '+d(gap)+' over, and Finance could see it coming.',[8,19]]:!s.scoped?[1,'Accounting caught a wrong department before anyone used the report.',[2,16]]:[0,'The campaign report was right when it mattered.',[2,8,19]],
   supply:short>0?[4,'The first retailer got '+q(s.first)+' of the 800 cases it wanted.',[10,12,14]]:s.rush?[2,'You paid $400 to bring a truck forward.',[10,13]]:[1,'You held a bill for '+plural(arrival(s)-10,'day')+' and kept the promise to the retailer.',[10,12,18]],
   people:chase?[2+(chase>90),'The books closed on time. Behind that were '+chase+' minutes of chasing.',[4,5,23,27].filter(n=>n===4||n===23?!s.backup:!s.training)]:[0,'Receipts and approvals needed no chasing.',[4,5]],
   period:s.accrued?[1.5,'One April cost was recorded before the real charge posted.',[28,29]]:[1,'A late charge took 30 minutes to get into April.',[28,29]],
   growth:s.lost?[2.5,q(s.lost)+' requested cases went unfilled.',[1,3,20]]:[0,'You filled every order.',[1,3,20]]
  };
  return packets.map(c=>({key:c.key,topic:c.topic,weight:say[c.key][0],what:say[c.key][1],days:say[c.key][2],speaker:c.key==='media'||c.key==='growth'||c.key==='supply'?'vp':'am',line:c.intro[c.key==='people'||c.key==='period'?1:0]})).sort((x,y)=>y.weight-x.weight)
 }
 return {behind,echoes,trail,records,view,threads,ids,words,plural,apr,roles:id=>trails[id]&&trail(id,fieldCases.sample).people}
})();
