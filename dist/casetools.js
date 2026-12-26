// The drawer runs its own copy of the ledger. Trying a different choice never commits it.
const caseTools=(()=>{
 const M=aprilModel, usd=M.money, n=M.count;
 let ctx,kind,topic,entity,scenario,stage,lang,alternate,focus,day,choice,form,stop,record,packet;
 const K=storyKit('ct');
 const ext=(act,txt)=>btn(act,txt,'ctDeep');
 const tag=t=>'<div class="ctTag">'+safe(t)+'</div>';
 const heading=(h,t)=>'<div class="ctIntro"><h3>'+safe(h)+'</h3><p>'+safe(t)+'</p></div>';
 const sw=(name,options,selected)=>'<div class="ctSw">'+options.map((txt,i)=>'<button type="button" data-ct="'+name+':'+i+'" aria-pressed="'+(selected===i)+'">'+safe(txt)+'</button>').join('')+'</div>';
 const rows=fields=>'<dl class="ctRows">'+fields.map(([a,b])=>'<div><dt>'+safe(a)+'</dt><dd>'+safe(b)+'</dd></div>').join('')+'</dl>';
 const note=(h,t)=>'<div class="ctNote">'+icon('light',19)+'<div><strong>'+safe(h)+'</strong><p>'+safe(t)+'</p></div></div>';
 const result=(value,label,formula,fields)=>'<div class="ctResult" aria-live="polite"><div><small>'+safe(label)+'</small><b>'+safe(value)+'</b><p>'+safe(formula)+'</p></div>'+rows(fields)+'</div>';
 const minutes=v=>v<60?v+' min':Math.floor(v/60)+' hr'+(v%60?' '+v%60+' min':'');
 const integer=v=>Number(String(v).replace(/[^0-9]/g,''))||0;
 const entries=items=>items.length?'<div class="ctEntries">'+items.map(([dr,cr,amount])=>rows([['Debit · '+dr,usd(amount)],['Credit · '+cr,usd(amount)]])).join('')+'</div>':'';
 const terms={
  media:['Department','Budget','Commitment'],supply:['Three way match','PO · Purchase order','Exposure'],period:['Accrual','Cutoff','Reversal'],growth:['Profit','Margin','Cost of goods sold'],people:['Capacity','Approval routing','Receipt'],physical:['Reconciliation','Inventory','ERP'],
  receipts:['Receipt','Exception','Audit trail'],coding:['Department','Coding','Expense category'],sync:['Sync','Mapping','Posting'],cutoff:['Cutoff','Accrual','Reversal'],close:['Month end close','Reconciliation','Overtime'],rules:['Exception','Receipt','Capacity'],overspend:['Fund','Budget','Virtual card'],commit:['Commitment','PO · Purchase order','Exposure'],renewal:['Notice window','Commitment','Vendor'],travel:['Exception','Receipt','Reimbursement'],visibility:['Budget','Actuals','Forecast'],approvals:['Approval routing','AP · Accounts payable','Settlement'],delivery:['Three way match','Inventory','Invoice'],entry:['Invoice capture','Invoice','AP · Accounts payable'],repay:['Reimbursement','Settlement','Cash flow'],collections:['Cash application','Remittance information','AR · Accounts receivable'],funding:['Cash flow','Settlement','Approval routing']
 };
 const daily=[null,'Capacity','Department','PO · Purchase order','Approval routing','Receipt','Cardholder','Budget','Fund','Inventory','Three way match','Actuals','Commitment','Inventory','Revenue','Reimbursement','Department','Settlement','Cost of goods sold','Commitment','Margin','Cash application','AR · Accounts receivable','AP · Accounts payable','Settlement','Reconciliation','Cash flow','Audit trail','Reconciliation','Accrual','Month end close'];
 function definitions(){
  const start=terms[scenario]||terms[entity.id];
  const names=[...new Set([day?daily[day.n]:null,...start].filter(Boolean))].slice(0,3);
  const name=names[focus],t=professor.term(name)||{},money=(t.who?.find(([r])=>['vp','cfo','treas'].includes(r))||t.who?.[1]||[])[1];
  const literal=lang&&t.fa?'<p dir="rtl" lang="fa">'+safe(t.fa)+'</p>':'<p>'+safe(t.simple||entity.desc)+'</p>';
  const example=day?.why||topic.example,interpret=day?.story||topic.reasoning||entity.why;
  const q=focus===0&&!day?[topic.probe||entity.ask,topic.bridge||entity.bridge]:[t.am||entity.ask,t.vp||entity.bridge];
  return tag('Choose a term')+sw('focus',names,focus)+'<div class="ctDefinition"><div><h3>'+safe(name)+'</h3>'+sw('lang',['English','فارسی'],lang)+'</div>'+literal+'</div>'+
   '<div class="ctPair"><div>'+tag(focus?'A familiar example':'In this case')+'<p>'+safe(focus?t.like||example:example)+'</p></div><div>'+tag(focus?'Why Finance cares':'What to notice')+'<p>'+safe(focus?money||interpret:interpret)+'</p></div></div>'+
   question(q)+mixups.fold(mixups.fits[scenario]||mixups.fits[entity.id])+ext('professor:'+name,'More about this word');
 }
 function question(q){
   return '<div class="ctQ">'+sw('role',['Ask Accounting','Ask Finance'],stage)+'<p aria-live="polite">“'+safe(q[stage])+'”</p></div>'
 }
 function ledger(){
  const branch=day.opts[choice],model=M.replay(ctx.choices.slice(0,day.n-1).concat(choice));
  const data=model.history[day.n-1],{before:a,after:b}=data;
  const delta=k=>usd(a[k])+' → '+usd(b[k]);
  return heading('April '+day.n+' · '+day.title,day.opts.length>1?'Try either decision here. Your saved month stays the same.':'Watch the balances move as this event happens.')+
   (day.opts.length>1?sw('choice',day.opts.map(o=>o.label),choice):tag(branch.label))+
   result(usd(b.profit-a.profit),'Change in profit today',branch.detail||'April to date, before and after this event',[['Bank cash',delta('cash')],['Liabilities',delta('liabilities')],['Profit',delta('profit')],['Extra work',minutes(b.minutes-a.minutes)]])+
   '<p class="ctText">'+safe(data.result)+'</p>'+
   (data.entries.length?'<details class="ctDisclosure"><summary>Inspect the ledger entries</summary>'+entries(data.entries.map(e=>[M.names[e.dr],M.names[e.cr],e.value]))+'</details>':'')+
   note(data.entries.length?'Read the entry':'No new ledger entry',data.why)
 }
 function money(){
  if(day)return ledger();
  const [a,b,c,d]=(topic.records||[]).map(x=>integer(x[1]));
  const h=heading,alt=alternate,compare=(x,y)=>sw('alternate',[x,y],alt);
  if(scenario==='media'){
   const plan=a+900,ads=plan-c,creative=d-ads,v=alt?(creative===900?300:900):creative,balance=c-v;
   return h('How much can Marketing still spend?',topic.scale)+compare('Chosen · '+usd(creative),'Try '+usd(creative===900?300:900))+
    result(usd(Math.abs(balance)),balance<0?'Over budget':balance===0?'On budget':'Budget remaining',usd(plan)+' less '+usd(ads)+' less '+usd(v),[['Combined plan',usd(plan)],['All ads',usd(ads)],['Creative work',usd(v)],['Total spend',usd(ads+v)]])+
    note('Two different decisions',(topic.records[1][1]==='Sales'?'Correcting the department moves '+usd(ads)+' between team reports and changes profit by $0. ':'The department was already correct. Changing a label would have no effect on profit. ')+'Choosing the '+(v===900?'$300 edit would reduce':'$900 shoot would increase')+' spending by $600. Ask what Marketing would have chosen with accurate information.')
  }
  if(scenario==='supply'){
   const r=alt?a:b;return h('How much of the bill can you verify?',topic.example)+compare('First truck','Both trucks')+
    result(usd(d-r*5),'Goods awaiting confirmation',n(a-r)+' cases × $5 each',[['Order',n(a)+' cases'],['Verified',n(r)+' cases'],['Value received',usd(r*5)],['Bill',usd(d)]])+
    note(alt?'The match clears':'The bill stays on hold',alt?'The quantity now agrees. The company still needs authorized approval before payment.':'The buyer holds the full bill of '+usd(d)+'. Only '+usd(c)+' lacks delivery evidence. Neither figure represents savings.')
  }
  if(scenario==='period'){
   const accrued=topic.records[3][1]==='Accrual',temporary=alt?!accrued:accrued;
   const values=topic.math.match(/−?\$[\d,]+/g);
   return h('Which month carries the cost?',topic.example)+compare('Actual · '+(accrued?'Accrual':'Card charge'),accrued?'Try card charge':'Try accrual')+
    result(values[2],'Signed April profit',values[0]+' less '+usd(c),[['April cost',usd(c)],['May reversal',temporary?usd(-c):'$0'],['May expense entry',temporary?usd(c):'$0'],['May net cost','$0']])+
    note('One expense, two paths',temporary?'The accrual puts the cost in April. In May the reversal cancels out the actual expense when it posts. The liability shifts to the card account.':'The team finishes approval and records the card charge in April. Adding an accrual as well would count the cost twice.')
  }
  if(scenario==='people'){
   const receipt=alt===1?0:a,review=alt===2?0:b;
   return h('What did the clean close hide?',topic.scale)+sw('alternate',['Actual','No receipt chase','With backup'],alt)+
    result(minutes(receipt+review),'Extra work',receipt+' min + '+review+' min',[['Receipt chase',minutes(receipt)],['Coverage',minutes(review)],['Time released',minutes(a+b-receipt-review)]])+
    note('Capacity versus payroll','The supplier was paid on time and the team closed on April 30. Removing follow up gives people time for other tasks. Which costs would actually change?')
  }
  if(scenario==='growth'){
   if(d===1600)return h('What limits the next sale?',topic.scale)+result(n(a-b)+' cases','Demand left unfilled',n(a)+' requested less '+n(b)+' shipped',[['Capacity at two reps',n(d)],['Stock left',n(c)],['Contribution per case before credits','$7']])+note('Check the limiting factor',topic.cause+' The model already has two reps. Verify stock and demand before considering further payroll.');
   const units=alt?topic.recoverable:0;
   return h('Could another rep pay for themselves?',topic.scale)+compare('Current sales','Test an extra rep')+
    result(usd(units*7-(alt?2400:0)),'Potential change in profit',n(units)+' extra cases × $7 less '+usd(alt?2400:0),[['Unfilled demand',n(a-b)],['Added sales',usd(units*12)],['Cost of new sales',usd(units*5)],['New payroll',usd(alt?2400:0)]])+
    note('Check the limiting factor',alt?'Keep delivery dates fixed. Only the second order can gain volume from another rep. The simulation caps staffing at two reps. You need 343 extra cases to cover the additional $2,400. '+topic.cause:'Each delivered case adds $12 of revenue and $5 of cost. The $7 left helps pay operating costs. Unfilled demand creates no sale.')
  }
  const measures={
   receipts:[1200,240,5,'charges'],coding:[420,85,4,'charges'],sync:[900,36,10,'entries'],close:[2,2,240,'staff'],rules:[140,140,3,'meals'],repay:[60,18,10,'claims'],approvals:[80,12,10,'bills'],delivery:[40,5,40,'orders'],entry:[300,300,6,'bills'],visibility:[8,8,15,'requests'],collections:[24,24,15,'deposits'],funding:[8,8,15,'transfers'],adoption:[10,8,15,'claims'],physical:[3,3,120,'transfers']
  };
  const amounts={cutoff:[14000,'Shifted across periods'],overspend:[3500,'Above budget'],commit:[48000,'Committed before review'],renewal:[12000,'Renewed spend'],travel:[600,'Above policy']};
  const base=h(topic.topic||topic.title,topic.scale);
  if(amounts[scenario]){
    const [amt,label]=amounts[scenario],part=amt*alt/2;
    return base+tag('What share could earlier action have changed?')+sw('alternate',['None','Half','All'],alt)+
     result(usd(part),'Hypothetical amount affected',usd(amt)+' × '+(alt*50)+'%',[ [label,usd(amt)],['Unchanged',usd(amt-part)] ])+note('Test the assumption',entity.bridge+' '+(scenario==='cutoff'?'Correct timing changes reported profit by period. Cash doesn’t change.':'The customer must confirm what would actually have changed before you claim savings.'))+ext('calc:'+entity.id,'Try the full calculator')
  }
  const [count,work,m,unit]=measures[scenario]||measures.receipts,effort=m*work,freed=alt?effort/2:0;
  return base+compare('Current effort','Try half the time')+
    result(minutes(effort-freed),'Staff effort',n(work)+' '+unit+' × '+n(m/(alt?2:1))+' min',[['Total '+unit,n(count)],['Handled manually',n(work)],['Time released',minutes(freed)]])+
    note('Check the business impact',scenario==='physical'?topic.math:scenario==='delivery'?'AP and Receiving each spend 20 minutes per partial order. Ask whether a matching change could reduce this effort.':entity.bridge+' The time represents capacity. Payroll changes need separate evidence.')+
    (topic.id?ext('calc:'+entity.id,'Try the full calculator'):'')
 }
 const checkpoints=[null,
  ['Hiring plan','Which demand estimate supports an additional hire? Confirm staffing capacity with Sales before discussing spend controls.'],
  ['Ramp · Spending permissions','Inspect the launch funds and the department rule separately. Will the same employee make purchases for more than one team?'],
  ['Purchase order 104','Compare the approved order with available storage and demand. A purchase request can bring Finance in before the commitment.'],
  ['Ramp · Bill Pay','Check who can approve this bill during the absence. A backup should follow the same authorization rules.'],
  ['Ramp · Receipt capture','Watch a new employee forward an itemized receipt. Does Accounting see it on the right transaction?'],
  ['Ramp · Card transaction','Check the merchant, receipt, memo and department individually. Which evidence does the reviewer still need?'],
  ['Campaign plan','Check the forecast with Sales. A spending plan alone can’t create demand or ensure the team can supply it.'],
  ['Ramp · Fund limit','Compare the approved plan to the amount the agency is authorized to charge. What should happen if the next purchase exceeds that limit?'],
  ['NetSuite · Item receipt','Confirm what Receiving actually counted. The inventory record supplies evidence for the later invoice check.'],
  ['Ramp · Invoice 882','Compare billed quantity with PO 104 and the item receipt. Ask whether the balance is physically missing or waiting for someone to enter it.'],
  ['Ramp · Card coding','Inspect the department before sync. Correct the rule for launch purchases without changing valid Sales transactions.'],
  ['Delivery promise','Sales needs stock availability and a customer agreement. An invoice workflow can’t make the truck arrive sooner.'],
  ['NetSuite · Receiving','Compare the delivery record with PO 104. A separate logistics charge needs its own support.'],
  ['Customer invoice','Verify the invoice against the cases accepted. The inventory system also has to release the cost of the cases delivered.'],
  ['Travel expense','Verify who paid first. A personal payment goes through reimbursement review. A company card purchase creates a card obligation.'],
  ['Department report','Compare the original Ramp transaction with the NetSuite department field and the report used by Marketing.'],
  ['Reimbursement review','Confirm a claim exists before looking for repayment. If the employee paid personally, check approval and settlement separately.'],
  ['Inventory records','Keep receipts from the supplier separate from deliveries to the retailer. Those events move inventory in opposite directions.'],
  ['Campaign budget','Compare the latest actuals and commitments with the plan before signing. Does the Marketing report include every agency expense?'],
  ['Sales order','Check remaining stock and staffing against requested units. Billing speed can’t fix a shortage of people or cases.'],
  ['Accounts receivable','Match the bank deposit to the customer and invoice before sending a reminder. Check which system owns collection.'],
  ['Customer balance','Confirm payment references and agreed terms first. A credit to the buyer changes how much revenue the company retains.'],
  ['Ramp · Bill approval','Review the actual approval route and quantity match. Confirm the authorized reviewer before sending an instruction to pay.'],
  ['Ramp · Payment schedule','Compare the due date with the expected delivery date. Treasury confirms available funds and settlement timing.'],
  ['Payment reconciliation','Match the withdrawal to the payment record. Check whether the original bill and its settlement reached the ledger separately.'],
  ['Payroll run','Split payroll from any employee expense repayments. A single bank batch can settle different kinds of obligations.'],
  ['Ramp · Evidence review','Inspect the attachment and exception history. Adding missing proof shouldn’t record the original purchase again.'],
  ['Ramp · Reconciliation','Compare cleared activity with NetSuite. Find the unsynced item and inspect its approval status before retrying.'],
  ['Month end review','Check service date, approval and posting status. If the Controller accrues this charge, confirm both the reversal and the actual entry.'],
  ['NetSuite · Final review','Confirm every department, period and open balance before signoff. A balanced entry alone can’t prove the label is correct.']
 ];
 function dailyTrace(){
   const [name,check]=checkpoints[day.n],m=M.replay(ctx.choices.slice(0,day.n-1).concat(choice)),rec=m.history[day.n-1],{before:a,after:b}=rec;
   const who=roles[day.role][0],branch=day.opts[choice],owner=roles[day.role][1];
   const stages=[
    ['Source record',owner,[['Responsible',who],['Date','April '+day.n]],'Where does this begin?',day.story],
    [name,'Preview',[['Owner',who],['Action',branch.label],...(branch.detail?[['Terms',branch.detail]]:[])],'What would you check?',check],
    ['Accounting review','April '+day.n,[['Open items',a.queue+' → '+b.queue],['Staff effort',minutes(b.minutes-a.minutes)],['New entries',rec.entries.length]],'What changed?',rec.result],
    ['General ledger',rec.entries.length?'Posted':'No posting',[['Cash change',usd(b.cash-a.cash)],['Profit change',usd(b.profit-a.profit)]],'What reaches the books?',day.why]
   ];
   const [record,status,fields,title,explain]=stages[stage];
   return {record,status,fields,heading:title,explain,entries:stage===3?rec.entries.map(e=>[M.names[e.dr],M.names[e.cr],e.value]):[]}
 }
 // The April record behind this case, seen one date at a time. A live month only goes as far as today.
 const byDay=[null,,'ads','bill',,'displays','displays',,'ads','bill','bill','ads',,'bill','deposit','visit','ads','visit','bill','creative',,'deposit','deposit','bill','bill','bill','visit','displays','creative','creative'];
 const recordFor=()=>day?byDay[day.n]:{media:'ads',supply:'bill',period:'creative',people:entity.id==='receipts'?'displays':'bill',growth:'deposit'}[scenario]||(ctx.c&&!topic.records?null:chartLinks.record[entity.id]);
 const picks=()=>{const p=ctx.choices||ctx.picks;return Array.isArray(p)&&p.length?p:fieldCases.sample};
 function dates(){
  const t=evidence.trail(record,picks()),own=Array.isArray(ctx.choices)||ctx.own;stop=Math.max(0,Math.min(stop,t.stops.length-1));
  return '<p class="ctText ctWhose"><b>'+(own?'From your April.':'From the worked April.')+'</b> One record, one date at a time. The green rows changed that day.</p>'+K.trail(t,stop,undefined,'h3')
 }
 function product(){
  const forms=[[0,'Screen by screen'],record&&[1,'Day by day'],[2,'Explain it back']].filter(Boolean);
  return '<div class="ctForms"><div class="ctSw">'+forms.map(([i,t])=>'<button type="button" data-ct="form:'+i+'" aria-pressed="'+(form===i)+'">'+t+'</button>').join('')+'</div></div>'+(form===2?back():form===1&&record?dates():screens())
 }
 // Teach it back. Say it out loud first, then open the answer. Nothing is scored.
 function back(){
  const l=(day?chartLinks.day(day.n):packet?chartLinks.april(topic):null)||chartLinks.of(entity.id),k=l.control,tool=l.key===entity.id;
  const gets=tool?customerMap.signals(l.key):{},hands=tool?operators[entity.tool].filter(r=>gets[r]):[];
  const once=list=>list.filter((x,i)=>list.findIndex(y=>y.role===x.role)===i).map(x=>[x.role,x.text]);
  const inside=tool?hands.map(r=>[r,gets[r]]):once([l.work,l.approve]);
  const outside=(tool?Object.keys(gets).map(r=>[r,gets[r]]):once([l.decide,l.metric,l.prove])).filter(([r])=>!inside.some(x=>x[0]===r));
  const seats=list=>'<ul class="skSees">'+list.map(([r,t])=>'<li>'+avatar(r,34)+'<div><b>'+roleName(r)+'</b><p>'+safe(t)+'</p></div></li>').join('')+'</ul>';
  const row=(q,a)=>'<details class="ctSay"><summary>'+safe(q)+'</summary><div>'+a+'</div></details>',part=(h,t)=>'<p><b>'+safe(h)+'</b>'+safe(t)+'</p>';
  return (tool?tag(tools[entity.tool][0]):'')+heading(chartLinks.fixes[l.key]||customerMap.fix(l.key),'Pretend a teammate asked about this. Say each answer out loud, then open it and compare.')+'<div class="ctBack">'+
   row(tool?'Who works in it, and who only gets the result?':'Who does the work, and who only sees the result?','<div class="ctPair"><div>'+tag(tool?'Works in it':'Does the work')+seats(inside)+'</div><div>'+tag(tool?'Only gets the result':'Only sees the result')+seats(outside)+'</div></div>')+
   row('Where does it step in, and what does it need first?',part('It steps in',k.acts+'.')+part('It needs',k.needs+'.'))+
   row('Who picks up extra work because of it?',seats([[k.slows.role,k.slows.text]]))+
   row('How could you switch it on and still have the problem?',part('It can miss',k.fails+'.')+part('One question that would tell you','')+seats([[k.tells.role,'“'+k.tells.text+'”']]))+
   row('What small test would show it helps?',part('Try',tool?entity.action:day?checkpoints[day.n][1]:topic.move)+part('Watch',tool?entity.measure:l.metric.text+'.'))+
   '</div>'+note('Stuck on one?','That’s a good first question to ask a customer.')
 }
 function screens(){
  const records=topic.records||[],[a=0,b=0,c=0,d=0]=records.map(x=>integer(x[1]));
  const selected=!day&&!ctx.c&&Object.hasOwn(groveTours.all,ctx.tour);
  let path=selected?ctx.tour:day?.tour||topic.tour||groveTours.suggested[entity.tool];
  let tour=groveTours.all[path],s,lead,modes='',foot='',entry=[];
  if(day){
   lead=heading('April '+day.n+' · '+day.title,'Follow one decision from the source through review and into the ledger. This preview leaves your saved month unchanged.');
   modes=day.opts.length>1?sw('choice',day.opts.map(o=>o.label),choice):'';
   s=dailyTrace();entry=s.entries;foot=stage===1?roles[day.role][2]:checkpoints[day.n][1];
  }else if(!selected&&scenario==='media'){
   const plan=a+900,charge=plan-c,creative=d-charge,owner=records[1][1],late=topic.cause.includes('April 30'),dept=alternate?'Marketing':owner;
   const log=alternate||!late?c:plan;
   lead=heading('Follow the agency charge','A sample Ramp workflow for the campaign. Change the department default and watch what the budget owner sees.');
   modes=sw('alternate',['Original setup','Marketing default'],alternate);
   const stages=[
    ['Field Media','April 11',[['Buyer','Field Sales'],['Cost owner','Marketing'],['Media plan',usd(a)],['Actual charge',usd(charge)]],'Who requested the spend?','The field team buys media for Marketing. The cardholder’s team and the team that should bear the expense can differ.'],
    ['Ramp · Card transaction','Cleared',[['Vendor','Field Media'],['Category','Advertising'],['Department',dept],['Evidence','Receipt attached']],'Inspect the default',dept==='Sales'?'The department inherited Sales from the field card. A receipt confirms the purchase but can’t correct the department.':'The campaign is assigned to Marketing. Check the next Sales purchase as well, so a broad rule doesn’t misclassify it.'],
    ['Campaign report','April 19',[['Combined plan',usd(plan)],['Ad spend shown',usd(plan-log)],['Visible room',usd(log)],['Actual room',usd(c)]],'Read the report before approval',log!==c?'Marketing can’t see the spend in Sales. Ask how the team decided to commit '+usd(creative)+' for creative.':'Marketing sees all the ad spend. The '+usd(creative)+' creative commitment would leave '+usd(c-creative)+'. '+(dept==='Sales'?'Accounting corrected the label on April 16.':'')],
    ['NetSuite · Card entry','First posting',[['Category','Advertising'],['Department',dept],['Expense',usd(charge)],['Cash movement','$0']],'A valid posting can be wrong',dept==='Sales'?'NetSuite accepted Sales as a valid department. Accounting moves the amount to Marketing without recording a second purchase.':'Both the category and department match the purpose. The issuer is owed the same amount regardless of department.']
   ];
   const [record,status,fields,title,explain]=stages[stage];
   s={record,status,fields,heading:title,explain};
   if(stage===3)entry=[[dept+' advertising','Card payable',charge]];
   foot=topic.move;
  }else if(!selected&&['supply','period','people','physical','growth'].includes(scenario)){
   const labels={
    supply:['Receiving','Ramp · Invoice 882','Accounts Payable','NetSuite · Item receipt'],
    period:['Creative team','Ramp · Card activity','Reconciliation','April ledger'],
    people:['Field rep','Expense and bill review','Accounts Payable','Close checklist'],
    growth:['Retail order','Sales operations','Finance review','Sales ledger'],
    physical:['Warehouse count','Receiving documents','Inventory system','Location reconciliation']
   }[scenario];
   const fields={
    supply:[[['PO 104',n(a)+' cases'],['First truck','600 cases']],[['Invoice 882',usd(d)],['At arrival',usd(c)+' unverified']],[['Second receipt',n(a-b)+' cases'],['Quantity check','Complete']],[['Inventory received',usd(d)],['Received, unbilled',usd(d)]]],
    period:[records.slice(0,1).concat(records[2]?[records[2]]:[]),records.slice(1,3),[['Cleared',usd(c)],['Originally posted','$0']],[records[3],['April expense',usd(c)]]],
    people:[[['Display expense','$360'],records[0]],[['Bill','882'],records[1]],records.slice(1,3),records.slice(2)],
    growth:[records.slice(0,2),records.slice(2),[['Unfilled',n(a-b)],['Contribution per case before credits','$7']],[['Gross sales',usd(b*12)],['Customer credit',usd(topic.credit||0)],['Net sales',usd(b*12-(topic.credit||0))],['Cost of goods sold',usd(b*5)]]],
    physical:[[['Expected','600'],['On shelf','580']],[['Ordered','600'],['Received','600']],[['Transferred','20'],['Recorded','0']],[['First site','580'],['Second site','20']]]
   }[scenario][stage];
   const off=['growth','physical'].includes(scenario);
   lead=heading(topic.topic,off?'Check where the spend workflow ends. The next action belongs to an operating team.':'Trace these records through an illustrative workflow for this April.');
   s={record:labels[stage],status:'Step '+(stage+1),fields,heading:['Start with the source','Check the workflow','Read the exception','Verify the outcome'][stage],explain:[topic.example,topic.cause,topic.reasoning,scenario==='supply'?'Each receipt increases inventory and a temporary liability. These are total receipts before subtracting the cost of cases sold. The approved bill later transfers the liability to the supplier.':topic.impact][stage]};
   foot=topic.move;
  }else if((!tour||['commit','renewal','rules','funding'].includes(entity.id))&&!selected){
   lead=heading(tools[entity.tool][0],tools[entity.tool][2]);
   s={record:['Customer','Process owner','Finance','Proposed review'][stage],status:'Step '+(stage+1),fields:[['Area',entity.name],['Review',entity.measure]],heading:['Trace one example','Find the handoff','Check the impact','Try a narrow change'][stage],explain:[topic.example,topic.cause,topic.impact,entity.action+' '+entity.why][stage]};
   foot=entity.bridge;
  }else{
   tour=tour||groveTours.all.card;
   lead=heading(tour.name,selected?'Trace the same transaction across screens and compare the two paths.':'This separate practice transaction illustrates one configuration. Its amounts can differ from your case.');
   modes=sw('alternate',tour.modes,alternate);
   s=tour.make(alternate)[stage];entry=s.entries||[];foot=tour.tip;
  }
  return lead+modes+sw('stage',['1 · Source','2 · Workflow','3 · Review','4 · Books'],stage)+
    '<div class="ctTour" aria-live="polite"><div class="ctRecord"><div>'+icon('invoice',19)+'<strong>'+safe(s.record)+'</strong><span>'+safe(s.status)+'</span></div>'+rows(s.fields)+entries(entry)+'</div><div class="ctStory"><h3>'+safe(s.heading)+'</h3><p>'+safe(s.explain)+'</p><button type="button" data-ct="stage:'+((stage+1)%4)+'">'+(stage===3?'Start over':'Next record')+'</button></div></div>'+note('As the account manager',foot)
 }
 function panel(){
   return '<div class="ctBody">'+(kind==='money'?money():kind==='product'?product():definitions())+'</div>'
 }
 function render(tab,context={}){
   kind=tab;ctx=context;day=null;stage=focus=lang=alternate=choice=0;form=[1,2].includes(context.form)?context.form:0;
   if(Array.isArray(ctx.choices)&&Number.isInteger(ctx.day)&&ctx.day>0&&ctx.day<=30&&ctx.day<=ctx.choices.length+1){
    day=M.event(M.replay(ctx.choices.slice(0,ctx.day-1)));choice=ctx.choices[ctx.day-1]||0;
   }
   const given=ctx.c||fieldCases.twins.find(t=>t.key===ctx.key)||(['media','supply','period','people','growth'].includes(ctx.key)?fieldCases.company(fieldCases.sample).find(t=>t.key===ctx.key):null);
   entity=fcase(day?.caseId||given?.id||ctx.id)||fcase('receipts');
   packet=!day&&!!given;topic=day?caseNotes.data[entity.id]:given||caseNotes.data[entity.id];
   scenario=topic.key||entity.id;
   record=recordFor()||null;const t=record&&evidence.trail(record,picks());if(!t)record=null;
   stop=t?Math.max(0,t.stops.findIndex(x=>x.day>=(ctx.day||({ads:19,bill:10,creative:28,displays:27,visit:15,deposit:21})[record]))):0;
   return panel()
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('#ctRoot [data-ct]');if(!b)return;
   const host=b.closest('#ctRoot'),[action,num]=b.dataset.ct.split(':'),val=Number(num);
    if(action==='form')form=val;
   if(action==='stop')stop=val;
   if(action==='stage'||action==='role')stage=val;
   if(action==='alternate')alternate=val;
   if(action==='focus')focus=val;
   if(action==='lang')lang=val;
   if(action==='choice'){choice=val;if(kind==='product'&&stage===0)stage=1;}
   host.innerHTML=panel();
   const next=host.querySelector('[data-ct="'+b.dataset.ct+'"]');
   next?.focus({preventScroll:true});
   if(action==='stage')host.querySelector('.ctTour')?.scrollIntoView({block:'nearest'});
   if(action==='stop'){host.querySelector('.skTime .isOn')?.scrollIntoView({block:'nearest',inline:'center'});host.querySelector('.skDoc')?.scrollIntoView({block:'nearest'})}
 });
 return {render}
})();
