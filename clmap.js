// Reporting groups are illustrative. Sequence numbers show evidence handoffs, not reporting lines.
const customerMap=(()=>{
 const groups=[
  ['Commercial',['mkt','sales','rep','emp']],['Operations',['wh','buyer','it','legal']],
  ['Accounting',['ctrl','am','ap','ar']],['Finance',['cfo','vp','treas']]
 ];
 const short={am:'Sr. Accounting Mgr.',vp:'VP of Finance',ctrl:'Controller',ap:'AP Specialist',ar:'AR Specialist',treas:'Treasury Mgr.',mkt:'Marketing Dir.',sales:'Sales Manager',rep:'Sales Rep',emp:'Cardholder',wh:'Receiving Lead',buyer:'Procurement Mgr.',it:'IT Manager',legal:'Legal Counsel',cfo:'CFO'};
 // KPI, decision, directly affected functions, success signals by role. Each signal is a hypothesis.
 const data={
 receipts:['Evidence collection','Teach receipt forwarding','emp am',{
 emp:'Sends the receipt while the purpose is fresh.',am:'Reviews unmatched purchases instead of asking every rep.',ctrl:'Can verify the original evidence during review.',vp:'Can check the actual event cost before approving another one.'}],
 coding:['Coding corrections','Scope department defaults','mkt am',{
 mkt:'Sees campaign costs in the right budget before approving new work.',am:'Checks unusual purchases while repeat charges arrive correctly.',ctrl:'Can test that true Sales costs still land in Sales.',vp:'Can weigh the next commitment using a corrected budget.'}],
 sync:['Rejected records','Repair the field mapping','it am',{
 it:'Checks whether the new mapping survives the next department change.',am:'Can verify that the rejected item posted exactly once.',ctrl:'Can tie cleared activity to a complete ledger.',vp:'May be able to retire the extra spreadsheet after reconciling the two views.'}],
 cutoff:['Period accuracy','Check pending expenses','am ctrl',{
 am:'Can identify delivered work still waiting for approval.',ctrl:'Can check the April cost appears once and any accrual reverses.',vp:'Can compare margins with costs in the correct month.'}],
 close:['Close overtime','Name a backup reviewer','am ctrl',{
 am:'Can hand off a completed review before the weekend.',ctrl:'Keeps the same signoff standard when one reviewer is away.',vp:'Can protect planning time if escalations fall.',cfo:'Can separate coverage gaps from a need for more staff.'}],
 rules:['Policy consistency','Test the meal rule','sales emp am',{
 sales:'Can see when the meal needs a written exception.',emp:'Can explain a genuine exception in the first submission.',am:'Can compare the flagged meals with a human review.',vp:'Can check whether managers treat similar meals consistently.'}],
 overspend:['Budget variance','Limit a vendor card','mkt emp',{
 mkt:'Can catch an extra request before the campaign exceeds its cap.',emp:'Keeps access to unrelated purchases if the limit is scoped correctly.',am:'Can isolate spend from this merchant for review.',vp:'Can choose whether to increase the limit before more money is committed.'}],
 repay:['Repayment time','Route personal claims','rep sales am',{
 rep:'Can track a claim after submitting it once.',sales:'Receives the claim directly for review.',am:'Can locate the claim without searching email.',vp:'Can check whether repayment timing still postpones visits.'}],
 commit:['Spend reviewed early','Review before signature','mkt buyer legal',{
 mkt:'Can plan for the review before promising a launch date.',buyer:'Can negotiate while price and scope are still open.',legal:'Can challenge risky terms while they can still change.',ap:'Can connect the invoice with an approved request.',am:'Can check the approval history without reconstructing it from email.',vp:'Can decide whether to fund or defer the work before signing.'}],
 approvals:['Invoice wait time','Cover absent approvers','ap am',{
 ap:'Can see which authorized reviewer owns the bill.',am:'May spend less time handling avoidable supplier calls.',wh:'Can plan around a confirmed release date if payment was the blocker.',vp:'Can distinguish a supplier hold from an internal approval delay.'}],
 delivery:['Unverified quantities','Check partial deliveries','wh buyer ap',{
 wh:'Records actual units at each delivery.',buyer:'Can identify the open balance and check when the next truck will arrive.',ap:'Can separate verified quantities from disputed ones before payment.',am:'Can trace the mismatch to the specific shipment.',ctrl:'Can verify evidence before approving the bill.',vp:'Can see the exposure while stock is outstanding. The delivery date may stay the same.'}],
 renewal:['Renewal exposure','Assign a notice owner','it legal buyer',{
 it:'Can compare licenses with active users before the deadline.',legal:'Can verify the notice date against the signed agreement.',buyer:'Can negotiate while the company can still cancel.',am:'Can link the recurring charge with its owner.',vp:'Can decide how much to renew before the notice window closes.'}],
 travel:['Travel exceptions','Check policy at booking','rep sales',{
 rep:'Sees which options fit policy while the booking is reversible.',sales:'Can approve an exception before the trip.',am:'Can review a documented exception rather than reconstructing it.',vp:'Can see the remaining travel budget before committing another trip.'}],
 visibility:['Budget response time','Give owners budget access','mkt am',{
 mkt:'Can check remaining budget before approving campaign work.',am:'Can spend less time exporting repeat reports if the view covers the same data.',vp:'Can focus on real tradeoffs instead of routine requests.',cfo:'Can verify that access is limited to the appropriate team.'}],
 collections:['Time to apply cash','Match deposits to invoices','ar am',{
 ar:'Can stop an incorrect reminder after verifying the match.',am:'Can reconcile the deposit with the invoice list.',treas:'Can remove received cash from expected receipts.',vp:'Can forecast collections without counting the same cash twice.'}],
 funding:['Funding deadlines','Schedule regular transfers','treas ap',{
 treas:'Can focus on exceptions while verifying transfer controls.',ap:'Can release payments after confirming cleared funds.',am:'Can plan the run around a known funding window.',vp:'Can spot funding gaps before a deadline.',cfo:'Can audit who approved the transfer and whether it settled.'}],
 entry:['Invoice entry time','Pilot invoice capture','ap am',{
 ap:'Can compare captured lines to the original instead of keying every field.',am:'Can focus checks on exceptions and capture errors.',vp:'Can measure how much time becomes available for analysis.',cfo:'Can use measured capacity to revisit staffing assumptions.'}]
 };
 const names={direct:'Direct',indirect:'Indirect',good:'Potential benefit',none:'No clear effect'};
 let context,base,active,lens,value,role,after,ask='',stop=0,desk='';
 const clean=x=>safe(x).replace(/([a-zA-Z])[-–—]([a-zA-Z])/g,'$1 $2');
 function scenario(c){
  const [metric,decision,direct,improve]=data[c.id];
  const seq=Object.keys(improve),effects=allImp(c);
  const trail=typeof renderOrg==='function'&&renderOrg.trails?.[c.id]||[];
  return {id:c.id,label:c.name,metric,decision,direct:direct.split(' '),tool:c.tool,seq,improve,desc:c.desc,change:c.action,measure:c.measure,notes:Object.fromEntries(seq.map(r=>{
   const row=trail.find(t=>t[0]===r);
   return [r,[effects[r],row?.[2]||(r==='vp'?c.bridge:c.ask),row?.[3]||roles[r][3]]]
  }))};
 }
 const topics=cases.map(scenario);
 // April paths use the active records, including the possibility that a control already works.
 function actual(item){
  const c=item.c,k=c?.key||item.key;
  if(!c||!c.example)return null;
  const normal=topics.find(z=>z.id===(c.id||item.id));
  const rows=Object.fromEntries(c.records||[]);
  let details=[],id=c.id||item.id;
  const member=(r,d,e,q,m,b)=>details.push([r,d,e,q,m,b]);
  if(k==='media'){
   const right=rows['Posted to']==='Marketing',ok=id==='visibility';
   member('mkt',!ok,'The campaign owner decides whether to commission creative work. '+c.scale,'What did the budget show when you had to decide?','Available budget on the decision date','Can check the real balance before committing to the next shoot.');
   member('am',!right,c.example+' '+c.cause,c.probe,'Time from posting to a correct department report','Can test one campaign purchase beside one Sales purchase before expanding the rule.');
   if(!right)member('sales',false,'The agency charge inflated the Sales total until it was corrected.','Did that change what you thought Sales could spend?','Sales spend moved to Marketing','Keeps a reliable team total if genuine Sales purchases still post correctly.');
   member('vp',false,c.impact,c.bridge,'Budget variance and decisions revisited','Can see the remaining budget before choosing whether to approve, trim or defer work.');
  }else if(k==='supply'){
   member('wh',true,c.cause,c.probe,'Cases confirmed at each delivery','Can record each arrival without waiting for the full order.');
   member('ap',true,c.example,'Which quantities did the receiving record support when the bill arrived?','Invoice value awaiting confirmation','Can see which quantities have evidence. The truck may still be late.');
   member('buyer',false,'The order was for '+rows['PO 104']+'. The first receipt covered '+rows['First receipt']+'.','When could you confirm the second delivery?','Open units and confirmed arrival date','Can ask the supplier about the open balance before Sales makes a promise.');
   member('sales',false,c.impact,'What did you promise the buyer while the second truck was in transit?','Cases delivered as promised','Can set expectations using confirmed stock and the supplier schedule.');
   member('vp',false,c.math,c.bridge,'Actual fees and orders fulfilled','Can weigh a rush fee against what faster delivery might protect.');
  }else if(k==='period'){
   member('am',true,c.example,c.probe,'Delivered costs still missing from the ledger','Can flag pending costs before signoff.');
   member('ctrl',true,c.scale,'How do you verify that the expense appears exactly once?','Duplicate or omitted expenses','Can trace the expense from April to the final record.');
   member('vp',false,c.impact,c.bridge,'Reported margin before and after correction','Can plan from the signed result with the cost in the right month.');
  }else if(k==='people'){
   const chase=rows['Receipt follow up']!=='0 min',back=rows.Coverage!=='0 min';
   member('rep',chase,c.example,'Where did you learn how to submit evidence?','Receipt submission time','Can send proof without waiting for a reminder.');
   member('ap',back,c.cause,'Who could approve the bill while the usual reviewer was away?','Time to reach an authorized approver','Can verify coverage before the next absence.');
   member('am',chase||back,c.scale,c.probe,'Minutes spent chasing receipts and approvals','Can distinguish time actually recovered from time spent waiting.');
   member('ctrl',back,c.tried,'How would you check that the backup has authority?','Escalations during absences','Can maintain review controls when a reviewer is away.');
   member('vp',false,c.impact,c.bridge,'Staff minutes and deadlines met','Can decide if the work warrants a staffing change after observing another cycle.');
  }else if(k==='growth'){
   const unmet=rows.Requested!==rows.Delivered;
   member('sales',unmet,c.example,c.probe,'Cases delivered versus requested','Can compare rep capacity with confirmed orders before hiring.');
   member('wh',unmet,c.cause,'How much stock was available when the buyer placed the order?','Sellable cases on hand','Can distinguish a stock shortage from a staffing issue.');
   member('vp',false,c.impact,c.bridge,'Additional gross profit less incremental costs','Can compare payroll with the profit from orders the team can actually fulfill.');
  }else if(k==='physical'){
   member('wh',true,c.cause,c.probe,'Transfers recorded at both locations','Can reconcile both sites before the next move.');
   member('am',true,c.example,'What matched at delivery and what changed later?','Investigation time per transfer','Can compare transfer records without reopening a valid supplier bill.');
   member('vp',false,c.impact,c.bridge,'Time until replenishment can be approved','Can decide on replenishment with accurate stock by site.');
  }else if(k==='adoption'){
   member('rep',true,c.example,c.probe,'First claims submitted correctly','Can submit the first claim through the working form.');
   member('sales',true,c.cause,'Which instructions does a new hire get on day one?','New hires shown the active form','Can verify the new hire knows where to send the first claim.');
   member('ap',true,c.scale,'How long do you spend moving each emailed claim into the system?','Manual claim entry time','Can review claims directly as they arrive.');
   member('vp',false,c.impact,c.bridge,'Days until reimbursement','Can verify whether the revised onboarding improves payment timing.');
  }else if(normal){
   const notes={...normal.notes};
   for(const r of normal.seq){
    const [line,q,m]=notes[r];
    notes[r]=r==='vp'?[c.impact||line,c.bridge||q,m]:r==='am'?[c.example,c.probe||q,m]:[line,q,m];
   }
   return {...normal,id:'local',label:c.topic||normal.label,notes,desc:c.signal||normal.desc,change:c.move||normal.change};
  }else return null;
  return {id:'local',label:c.topic||c.title,metric:normal?.metric||c.terms,decision:normal?.decision||c.topic,tool:normal?.tool||'current',seq:details.map(u=>u[0]),direct:details.filter(u=>u[1]).map(u=>u[0]),improve:Object.fromEntries(details.map(u=>[u[0],u[5]])),notes:Object.fromEntries(details.map(u=>[u[0],u.slice(2,5)])),desc:c.signal,change:c.move,measure:c.boundaries};
 }
 function today(ctx){
  if(!Array.isArray(ctx.choices)||!ctx.day)return null;
  const n=Math.max(1,Math.min(ctx.day,ctx.choices.length+1,30)),p=ctx.choices.slice(0,n-1);
  const e=aprilModel.event(aprilModel.replay(p)),done=ctx.choices.length>=n;
  const first=done?ctx.choices[n-1]:0;
  const extra=['rep','emp','wh','ctrl','emp','rep','sales','mkt','ap','wh','sales','wh','ap','ar','sales','mkt','rep','ap','sales','wh','treas','treas','ctrl','ap','treas','rep','emp','ctrl','am','am'][n-1];
  const seq=[...new Set([e.role,extra,'am','vp'])],notes={},improve={};
  const alt=e.opts.map((a,i)=>{
   const next=aprilModel.replay([...p,i]);
   return {label:a.label,steps:groveJourney(next),result:next.history[n-1].result};
  });
  const before=alt[first],second=alt[1-first];
  for(const r of seq){
    const ix=r==='vp'?3:r==='am'?2:r===e.role?0:1;
    notes[r]=[before.steps[ix]+'. '+(r==='vp'?e.why:before.result),r==='vp'?'What choice does this change for you, if any?':r==='am'?'Which record would you check to confirm what happened today?':'What do you need to confirm before passing this to the next team?',roles[r][3]];
    improve[r]=second?second.steps[ix]+'. '+second.result:e.why;
  }
  return {id:'local',label:'April '+n+' · '+e.title,seq,direct:[e.role,extra],notes,improve,day:true,desc:(done?'Your decision':'Preview only')+' · '+before.label,change:second?'Alternative · '+second.label:'Check the reasoning',measure:'Exploring this day leaves your month unchanged.',other:!!second};
 }
 // Follow one April record. Dates light up the people who can see it that day.
 const K=storyKit('cm');
 const april=()=>{const p=context?.choices||context?.picks;return Array.isArray(p)&&p.length>1?p:fieldCases.sample};
 const isMine=()=>Array.isArray(context?.choices)&&context.choices.length>1||!!context?.own;
 const lenses={issue:'Problem',tool:'Product',team:'Department',role:'Role',metric:'Metric',decision:'Decision',record:'Transaction'};
 const fits=(s,k,v)=>k==='role'?s.seq.includes(v):k==='team'?s.seq.some(r=>roles[r][1]===v):k==='tool'?s.tool===v:s.id===v;
 const by=(s,k)=>k==='role'?role:k==='team'?roles[role][1]:k==='tool'?s.tool:s.id;
 const lookup=()=>topics.filter(s=>fits(s,lens,value));
 const options=(k)=>k==='record'?evidence.records(april()).map(r=>[r.id,r.name+' · '+aprilModel.money(r.amount)]):k==='role'?Object.entries(roles).map(([r,n])=>[r,n[0]]):k==='team'?Object.keys(teams).map(t=>[t,t]):k==='tool'?Object.keys(tools).filter(t=>topics.some(s=>s.tool===t)).map(t=>[t,tools[t][0]]):topics.map(s=>[s.id,s[k==='issue'?'label':k]]);
 function choose(s,focus){
   active=s;ask='';
   role=focus||(lens==='role'?value:lens==='team'?s.seq.find(r=>roles[r][1]===value):null)||s.seq[0];
   after=lens==='tool'||lens==='decision';
 }
 function openRecord(id,at,who=''){
  const list=evidence.records(april());if(!list.length)return;
  const r=list.find(x=>x.id===id)||list[0];lens='record';value=r.id;ask='';after=false;desk=who;
  const t=evidence.trail(r.id,april());stop=Number.isInteger(at)?Math.max(0,Math.min(at,t.stops.length-1)):Math.max(0,t.stops.findIndex(x=>x.day>=r.day));
  active=topics.find(x=>x.id===r.caseId)||active;role=who||t.stops[stop].sees[0][0]
 }
 const trail=()=>evidence.trail(value,april());
 const opt=(id,label,pairs,v)=>'<select data-cmfilter="'+id+'" aria-label="'+label+'">'+pairs.map(([x,t])=>'<option value="'+safe(x)+'" '+(v===x?'selected':'')+'>'+clean(t)+'</option>').join('')+'</select>';
 const btn=(a,v,cl,attr='')=>'<button type="button" data-cm="'+a+'" class="cm'+cl+'" '+attr+'>'+v+'</button>';
 function controls(){
  const list=lens==='local'||lens==='record'?[]:lookup(),sec=lens==='local'?'<strong>'+clean(base.label)+'</strong>':opt('value','Choose '+lenses[lens].toLowerCase(),options(lens),value);
  const extra=list.length>1?opt('sub','Related problems',list.map(s=>[s.id,s.label]),active.id):'';
  return '<div class="cmFilters">'+opt('lens','Explore by',Object.entries(base?{local:base.day?'Today':'This case',...lenses}:lenses),lens)+sec+extra+'</div>';
 }
 // Links for the current view. A case from April can differ from the general problem.
 const links=()=>lens==='local'?base.day?chartLinks.day(context.day):context.c?.records?chartLinks.april(context.c):chartLinks.of(context.c?.key)||chartLinks.of(context.c?.id)||chartLinks.of(context.id):chartLinks.of(active.id);
 function answers(){
  const l=links();if(!l||!ask)return [];
  if(ask==='feel')return active.seq.map(r=>({role:r,text:active.direct.includes(r)?'Directly':'Further down the line'}));
  return [l[ask]]
 }
 const kind=r=>{
  if(lens==='record'){const t=trail(),now=t.stops[stop].sees.some(([x])=>x===r);return now?'direct':t.people.includes(r)||t.stops.some(x=>x.sees.some(([y])=>y===r))?'indirect':'none'}
  return !active.seq.includes(r)?'none':after&&!active.day?'good':active.direct.includes(r)?'direct':'indirect'
 };
 const legend=()=>lens==='record'?{direct:'Sees it on this date',indirect:'Sees it another day',none:'Not on this record'}:Object.fromEntries(Object.entries(names).filter(([k])=>k!=='good'||!active.day));
 const dot=k=>'<i class="cmDot cm'+k+'"></i>';
 const order=()=>lens==='record'?trail().stops[stop].sees.map(([r])=>r):active.seq;
 function chart(){
   const hot=answers().map(a=>a.role),slow=after&&lens!=='record'&&links()?.control.slows.role,seq=order(),lit=desk||(lens==='record'?'':role);
   return '<div class="cmBoard" id="cmBoard" tabindex="-1"><div class="cmRoot">'+icon('box',16)+'Grove &amp; Tide</div><div class="cmTrees">'+groups.map(([g,rs])=>'<div class="cmGroup"><b>'+g+'</b><div class="cmBranch">'+rs.map(r=>{
     const k=kind(r),i=seq.indexOf(r),on=hot.includes(r),extra=slow===r;
     return btn('person:'+r,avatar(r,27)+'<span>'+short[r]+(extra?'<em>Extra step</em>':'')+'</span>'+(i>=0?'<b>'+(i+1)+'</b>':''),'Node cm'+k+(hot.length?on?' cmAsked':' cmDim':'')+(extra?' cmSlow':''),'aria-pressed="'+(lit===r)+'" aria-label="'+safe(roleName(r))+'. '+legend()[k]+(i>=0?'. Step '+(i+1):'')+(on?'. Answers your question':'')+(extra?'. Gets an extra step':'')+'"');
   }).join('')+'</div></div>').join('')+'</div><div class="cmLegend">'+Object.entries(legend()).map(([k,name])=>'<span>'+dot(k)+name+'</span>').join('')+'</div>'+connected()+'</div>';
 }
 // Every view leads to the next one. Problem, product, team, person, number and record all connect.
 function connected(){
  const jump=(l,v,label,text)=>btn('jump:'+l+':'+v,'<small>'+label+'</small>'+clean(text),'Link'),out=[],r=lens==='record'?trail():null,s=active,who=desk||role;
  const topic=lens==='local'&&context.c&&!context.c.id?null:topics.find(t=>t.id===(r?.caseId||(lens==='local'?context.c?.id||context.id:s.id)));
  if(topic&&lens!=='issue')out.push(jump('issue',topic.id,'Problem',topic.label));
  if(topic&&lens!=='tool')out.push(jump('tool',r?.tool||topic.tool,'Product',tools[r?.tool||topic.tool][0]));
  if(lens!=='team')out.push(jump('team',roles[who][1],'Department',roles[who][1]));
  if(lens!=='role')out.push(jump('role',who,'Role',roles[who][0]));
  if(topic&&lens!=='metric')out.push(jump('metric',topic.id,'Metric',topic.metric));
  const id=topic?chartLinks.record[topic.id]:context.c?.key==='growth'&&'deposit',rec=lens!=='record'&&id&&evidence.records(april()).find(x=>x.id===id);
  if(rec)out.push(jump('record',rec.id,'Transaction',rec.name));
  // A product, a team or a person usually sits behind more than one problem.
  const others=['tool','team','role'].includes(lens)?lookup().filter(s=>s.id!==active.id).slice(0,6):[];
  return '<div class="cmLinks" role="group" aria-label="Connected to this"><b>Connected</b>'+out.join('')+'</div>'+(others.length?'<div class="cmLinks cmOthers" role="group" aria-label="Other problems here"><b>Other problems here</b>'+others.map(s=>btn('jump:issue:'+s.id,clean(s.label),'Link')).join('')+'</div>':'')
 }
 function askRow(){
  if(lens==='record'||!links())return '';
  const list=answers();
  return '<div class="cmWho" role="group" aria-label="Ask the chart"><b>Who…</b>'+Object.entries(chartLinks.asks).map(([k,t])=>btn('ask:'+k,t,'Chip','aria-pressed="'+(ask===k)+'"')).join('')+'</div>'+
   '<div class="cmAnswer'+(list.length?'':' isEmpty')+'" role="status">'+(list.length>1?[['Directly','direct'],['Further down the line','indirect']].map(([t])=>{const rs=list.filter(a=>a.text===t);return rs.length?'<div><small>'+t+'</small>'+rs.map(a=>btn('person:'+a.role,avatar(a.role,26)+'<span>'+short[a.role]+'</span>','Face')).join('')+'</div>':''}).join(''):list.map(a=>btn('person:'+a.role,avatar(a.role,34)+'<span><b>'+roleName(a.role)+'</b>'+clean(a.text)+'</span>','Face')).join(''))+'</div>'
 }
 function control(){
  const l=links();if(!after||lens==='record'||active.day||!l)return '';const c=l.control;
  return '<dl class="cmControl"><div><dt>Where it acts</dt><dd>'+clean(c.acts)+'</dd></div><div><dt>What it needs</dt><dd>'+clean(c.needs)+'</dd></div><div class="isSlow"><dt>Who gets an extra step</dt><dd>'+btn('person:'+c.slows.role,roleName(c.slows.role),'Person')+' '+clean(c.slows.text)+'</dd></div><div><dt>How it can fail</dt><dd>'+clean(c.fails)+'</dd></div></dl>'
 }
 // What this desk shows on one April date, and what it leaves out.
 function onDay(r){
  const p=april(),live=lens==='record'?trail().stops[stop].day:context.day&&Math.min(context.day,p.length+1,30);
  if(!live||!(context.picks||context.choices||lens==='record'))return '';
  const [sees,misses]=evidence.view(r,p,live),line=lens==='record'?trail().stops[stop].sees.find(([x])=>x===r)?.[1]:'';
  return '<div class="cmDay"><strong>'+icon('calendar',15)+'On April '+live+'</strong>'+(line?'<p class="cmSaid">“'+clean(line)+'”</p>':'')+'<p><b>Sees.</b> '+clean(sees)+'</p><p><b>Can’t see.</b> '+clean(misses)+'</p></div>'
 }
 const lower=t=>t[0].toLowerCase()+t.slice(1);
 function card(){
  if(lens==='record'&&!desk)return '<div class="cmDetail cmRecord" id="cmDetail" tabindex="-1">'+K.trail(trail(),stop,(k,l,c,m='')=>'<button type="button" data-cm="'+k+'" class="'+c+'" '+m+'>'+l+'</button>','h3')+btn('board',icon('explore',16)+'Return to chart','Return')+'</div>';
  const who=desk||role,seq=order(),i=active.seq.indexOf(who),k=kind(who),rs=roles[who],note=lens==='record'?null:active.notes[who],last=i===active.seq.length-1,study=peopleStudy[who];
  const quote=lens==='local'?'':renderOrg.trails?.[active.id]?.find(t=>t[0]===who)?.[1],slow=after&&links()?.control.slows;
  const day=onDay(who),row=(a,b)=>b?'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>':'';
  const more='<details><summary>Responsibilities and metrics</summary><p>'+clean(rs[2])+'</p>'+(note?'<strong>Watch for</strong><p>'+clean(note[2])+'</p>':'')+'<strong>Where their role ends</strong><p>'+clean(study.limit)+'</p></details>';
  const need=/^(?:May need|Needs) /.test(study.limit)?clean(study.limit.replace(/^(?:May need|Needs) /,'')):'',needs=need&&need[0].toUpperCase()+need.slice(1);
  const desks='<dl class="cmDesk">'+row(active.day?'Today':day?'In this case':'Sees',note&&lens!=='record'?clean(note[0]):'')+row('Says',quote?'“'+clean(quote)+'”':'')+row('Cares about',clean(rs[3]))+(needs?row('Needs',needs):row('Can’t tell alone',clean(study.limit)))+'</dl>';
  let body;
  if(note&&after&&!active.day){
   body='<p class="cmFact">'+clean(active.improve[who])+'</p>'+(slow?.role===who?'<div class="cmExtra"><strong>Their extra step</strong>'+clean(slow.text)+'</div>':'')+'<div class="cmAsk"><strong>'+icon('chat',16)+' Ask this person</strong>'+clean(note[1])+'</div><strong>Watch for</strong><p>'+clean(note[2])+'</p>'+more;
  }else if(note||lens==='record'){
   body=(note&&after?'<p class="cmFact">'+clean(active.improve[who])+'</p>':'')+day+(note&&after?'':desks)+(note?'<div class="cmAsk"><strong>'+icon('chat',16)+' Ask this person</strong>'+clean(note[1])+'</div>':'')+more;
  }else{
   body=(slow?.role===who?'<div class="cmExtra"><strong>Their extra step</strong>'+clean(slow.text)+'</div>':'')+(ask&&answers()[0]?.role===who?'<div class="cmExtra cmFits"><strong>Why they’re the answer</strong>'+clean(answers()[0].text)+'</div>':'')+day+desks+'<div class="cmAsk"><strong>'+icon('chat',16)+' Ask before assuming</strong>Does this affect your work at all? What reaches your desk?</div><strong>Problems that reach this person</strong><div class="cmPicks">'+topics.filter(s=>s.seq.includes(who)).map(s=>btn('go:'+s.id,s.label,'Jump')).join('')+'</div>';
  }
  const label=lens==='record'?legend()[k]:names[k]+(note?' · '+(i+1)+' of '+active.seq.length:'');
  const top='<div class="cmName">'+avatar(who,43)+'<div><small>'+clean(rs[1])+'</small><h3>'+clean(rs[0])+'</h3></div></div><div class="cmBadge cm'+k+'">'+dot(k)+label+'</div>';
  const nav=lens==='record'?btn('record',icon('invoice',16)+'Back to '+safe(trail().name),'Next'):(i>0?btn('prev','Back','Prev'):'')+btn('next',i<0?'Follow the impact':last?'First person':'Next person','Next');
  return '<div class="cmDetail" id="cmDetail" aria-live="polite" tabindex="-1">'+top+body+'<div class="cmNav">'+nav+'</div>'+btn('board',icon('explore',16)+'Return to chart','Return')+'</div>';
 }
 function draw(){
  if(lens==='record'){
   const t=trail(),own=isMine();
   return '<div class="cmShell isRecord">'+controls()+'<div class="cmIntro"><span class="cmTag">'+(own?'From your April':'Worked example')+'</span><p>Pick a date to see who can see this record. Pick a person to sit at their desk that day.</p></div><div class="cmCols">'+chart()+card()+'</div><div class="cmFooter">'+icon('light',17)+'<span>'+(own?'These figures come from the choices you saved. Looking here changes nothing.':'This is a separate April with choices already made. '+(memory.april?.choices?.length>1?'Open the chart from your month to see your own.':'Run the month to see your own records here.'))+'</span></div></div>'
  }
  const s=active,tag=s.day?['Today',s.other?'Other choice':'Why it matters']:['Current','Try a change'];
  const line=(lens==='local'?'':lens==='issue'?tools[s.tool][0]+' · ':s.label+' · ')+(after?s.change:s.desc);
  return '<div class="cmShell">'+controls()+'<div class="cmIntro"><div class="cmSwitch">'+tag.map((t,i)=>btn(i?'after':'before',t,'Toggle','aria-pressed="'+(+after===i)+'"')).join('')+'</div><p>'+clean(line)+'</p></div>'+askRow()+control()+'<div class="cmCols">'+chart()+card()+'</div><div class="cmFooter">'+icon('light',17)+'<span>'+clean(s.day?s.measure:after?'Check the result. '+s.measure:'These are possible effects. Confirm each handoff before assuming the next team felt it.')+'</span></div></div>';
 }
 function update(where,key){
  const root=document.getElementById('cmRoot');
  if(!root)return;
  root.innerHTML=draw();
  const narrow=root.clientWidth<810;
  const el=where==='board'?root.querySelector('#cmBoard'):where==='filter'?root.querySelector('[data-cmfilter="'+key+'"]'):where==='top'?root.querySelector('[data-cmfilter="lens"]'):where==='toggle'||where==='ask'||where==='stop'?root.querySelector('[data-cm="'+key+'"]'):narrow||lens==='record'&&!desk?root.querySelector('#cmDetail'):root.querySelector('.cmNode[data-cm="person:'+(desk||role)+'"]');
  if(!el)return;
  menus.back(el);
  if(where==='board'||where==='top'||narrow&&where==='person')el.scrollIntoView({block:'start'});
  else el.scrollIntoView({block:'nearest'});
  if(where==='stop')root.querySelector('.skTime .isOn')?.scrollIntoView({block:'nearest',inline:'center'})
 }
 document.addEventListener('change',e=>{
  const node=e.target.closest?.('#cmRoot [data-cmfilter]');if(!node)return;
  const k=node.dataset.cmfilter;
  menus.pick(node,()=>{
  if(k==='lens'){
   lens=node.value;desk='';
   if(lens==='record')openRecord(chartLinks.record[active.id]||chartLinks.record[context.c?.id||context.id]);
   else if(lens==='local')choose(base,context.role&&roles[context.role]?context.role:null);
   else{
    const s=topics.find(t=>t.id===active.id)||topics.find(t=>t.id===context.id)||topics.find(t=>t.seq.includes(role))||topics[0];
    value=by(s,lens);const list=lookup();choose(list.includes(s)?s:list[0]);
   }
  }else if(k==='value'&&lens==='record')openRecord(node.value);
  else if(k==='value'){const was=value;value=node.value;const s=lookup()[0];if(s)choose(s);else value=was}
  else choose(lookup().find(s=>s.id===node.value));
  update('filter',k)
  })
 });
 document.addEventListener('click',e=>{
  const el=e.target.closest?.('#cmRoot [data-cm]');if(!el)return;
  const [act,r,v]=el.dataset.cm.split(':'),seq=active.seq,i=seq.indexOf(role);
  if(act==='board')return update('board');
  if(act==='ask'){ask=ask===r?'':r;const a=answers()[0];if(a)role=a.role;return update('ask',el.dataset.cm)}
  if(act==='stop'){stop=Number(r)||0;desk='';return update('stop',el.dataset.cm)}
  if(act==='record'){desk='';return update('person')}
  if(act==='jump'){
   const who=desk||role;desk='';
   if(r==='record')openRecord(v);
   else{lens=r;value=v;const list=lookup();choose(list.find(s=>s.id===active.id)||list[0],r==='role'?v:list.length&&list[0].seq.includes(who)?who:null)}
   return update('top')
  }
  if(act==='go'){lens='role';value=role;choose(topics.find(s=>s.id===r));return update('top')}
  if(act==='after'||act==='before'){after=act==='after';if(i<0)role=seq[0];return update('toggle',act)}
  if(lens==='record'){desk=r;return update('person')}
  role=act==='person'?r:act==='prev'?seq[i-1]||seq[0]:seq[i+1]||seq[0];
  if(act!=='person')ask='';
  update('person');
 });
 function render(ctx={}){
  context=ctx;desk='';stop=0;base=actual(ctx)||today(ctx);lens=base?'local':'issue';
  const focus=Object.hasOwn(roles,ctx.role)?ctx.role:null;
  const source=base||topics.find(s=>s.id===ctx.id)||topics.find(s=>s.seq.includes(focus))||topics[1];
  value=source.id;choose(source,focus);
  if(ctx.record)openRecord(ctx.record,ctx.stop);
  return draw();
 }
 return {render,selected:()=>lens!=='local'?active.id:null,signals:id=>({...(Object.hasOwn(data,id)?data[id][3]:{})}),fix:id=>Object.hasOwn(data,id)?data[id][1]:''};
})();
