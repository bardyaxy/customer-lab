// Fixed scenario evidence is read from briefs.js. Only the final sensitivity test varies.
const financeCoach=(()=>{
 const book={};
 const item=(id,a,b,right,trap,why,ask,sensitivity,unit,base)=>book[id]={a,b,right,trap,why,ask,sensitivity,unit,base};
 const pct=(a,b,label='What share of the total needed attention?')=>[label,a/b*100,'%',a+' ÷ '+b+' × 100'];
 const hours=(a,b,label='How many hours of active work did that take?')=>[label,a*b/60,'hours',a+' × '+b+' minutes ÷ 60'];
 const cost=(q,a,f)=>[q,a,'USD',f];
 const time='If a pilot removes P% of that work, how many staff hours would it free in the same period?';
 item('receipts',pct(240,1200),hours(240,5),
 'We have a time estimate. We need an actual labor cost and a change in spending to claim cash savings.',
 'The team could cut its payroll by the same percentage as the missing receipts.',
 'A single month tells us how much active work occurred. Even if that work disappears, a salaried team may simply take on other tasks.',
 'What would you do with that time at close?',time,'hours',20);
 item('coding',pct(85,420,'What percentage of Marketing charges needed correction?'),hours(85,4),
 'The estimate covers Marketing corrections. Other departments need their own baseline.',
 'Use the same correction rate for every department because the company shares one ledger.',
 'These charges all came from Marketing. Another team may have different defaults and a very different error rate.',
 'What did you have to change after seeing the corrected campaign totals?',time,'hours',340/60);
 item('sync',pct(36,900,'What percentage of entries failed?'),hours(36,10),
 'The team spent time investigating. We still need to learn whether the report was delayed.',
 'The investigation delayed the close by exactly the number of hours the team spent on it.',
 'People may work in parallel. Staff hours only extend the reporting deadline if critical work was blocked.',
 'Who was waiting for that report?',time,'hours',6);
 item('cutoff',cost('What was the average value of an adjusted expense?',500,'$14,000 ÷ 28'),cost('If all $14,000 simply moves from March to April, how much does total expense across both months change?',0,'$14,000 moved out and $14,000 moved in'),
 'The monthly profit figures may change even though the total expense stays the same.',
 'The business lost $14,000 in cash by posting the expense one month late.',
 'Changing the period can distort the reported profitability of a launch. The correction alone says nothing about when cash moved.',
 'Which launch looked more profitable because the cost was recorded later?',
 'Suppose only P% of the original amount still needs correction next time. What amount would remain in the wrong month?', 'USD',14000);
 item('close',['How many total staff hours of extra work did the team report?',8,'hours','2 people × 4 hours'],hours(1,15,'How long did the actual signoff take in hours?'),
 'We know the extra effort. We need the pay arrangement and the cause of the weekend work to value it.',
 'A backup reviewer would save all eight hours of paid overtime on every monthly close.',
 'A short approval can hold up a large team. Ask which weekend tasks a backup would actually prevent before assigning savings.',
 'What work would have disappeared if a backup could have signed on Friday?',time.replace('that work','the extra weekend work'),'hours',8);
 item('rules',hours(140,3,'How many hours went into the initial meal reviews?'),pct(9,140,'What percentage of reviewed meals led to another conversation?'),
 'The time spent in the second conversations is still unknown.',
 'A second conversation took another three minutes because the first review did.',
 'The first review and a discussion with a manager are separate tasks. More discussion also doesn’t establish a policy violation.',
 'Which ones should always reach a person?',time.replace('that work','the initial review work'),'hours',7);
 item('overspend',cost('How much did actual spend exceed the approved plan?',3500,'$23,500 less $20,000'),pct(3500,20000,'What was the overage as a percentage of the plan?'),
 'We can describe the gap on this campaign and ask what part was avoidable.',
 'We can multiply this overage by twelve to estimate annual savings.',
 'One campaign isn’t a recurring monthly pattern. Some extra spend might also have produced sales that justified it.',
 'What didn’t happen because that money was spent?',
 'Suppose P% of the overage could have been prevented with no lost sales. What amount would have been avoided on this campaign?', 'USD',3500);
 item('commit',cost('What was the average value per unreviewed commitment?',12000,'$48,000 ÷ 4'),cost('Suppose all four were necessary at exactly the agreed price. How much purchase cost would prior approval alone have avoided?',0,'$48,000 actual less $48,000 necessary'),
 'The full amount went unreviewed. We need evidence of a price or scope change to value any savings.',
 'The business could have saved the entire amount by adding a review before signature.',
 'Unreviewed purchases may still be necessary. Ask what a reviewer could have changed while the agreement was open.',
 'Take the last proposal. Which terms could you still have changed before signature?',
 'Imagine a review could have reduced the total committed price by P%. What would the gross reduction have been for the quarter?', 'USD',48000);
 item('renewal',cost('What is the monthly equivalent of the renewed annual contract?',1000,'$12,000 ÷ 12'),['How many contracts need a decision this quarter, excluding the one already renewed?',6,'contracts','Six upcoming renewals'],
 'The next six contracts need individual values, terms and owners before we estimate avoidable spend.',
 'Six contracts must put another $72,000 at risk because the last renewal cost $12,000.',
 'Monthly equivalent cost tells us nothing about the billing schedule. We also can’t assume the other contracts cost the same or should be canceled.',
 'Which renewal would you actually cancel?',
 'If the next annual term of this same contract were discounted by P%, what would the annual price reduction be?', 'USD',12000);
 item('travel',pct(8,40,'What percentage of hotel bookings exceeded policy?'),cost('What was the total difference above policy last month?',600,'8 × $75'),
 'We need to know whether suitable rooms within policy were available at booking.',
 'A booking policy would guarantee the full $600 in monthly savings.',
 'A policy limit is a benchmark. A conference or a necessary location may leave no suitable lower priced option.',
 'What could the traveler have booked in that city at the time?',
 'If P% of that difference was avoidable without disrupting travel, what amount could have been avoided last month?', 'USD',600);
 item('visibility',['How many requests arrive per week?',8,'requests','4 teams × 2 requests'],hours(8,15,'How many hours a week does reporting take if each request needs its own report?'),
 'We should check for repeat requests answered with a single export.',
 'Each request necessarily creates a separate report and a separate delayed decision.',
 'Two teams could use the same export. Ask about unique reports and which decisions waited before projecting capacity.',
 'What did people do with the last report you built?',time.replace('that work','the modeled weekly reporting time'),'hours',2);
 item('approvals',pct(12,80,'What percentage of bills waited more than five days?'),hours(12,10,'How much active time went into chasing those delayed bills?'),
 'Late approval and late payment are different. We need due dates and any fees.',
 'All bills with approval delays incur late fees and count as overdue payments.',
 'Ten minutes of chasing can happen across several calendar days. Neither figure tells us the payment terms.',
 'What did suppliers do about the late ones?',time,'hours',2);
 item('delivery',pct(5,40,'What percentage of orders arrived in parts?'),['How many staff hours did AP and Receiving spend together, counting both people?',200/60,'hours','5 × (20 + 20) ÷ 60'],
 'Count both teams’ effort. We still need timestamps to estimate the elapsed delay.',
 'Combining both teams’ time tells us exactly how long the shipment was delayed.',
 'Each team spends 20 minutes per affected order. Their work may overlap, and a partial delivery doesn’t by itself prove an overpayment.',
 'When the last order arrived in parts, what payment or shipment actually had to wait?',time,'hours',200/60);
 item('entry',hours(300,6,'How many hours per month go into entry alone?'),['If the same workload repeated for 12 months, how many hours would entry take?',360,'hours','30 × 12 months'],
 'We know the entry effort. We still need review time and correction rates after automation.',
 'Eliminating manual entry would eliminate all invoice processing labor.',
 'The customer explicitly separated entry from review. Saving typing time can free capacity without eliminating a position.',
 'What would your team do first with the time?',time.replace('that work','entry work over the modeled year'),'hours',360);
 item('repay',pct(18,60,'What share of claims waited a week for review?'),hours(18,10,'Assume each delayed claim needed one chase. How many hours did chasing take?'),
 'We can estimate the work spent chasing. We don’t know the total time until repayment.',
 'A week to reach review means employees were paid exactly one week after submission.',
 'A claim still needs a decision and payment after review. Confirm how many times each employee had to follow up.',
 'How long does each step take from submission until the employee gets their money?',time,'hours',3);
 item('collections',hours(24,15,'How many hours went into investigating deposits?'),cost('If a $2,000 deposit is already in the bank, how much new cash arrives when it is matched to an invoice?',0,'$2,000 already received, no new payment'),
 'We need the deposit values and open invoice records to measure the forecast error.',
 'Matching an invoice brings in new cash equal to the full invoice value.',
 'Matching updates which invoices are outstanding. Counting an existing deposit again can inflate expected collections.',
 'Which of those deposits still appeared as future cash in your forecast?',time.replace('that work','the deposit investigation work'),'hours',6);
 item('funding',hours(8,15,'How many staff hours do transfers require each month?'),['If volume is constant for a year, how many transfers does Treasury arrange?',96,'transfers','8 × 12 months'],
 'The time is modest. A missed funding deadline might matter more than labor cost.',
 'The transfer amount is a cost saving whenever a transfer runs automatically.',
 'Moving cash between company accounts doesn’t produce income. The issue may be whether a supplier can be paid on time.',
 'What happened the last time the payment account was funded late?',time.replace('that work','the monthly transfer work'),'hours',2);

 // Explain each case in terms of the underlying work before any optional exercises.
 const lessons={};
 function teach(k,title,story,a,b,lever,decision){lessons[k]={title,story,a,b,lever,decision}}
 teach('receipts','Why a five minute task eats up 20 hours',
 'Your card shows a charge from a store. It can’t tell Accounting whether you bought samples for a customer or supplies for the office. That is why someone has to track down the receipt.',
 'Start with every charge. Divide the 240 that needed a chase by all 1,200. That gives 0.20, or one in five. Multiplying by 100 turns that share into a percentage.',
 'Only those 240 take extra time. Five minutes each adds up to 1,200 minutes. Dividing by 60 gives the total time the team could have spent on something else.',
 'Receipt chases prevented','With the evidence in place, Finance could know the true cost of an event earlier. Check whether that is what actually held up the next approval.');
 teach('coding','The right total can still drive the wrong decision',
 'Coding tells the books which department or type of expense owns a charge. Move a booth cost from Sales to Marketing and the company total stays the same, but both teams see a different budget balance.',
 'Use the 420 Marketing charges as the comparison group. Dividing corrections by all Marketing charges gives the share that needed fixing. Multiply by 100 to read it as a percentage.',
 'Multiply only the 85 corrections by four minutes. That makes 340 minutes, or five hours and 40 minutes. Decimal hours are fractions of an hour.',
 'Corrections prevented','A wrong budget total can cause a good campaign to get paused. Fixing where the charge goes could matter more than the time spent correcting it.');
 teach('sync','Why an approved charge may be missing from the books',
 'Sync means copying a record from Ramp into the accounting system. If that system no longer accepts a department code, approval can succeed but the entry can still be missing from the ledger.',
 'Compare the 36 rejected entries with all 900 sent. This measures distinct entries that failed. A retry on the same entry shouldn’t be counted as a second problem.',
 'Each rejected entry took ten minutes of attention. That adds up to 360 minutes across the team. Divide by the 60 minutes in each hour.',
 'Investigations prevented','The VP may use a backup spreadsheet while the ledger is incomplete. Establish which decision depends on the corrected numbers.');
 teach('cutoff','Moving a cost changes the story a month tells',
 'A March launch creates a March cost even if the charge posts in April. An accrual is a temporary entry for an incurred cost. Accounting reverses it when appropriate so the final expense is counted once.',
 'Divide all dollars shifted by the count of expenses shifted. The result is an average per item. Individual charges may be larger or smaller.',
 'If a cost leaves one month and appears in the next, the two months together still contain it once. March profit may look too high and April profit too low.',
 'Share still posted in the wrong month','A launch that looks unusually profitable could attract a bigger budget. Recording its true cost can change that decision even when total cash doesn’t change.');
 teach('close','A fifteen minute approval can cost a weekend',
 'At close, Accounting finishes and checks the month’s books. A controller may need to sign off before the report goes out. Imagine everyone has finished their checks but the only authorized signer is away.',
 'Two people putting in four hours each consume eight staff hours in total. If they worked side by side, just four hours may have passed on the clock.',
 'Fifteen minutes is a quarter of an hour. Keep it separate. You don’t know whether the approval was part of the weekend work or happened later.',
 'Weekend work prevented','The team hit its deadline. The real question is whether an authorized backup would prevent another weekend of work while keeping the control in place.');
 teach('rules','A short review can hide a second job',
 'A manager approves a client dinner. Accounting still has to check how many people attended to verify the limit per guest. That extra check takes time even on a perfectly valid expense.',
 'All 140 meals needed a first review. Multiply by three minutes, then divide 420 minutes by 60 for hours.',
 'Only nine meals required another conversation. Divide by all 140 reviews to find that share. Counting conversations doesn’t tell you how long they took.',
 'Initial review work avoided','The goal is to make consistent decisions while reserving people’s attention for legitimate exceptions. Ask which reviews still need judgment.');
 teach('overspend','The budget gap is different from the entire bill',
 'A budget is a plan. A card limit controls what can actually be charged. An ad platform can keep spending beyond the campaign budget when the shared card has a higher limit.',
 'Start with what the vendor charged, then subtract the approved plan. Only the difference is above budget.',
 'Divide the extra amount by the original plan. The plan is the reference point because you want to know how much it was exceeded.',
 'Share of excess spend avoidable','A cap protects the next launch only if the team can limit this vendor without blocking other purchases. Ask whether those extra ads generated valuable orders.');
 teach('commit','Review the decision while there is still a choice',
 'Signing a proposal can commit the company to pay. If Finance first sees it when the invoice arrives, the team may be checking a bill it can no longer renegotiate.',
 'Divide the full commitment amount by four to describe the average size of each buying decision. It doesn’t tell you how much of each purchase was unnecessary.',
 'Suppose all four deals would have been approved unchanged. Comparing actual spend with that alternative gives zero purchasing savings. The benefit may be earlier visibility.',
 'Possible price reduction before signature','Find a concrete purchase where a reviewer could have changed the scope or terms. Use that evidence to estimate what a better approval process might do.');
 teach('renewal','Why a reminder on the billing date can be too late',
 'A contract may renew automatically unless the buyer gives notice in advance. Stopping a payment doesn’t undo the signed agreement. Someone needs to make the decision while there is still time.',
 'Divide a year’s price by twelve for a comparable monthly cost. The vendor might still collect the full amount on one day.',
 'The signed renewal is a past commitment. The six future decisions are still open. The cost of those six contracts hasn’t been provided.',
 'Possible discount on the next annual term','The team needs a verified notice date, an owner and usage data for each contract. One costly mistake doesn’t establish the value of the other six.');
 teach('travel','A policy limit isn’t a hotel quote',
 'A traveler books a room for more than the allowed rate. Finance can see the difference after checkout. To know whether it was avoidable, ask what suitable rooms were available at booking.',
 'Eight exceptions divided by 40 bookings means one in five exceeded the limit. The other 32 were within policy.',
 'Multiply the average difference by the eight affected bookings. Using all 40 would assign an overage to rooms that complied.',
 'Share of the price difference avoidable','Knowing the limit at booking might change the choice. A conference week with no available rooms under the cap would tell a different story.');
 teach('visibility','How one simple budget question turns into recurring work',
 'The campaign lead needs the remaining budget. Finance already has the number, but the lead can’t see it. Every fresh request triggers another export unless someone can reuse an existing report.',
 'Each of four teams asks twice per week. Multiply teams by requests per team to get the weekly queue.',
 'Assuming a unique report for each request, multiply eight by 15 minutes. That makes 120 minutes. Divide by 60 to get weekly hours.',
 'Reporting work avoided','A restricted budget view could remove routine requests. Check who needs access, what they may see and what approval is delayed while they wait.');
 teach('approvals','A five day delay isn’t five days of labor',
 'A supplier invoice can sit untouched for days in an old approval inbox. The person chasing it may only work on it for minutes. Each measure matters for a different reason.',
 'Divide the dozen bills waiting more than five days by all 80 bills. This measures the frequency of long waits.',
 'Multiply the 12 delayed bills by ten active minutes each. That is two hours of chasing even though the individual bills were waiting for days.',
 'Chasing work avoided','Faster routing may protect a shipment even if the labor benefit is small. Ask whether the supplier stopped delivery or charged a fee.');
 teach('delivery','Two teams can work on the same problem',
 'A purchase order says what you ordered. A warehouse receipt says what arrived. An invoice says what you were billed. A three way match compares those records before payment.',
 'Five of 40 orders arrived in parts. Divide the split deliveries by total orders to estimate how common these exceptions are.',
 'Accounts Payable and Receiving each spend 20 minutes. Add their effort before multiplying by five. The 200 minutes add up to three hours and 20 minutes.',
 'Time comparing records avoided','The bigger risk may be paying for stock still in transit. Find out who can confirm each quantity and when a partial payment is appropriate.');
 teach('entry','Typing invoices and checking them are different jobs',
 'A supplier sends a bill. Someone enters the amounts, another person checks them and a manager approves payment. Removing the typing step may still leave both checks.',
 'Multiply 300 invoices by six minutes to get 1,800 minutes of monthly entry work. Divide by 60 to express that time in hours.',
 'Multiply one month by twelve to model a year at constant volume. This is a projection. A seasonal brand may have months that look very different.',
 'Entry work avoided over the modeled year','Before promising avoided hiring, ask how labor changes with growth. The VP might prefer to put those hours into margin analysis.');
 teach('repay','The employee has already paid',
 'A reimbursement is money the company owes someone who paid a business expense personally. A claim can sit in an inbox for a week even when the company pays promptly after approval.',
 'Divide the 18 delayed claims by the 60 submitted. That tells you how frequently people waited a week to reach review.',
 'One chase on each delayed claim would take 180 minutes altogether. That is three staff hours. The number changes if some people follow up more than once.',
 'Chasing work prevented','Employees carrying costs on a personal card might postpone another customer visit. Separate time waiting for review from time until repayment.');
 teach('collections','A payment can arrive before the records catch up',
 'A customer sends one deposit covering several invoices. Cash application means identifying which bills it settles. Until that happens, an invoice may look overdue even with the money already in the bank.',
 'Each of the 24 deposits took 15 minutes to match. That makes 360 minutes or six hours of investigation.',
 'Imagine a $2,000 deposit already in the bank. Connecting it to an invoice reduces the unpaid balance. Recording the match doesn’t cause a second deposit.',
 'Investigation work prevented','An open invoice can be counted as future income even though its cash has arrived. Ask what the error did to the forecast and the customer relationship.');
 teach('funding','A company can have enough cash in the wrong place',
 'Treasury manages where cash sits. Accounts Payable needs the right account funded before it can pay a supplier. Moving money between company accounts changes its location without creating new revenue.',
 'Eight transfers at 15 minutes each total 120 minutes. Divide by 60 to get two hours per month.',
 'Eight transfers each month means 96 transfers over a full year if the rhythm stays constant. This counts events, not hours.',
 'Monthly transfer work avoided','Two hours may sound minor. Missing even one deadline could delay an important shipment. Ask about the last late run before estimating the business effect.');

 let id,stage,steps,errors,checked,selection,choices,assumption,learning=true,percent=50,paid=false;
 const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:2});
 const button=(a,name,cls='outline',attr='')=>`<button type="button" data-fin="${a}" class="${cls}" ${attr}>${name}</button>`;
 const line=(q)=>q[2].trim()==='USD'?'$'+num(q[1]):num(q[1])+(q[2].trim()==='%'?'%':' '+q[2]);
 const go=(nextId,repeat=false)=>{
   id=book[nextId]?nextId:'receipts';percent=50;paid=false;stage=0;errors=new Set();checked=false;selection=null;
   const d=book[id];assumption=random([10,20,25,30,40,50,60,75].filter(p=>!repeat||p!==assumption));
   steps=[d.a,d.b,null,[d.sensitivity.replace('P%',assumption+'%'),d.base*assumption/100,d.unit,num(d.base)+' × '+assumption+'%']];
   choices=shuffle([d.right,d.trap]);draw();
 };
 const numberField=step=>`<form id="fnForm"><label class="fnInput"><input required id="fnN" inputmode="decimal" maxlength="30" placeholder="Your answer" aria-label="Your answer in ${step[2]}" autocomplete="off"><b>${step[2]}</b></label><div class="buttonbar"><button class="lime">Check answer</button>${button('show','Show calculation','inline')}</div></form>`;
 const body=()=>{
   const d=book[id],step=steps[stage],done=stage===4;
   if(done)return `<div class="fnResult"><h2>${errors.size?'What to revisit':'You got all four on your first try'}</h2>
    ${errors.size?[...errors].map(i=>`<div><b>${['Baseline','Second calculation','Interpretation','What if'][i]}</b><p>${i===2?d.why:steps[i][0]+' '+steps[i][3]+' = '+line(steps[i])}</p></div>`).join(''):''}
    <h3>Try this with the VP of Finance</h3><p>“${d.ask}”</p><div class="buttonbar">${button('mix','New case','lime')}${button('retry','Try a new assumption')}${btn('case:'+id,'Explore case','inline')}</div></div>`;
   return `<div class="fnTop"><span>${['Baseline','Work through the numbers','Check the claim','What if'][stage]}</span><span>${stage+1} of 4</span></div>
    <div class="fnProgress">${steps.map((_,i)=>'<i class="'+(i<=stage?'on':'')+'"></i>').join('')}</div>
    <h2>${step?step[0]:'Which conclusion can you defend?'}</h2>
    ${step?'<p class="fnHint">'+(stage===3?'This is a hypothetical change. ':'')+'Round only your final answer to two decimal places if needed.</p>'+numberField(step):'<div class="fnList">'+choices.map((t,i)=>button('select'+i,t,'fnOption')).join('')+'</div>'}
    <div role="status" id="fnFeedback"></div>`;
 };
 const dollars=v=>'$'+num(v);
 function scenarioResult(){
    const d=book[id],val=d.base*percent/100,left=d.base-val;
    const fmt=d.unit==='USD'?dollars:v=>num(v)+' h';
    const labels=id==='cutoff'?['Still misplaced','Recorded correctly']:d.unit==='USD'?['Potentially avoided','Remaining amount']:['Time freed','Work remaining'];
    const hours=d.unit==='hours';
    const dollarNote={
      cutoff:'The same expense still belongs in the books once. Correcting the month changes the timing of reported profit.',
      renewal:'The discount applies to the next term only. The six other renewals need separate analysis.',
      commit:'This is the difference from the original signed amount. A lower price is only plausible if a reviewer could have acted in time.',
      overspend:'This assumes the team could prevent the excess charges without sacrificing profitable sales.',
      travel:'This assumes a suitable room at a lower rate was available when each traveler booked.'
    };
    return `<div class="fnSimulation"><div><span>${labels[0]}</span><b>${fmt(val)}</b></div><div><span>${labels[1]}</span><b>${fmt(left)}</b></div></div>
      <div class="fnMeter" aria-hidden="true"><i style="width:${percent}%"></i></div>
      <div class="fnEq">${fmt(d.base)} × ${percent}% ≈ ${fmt(val)}</div>
      ${hours?`<p>Assume the recovered time is worth <b>$50 an hour</b>. That’s <b>${dollars(val*50)}</b> of capacity. Does payroll fall?</p>
       <div class="fnPair">${button('salary','Fixed salary',!paid?'fnPick':'','aria-pressed="'+!paid+'"')}${button('hourly','Paid overtime',paid?'fnPick':'','aria-pressed="'+paid+'"')}</div>
       <p>${paid?'If every recovered hour replaces overtime paid at $50, gross overtime cost could fall by <b>'+dollars(val*50)+'</b>. Confirm this with Payroll.':'If everyone works their usual paid schedule, cash savings are <b>$0</b>. The team gets '+num(val)+' hours to spend on other priorities.'}</p>`:'<p>'+dollarNote[id]+'</p>'}`;
 }
 function lessonPanel(){
   const d=book[id],l=lessons[id],h=caseNotes.data[id];
   return `<div class="fnGrid fnIntro">
     <section class="fnEvidence"><div class="row">${avatar('am',40)}<div><h3>Senior Accounting Manager</h3><p>Fictional conversation</p></div></div>
      <blockquote>“${h.scale}”</blockquote></section>
     <section class="fnMeaning"><h2>${l.title}</h2><p>${l.story}</p></section></div>
    <h2 class="fnHeading">Work through the numbers</h2>
    <div class="fnWorked">${[d.a,d.b].map((s,i)=>`<article class="card"><h3>${s[0]}</h3><div class="fnEquation"><span>${s[3]}</span><strong>≈ ${line(s)}</strong></div><p>${i?l.b:l.a}</p></article>`).join('')}</div>
    <div class="fnGrid fnImplications"><section class="card fnModel"><div class="row"><span class="fnMini">${icon('chart',20)}</span><h2>Change the assumption</h2></div>
     <p>Try a different percentage. The customer hasn’t promised this result.</p>
     <label class="fnAssume" for="fnRange">${l.lever}<output id="fnPercent" for="fnRange">${percent}%</output></label>
     <input type="range" min="0" max="100" step="5" value="${percent}" id="fnRange">
     <div id="fnScenario" aria-live="polite">${scenarioResult()}</div></section>
     <section class="card fnDecision"><div class="row">${avatar('vp',38)}<h3>VP of Finance</h3></div><blockquote>“${h.impact}”</blockquote><p>${l.decision}</p>
      <div class="fnTrap"><h3>${icon('light',18)} What to watch for</h3><p>${d.why}</p></div>
      <h3>Ask the VP</h3><p class="fnAsk">“${d.ask}”</p></section></div>
     <div class="buttonbar">${button('quiz',icon('target',17)+'Try it yourself','lime')}${learnLink('impact',id,'Trace the impact','outline')}${learnLink('discovery',id,'Watch the call','outline')}${button('mix',icon('shuffle',16)+'Another lesson','inline')}</div>`
 }
 function draw(){
   studyGuide.mathPlace(id);
   const d=caseNotes.data[id];
   main.innerHTML=`<div class="wrap" id="fnLab">${studyGuide.topicNav()}<div class="pagetop"><div><h1>Money lessons</h1><p class="intro">Learn what the work costs, what might change and what to ask next.</p></div>${btn('calc:'+id,icon('chart',17)+'Calculator','outline')}</div>
     <div class="fnControls"><label>${icon(fcase(id).icon,18)}<select id="fnCase" aria-label="Practice case">${cases.map(c=>'<option value="'+c.id+'" '+(id===c.id?'selected':'')+'>'+c.name+'</option>').join('')}</select>${icon('chev',16)}</label>${button('mix',icon('shuffle',16)+'Mix cases','inline')}
     <div class="segments">${button('learn',icon('book',17)+'Lesson',learning?'selected':'','aria-pressed="'+learning+'"')}${button('quiz',icon('target',17)+'Try it yourself',learning?'':'selected','aria-pressed="'+!learning+'"')}</div></div>
     ${learning?lessonPanel():testPanel(d)}</div>`;
   if(learning)explainTerms();
 }
 function testPanel(d){
   return `
     <div class="fnGrid"><section class="fnEvidence"><div class="row">${avatar('am',40)}<div><h3>Senior Accounting Manager</h3><p>Fictional call evidence</p></div></div>
     <blockquote>“${d.scale}”</blockquote>
     ${stage>0?'<dl>'+steps.slice(0,stage).map((s,i)=>s?'<div><dt>'+s[3]+'</dt><dd>'+line(s)+'</dd></div>':'').join('')+'</dl>':''}
     ${stage===4?'<p><b>VP of Finance</b></p><blockquote>“'+d.impact+'”</blockquote>':''}</section>
     <section class="card fnTask">${body()}</section></div>
     <p class="fnNote">A revealed calculation counts as a retry. The final assumption is a practice estimate, separate from the original call.</p>`;
 }
 function answer(reveal=false){
   const d=book[id],step=steps[stage],fb=$('fnFeedback');
   if(checked||!fb)return;
   let ok;
   if(step){
     const el=$('fnN'),raw=el.value.trim().replace(step[2]==='USD'?/^\$\s*/:step[2].trim()==='%'?/\s*%$/:/^$/,'');
     if(!reveal&&!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$|^\.\d+$/.test(raw)){fb.textContent='Enter a number in the units shown.';el.focus();return}
     const val=Number(raw.replaceAll(',',''));
     ok=!reveal&&Math.abs(step[1]-val)<=.0050000001;
     if(!ok&&!reveal){
       errors.add(stage);const base=step[1];
       const hint=base>0&&Math.abs(val/60-base)<.01?'Convert minutes to hours by dividing by 60.':step[2].trim()==='%'&&Math.abs(val*100-base)<1?'Multiply the decimal by 100 to express it as a percentage.':id==='delivery'&&stage===1?'Include 20 minutes from each team for every split order.':'Set it up this way. '+step[3]+'.';
       fb.innerHTML='<b>Try again</b><p>'+hint+'</p>';el.focus();el.select();return
     }
     $('fnForm').hidden=true;
   }else{
     ok=choices[selection]===d.right;
     $('fnLab').querySelectorAll('.fnOption').forEach((el,i)=>{el.disabled=true;if(choices[i]===d.right)el.classList.add('fnGood');else if(i===selection)el.classList.add('fnWrong')})
   }
   if(!ok)errors.add(stage);checked=true;
   fb.innerHTML=`<h3>${ok?'Correct':step?'Worked answer':'Check that assumption'}</h3><p>${step?step[3]+' = '+line(step):d.why}</p>${button('next',stage===3?'Review case':'Continue','dark')}`;
   fb.querySelector('button').focus({preventScroll:true});fb.scrollIntoView({block:'nearest'});
   if(stage===3&&typeof studyRecord==='function')studyRecord('math',id,!errors.size)
 }
 document.addEventListener('input',e=>{
   if(e.target.id!=='fnRange')return;
   percent=Number(e.target.value);$('fnPercent').textContent=percent+'%';$('fnScenario').innerHTML=scenarioResult()
 });
 document.addEventListener('change',e=>{if(e.target.id==='fnCase')menus.pick(e.target,()=>{go(e.target.value);menus.back($('fnCase'))})});
 document.addEventListener('submit',e=>{if(e.target.id==='fnForm'){e.preventDefault();answer()}});
 document.addEventListener('click',e=>{
   const el=e.target.closest('#fnLab [data-fin]');if(!el)return;
   const action=el.dataset.fin;
   if(action==='salary'||action==='hourly'){paid=action==='hourly';$('fnScenario').innerHTML=scenarioResult();$('fnScenario').querySelector('.fnPick').focus({preventScroll:true});return}
   if(action==='learn'||action==='quiz'){learning=action==='learn';draw();main.scrollTop=0;return}
   if(action==='mix')go(random(cases.filter(c=>c.id!==id)).id);
   if(action==='retry')go(id,true);
   if(action==='show'){answer(true);return}
   if(action.startsWith('select')){selection=Number(action.slice(-1));answer();return}
   if(action==='next'&&checked){stage++;checked=false;draw()}
   if(stage===0)main.scrollTop=0;
   else $('fnLab').querySelector('.fnTask').scrollIntoView({block:'nearest'})
 });
 return {render(nextId){learning=true;go(nextId||current.id);main.scrollTop=0}}
})();
