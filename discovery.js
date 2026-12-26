const discoveryRoom=(()=>{
 const F=fieldCases;
 const goals={
  agenda:'Set the agenda',workflow:'See how it’s done today',example:'Ask for one example',cause:'Find the cause',contrast:'Test another explanation',scale:'Get a number',impact:'Bring in Finance',attempted:'Ask what they’ve tried',goal:'Ask what good looks like',owner:'Find the owner',confirm:'Say it back',meeting:'Agree on a test'
 };
 const labels={...goals,tools:'Current tools',change:'What changed',push:'Suggest a solution',clarify:'Go deeper',unknown:'Clarification',ack:'Acknowledge'};
 const order=Object.keys(goals);
 const partial=['workflow','example','cause','contrast','scale'];
 const vpOnly=['impact','goal'];
 const moves=c=>({
  agenda:['vp','We’ve got half an hour. What would make it worth your time?',
   'Find out what they want from the half hour. They already use Ramp, so ask how it’s going before you bring anything.',
   'Can I start by walking you through our new products?','We already use Ramp. Could we talk about what’s happening with our team first?'],
  workflow:['am','Where does somebody still have to step in by hand?',
   'The VP tells you what matters. Accounting does the work. Ask about one thing you could stand there and watch.',
   'So you need automation, right?','Maybe. Which part do you mean?'],
  example:['am','Take me back to the last time that happened.',
   'One real example gives you dates to follow. Listen for a thing you can trace, like a receipt, a bill or a report.',
   'Is this a huge problem?','It depends on the week. What counts as huge?'],
  cause:['am',c.probe,
   'Stay with that example. Find the first place where it went differently from what they expected. Don’t guess why.',
   'So this must be a sync problem?','I don’t know that it was. What makes you say so?'],
  contrast:['am','How do you know it wasn’t something else?',
   'Ask for something that could prove you wrong. That’s how you tell a system problem from one person waiting on another.',
   'So that explains everything, right?','It explains this one. I haven’t checked the others.'],
  scale:['am','What did that add up to?',
   'Get a number, and find out what it covers. Keep work apart from waiting, and money at risk apart from money lost. One bad day isn’t a yearly cost.',
   'Could we call all of that savings?','Not until you show me what we’d stop paying for.'],
  impact:['vp',c.bridge,
   'Take what Accounting just told you and ask the VP about one decision. It’s fine if nothing was held up.',
   'So that delayed close and hurt profit, right?','That’s two different things. Which one are you asking about?'],
  attempted:['am','What have you tried so far?',
   'They’ve already tried something. Find out what, and what it takes to keep doing it.',
   'Why haven’t you fixed this already?','We’ve been working on it. It’s like this for a reason.'],
  goal:['vp','What would you want to be different next month?',
   'Let the VP say what better looks like. Faster, more accurate and easier to see are three different things to test.',
   'Would you like a dashboard?','What decision would it help me make?'],
  owner:['am','Who else would need to be part of fixing this?',
   'Find who has the answer and who can say yes. A meeting with everyone often means nobody owns it.',
   'Can you get the whole team on a demo?','Who do you really need, and what should they bring?'],
  confirm:['vp','I heard that '+c.signal[0].toLowerCase()+c.signal.slice(1)+' You want to change what happens next. What am I missing?',
   'Say what happened and what it changed, in their words. Let them correct you before you suggest anything.',
   'Great, I think I have everything.','What did you hear? I’d like to know before you go.'],
  meeting:['vp',c.close,
   'Suggest one small test, with a person, a day and something to look at. Decide the rest after you see it.',
   'Should I send you some information?','You can, but what are we going to do with it?']
 });
 // Keep the spoken recap consistent with the user's April, including good outcomes.
 function monthSummary(c){
   const fields=Object.fromEntries(c.records);
   if(c.key==='media'){
     const seen=c.scale.match(/showed (\$[\d,]+) left/)?.[1],left=fields['Real room on April 19'];
     const vs=c.impact.match(/put us (\$[\d,]+) over|finished (\$[\d,]+) under/);
     const decision=seen&&seen!==left?'The report said '+seen+' was left when it was really '+left+'.':'The report already had the ads in it before the next decision.';
     return decision+' The campaign finished '+(vs?vs[1]?vs[1]+' over budget.':vs[2]+' under budget.':'on budget.')
   }
   if(c.key==='supply')return 'The truck was still on its way. AP had '+fields.Unverified+' of tea it couldn’t confirm, and Sales needed a date it could promise.';
   if(c.key==='period')return 'The work arrived on April 28, so the '+fields.Cost+' belonged in April, even before anyone approved it. You counted it once and closed on time.';
   if(c.key==='people')return 'You hit both dates. It took '+fields['Receipt follow up']+' of chasing a receipt and '+fields.Coverage+' of finding someone to approve a bill. You want to know if you could do it again.';
   if(c.key==='growth')return 'Buyers wanted '+fields.Requested+' cases and you shipped '+fields.Delivered+'. Before you hire, you want to know how many more you could really sell, and what they’d earn.';
 }
 const recap=c=>c.records?monthSummary(c):({
  media:'The books came out right in the end. What mattered was the number Marketing saw when it booked the work.',
  supply:'The supplier billed for everything before the second truck came. AP needed the count, and Sales needed a date.',
  period:'The work belonged in April. You needed it counted once, even before it was approved.',
  people:'You hit the date. You want to know what it took to get there.',
  growth:'Before you add anything, you want to know what really held sales back, and what more would earn.',
  receipts:'The receipts were stuck in the reps’ inboxes, so you didn’t know what the first event cost. That’s why the second one waited.',
  coding:'The card put the cost under Sales, the report believed it, and the wrong campaign got paused.',
  approvals:'The bill went to someone who’d changed teams. By the time it was paid, the supplier was holding your next shipment.',
  commit:'Marketing signed before you saw anything. By the time the invoice came, you couldn’t change the size or the price.',
  sync:'NetSuite turned the charges away because of a retired department, so you built the forecast from a separate file.',
  adoption:'New hires were told to email their claims. The form works fine for everyone who knows it’s there.',
  physical:'The cases moved to your other site and nobody wrote it down. That’s why the reorder waited.'
 })[c.key];
 // Keep each shortcut plausible so the learner sees why it fails in context.
 const shortcut={
   media:['So the sync failed and you lost the whole charge?', 'No, the charge came through. And a wrong report isn’t the same as losing money.', 'You assumed a broken system and a loss. Check where the charge landed and which report they used.'],
   supply:['Should we fix this by approving supplier bills faster?', 'Would that make the truck come any sooner?', 'You skipped the count. Follow the cases before you call it slow approval.'],
   period:['If the payment cleared in April, we’re done, right?', 'Not really. I’d still check when the work was done, and if we counted it.', 'The day it was paid doesn’t tell you which month it belongs in. Ask when the work was done.'],
   people:['You closed on time, so the team had no trouble?', 'We closed on time. That doesn’t mean it was easy.', 'Hitting the date doesn’t show what it took. Ask who stepped in, and for how long.'],
   growth:['So you should add another sales rep?', 'Do we know there’s enough to sell, and enough people who want it?', 'Hiring only helps if you ran out of people. Check stock and demand first.'],
   receipts:['Should Accounting just send more reminders?', 'Maybe. Do the field reps know where the receipt goes?', 'A reminder only helps someone who knows what to do. Ask what new people were told.'],
   coding:['Should all spending with this vendor go to Marketing?', 'Sales still buys from that vendor too.', 'A rule that wide could just move the mistake to Sales. Compare one purchase from each team.'],
   approvals:['Would a faster bank transfer solve it?', 'First we need someone to approve the bill.', 'Find out how long it waited before anyone paid it. A faster transfer doesn’t touch that.'],
   commit:['Should we add one more person to review the invoice?', 'Could they change the price after we’d signed?', 'Find the last moment it could still be changed. By the time the invoice comes, it’s too late.'],
   sync:['Should we just retry the whole batch?', 'We tried that. I’m worried about ending up with doubles.', 'Look at the error, and at what’s already in the books, before you try again.'],
   adoption:['Should we buy a different reimbursement tool?', 'The people who’ve been here a while use this one just fine.', 'Compare what each group was told before you blame the form.'],
   physical:['Was the supplier short on the first delivery?', 'No. The count matched the bill the day it came.', 'Start from the last day the numbers matched, and follow the cases from there.']
 };
 function line(c,k){
  const m=moves(c)[k];
  if(k==='cause'&&shortcut[c.key]){m[3]=shortcut[c.key][0];m[4]=shortcut[c.key][1]}
  if(k==='confirm')m[1]=recap(c)+' What did I miss?';
  return m
 }
 const rationale=(c,k)=>({
  agenda:'Now bring in the person who does the work. Ask where someone still has to step in.',
  workflow:'Pick one real item and stay on it. Don’t jump when you hear a word you know.',
  example:'You have one real case. Now find out why it happened. Ask Accounting who had it, and when.',
  cause:c.reasoning,contrast:c.boundaries,scale:c.math,
  impact:'Put the two sides together. '+recap(c),
  attempted:'Keep what worked. Before you suggest anything, ask Finance what would make it worth it.',
  goal:'Use that to judge the test. A demo wouldn’t tell you if it worked.',
  owner:'Ask that person for a real example. The one who has it may not be the one who can say yes.',
  confirm:c.move,meeting:success(c)
 })[k];
 // Each branch presents two plausible interpretations before the customer answers.
 function listen(c,k){
   const fork={
    media:'If NetSuite refused it, look for an error. If it went in, check the department and the day of the report. It could also just be real extra spending.',
    supply:'If the cases were on the dock, ask who wrote them down. If they were on a truck, ask who could have changed the date they promised.',
    period:'If the work was done, ask when it showed up in the books. If it was only ordered, ask when it’ll be done.',
    people:'If everyone waits on one person, ask who covers for them. If that person has nothing to check, follow the receipt back to the rep.',
    growth:'If there’s tea on the shelf and orders they can’t fill, ask about people. If people could sell more than there is, ask about stock.',
    receipts:'If the receipt exists, find where it stopped. If the rep never got one, ask how they’d get a copy.',
    coding:'If it’s wrong before it posts, ask where the department comes from. If it changes on the way, compare the two systems.',
    approvals:'If it’s still waiting on a person, ask who covers for them. If it’s approved, ask what day it was paid.',
    commit:'If Finance saw it before they signed, ask about the review. If Finance first saw an invoice, ask what could still change.',
    sync:'If it didn’t post, find the error. If it did, compare what went in with what they expected.',
    adoption:'If nobody can use the form, check the form. If it’s only new people, compare what each group was told.',
    physical:'If the numbers were off on delivery day, look at receiving. If they agreed that day, follow the cases to their next stop.'
   };
   return ({
    agenda:'If the VP talks about growth, listen for what has to stay the same size. If Accounting talks about speed, listen for a date. Is it the same problem?',
    workflow:'Listen for what they do. Chasing, retyping and waiting each point to a different person. Use their word, and ask about the last one.',
    example:'Write down the date, the amount and who had it. Leave blank anything they haven’t told you.',
    cause:fork[c.key],
    contrast:'Try to prove your first idea wrong. '+fork[c.key],
    scale:'Ask what they counted, for how long, and out of how many. One big charge can take a minute. A hundred small ones can take a week.',
    impact:'Listen for a decision, who made it and what they knew that day. If nothing changed, ask what it took to hit the date.',
    attempted:'Did it fix the cause, or does someone have to do it again every month? Give them credit for what works.',
    goal:'Better for whom? Less chasing helps Accounting. An earlier decision helps the VP. Agree on which one you’d measure.',
    owner:'The person who feels it, the person who has the record and the person who can change the rule may be three different people.',
    confirm:'Stop talking after you say it back. If they correct you, that’s useful. Repeat the part they changed before you suggest anything.',
    meeting:'A yes counts when the right person will bring the right record. If they hesitate, ask which part is hard.'
   })[k]
 }
 function repair(k,c){
  if(k==='cause'&&shortcut[c?.key])return shortcut[c.key][2];
  return ({
    agenda:'You’re asking to pitch before either of them has said what matters.',
    workflow:'“Automation” is an answer. You don’t know yet what takes the time.',
    example:'Two people can both say “huge” and mean different things.',
    cause:'A sync can work and still carry the wrong department. You gave them an answer before you checked.',
    contrast:'You’re asking them to agree. A fact that proves you wrong is worth more.',
    scale:'Time, risk and spending are three different things. Adding them up makes a saving that isn’t there.',
    impact:'That’s two claims in one. If they say yes, you won’t know to which. Ask what changed for the VP.',
    attempted:'Now they have to defend themselves. Ask how they’ve kept it going.',
    goal:'You offered a screen before you knew which decision it was for.',
    owner:'You asked for a room full of people without saying who has the answer.',
    confirm:'They never heard what you took from it, so they can’t correct it.',
    meeting:'“I’ll follow up” gives nobody a reason to bring anything or decide anything.'
  })[k]
 }
 const core=t=>['example','cause','impact'].every(k=>t.has(k));
 // One month holds one of each event. Say so before giving the numbers.
 function once(c){
  const f=Object.fromEntries(c.records||[]);
  return ({media:'Once that I know of. ',supply:'Once, on our first order. ',people:[f['Receipt follow up'],f.Coverage].some(v=>v&&v!=='0 min')?'Once this month. ':'It didn’t happen this month. ',growth:f.Requested!==f.Delivered?'On one of our two orders. ':'It didn’t happen this month. '})[c.key]||''
 }
 function reply(c,k,r,t){
  const am=r==='am';
  if(k==='agenda')return am?'I’d like one thing my team can try next week.':'Let’s look at one real case and see if anything needs to change.';
  if(k==='confirm')return am?'That’s right on my side. '+c.contrast:'That’s how I’d put it. You didn’t miss anything.';
  if(k==='meeting')return 'That works. Send the invite and say what to bring. '+c.goal;
  if(k==='attempted'&&am)return c.tried;
  if(k==='workflow')return c.signal;
  if(k==='tools')return c.days?'Ramp for spending and NetSuite for the books. Sales and stock have their own systems.':'Ramp and NetSuite. I’d have to check exactly what’s switched on.';
  if(k==='change')return c.days?'We went into stores in April. The field team and the wholesale orders were both new.':'We’re in more stores now. It’s the same accounting team.';
  if(k==='ack')return 'Sure. What else?';
  if(['owner','attempted'].includes(k)&&!am)return smallTalk.fromVP(k==='owner'?c.owner:c.tried);
  return c[k]||(am?'Do you mean the last time, how it happened, or what we tried?':'Do you mean what I knew, what I decided, or what I’d want next time?')
 }
 // Only recognize a test that refers to a record on this particular path.
 const evidence={
   media:[/\b(ad|ads|marketing report|budget|campaign|original report|april 11 (?:charge|transaction)|creative|shoot|agency|field media|department|coding|default|media spend|card charge|card limit|original charge|agency charge|charge and the report|report to the charge|charge with the report|launch funds|cost center|april 19)\b/, 'the original charge and the report used to approve creative work'],
   supply:[/\b(orders?|purchase orders?|po|104|invoice 882|delivery|receipts?|trucks?|shipment|receiving record|warehouse count|cases|supplier bill)\b/, 'the order, supplier bill and both warehouse receipts'],
   period:[/\b(accruals?|reversals?|period|cutoff|ledger|card charge|pending charge|reconciliation|creative work|april 28)\b/, 'the service date, card activity and April ledger'],
   people:[/\b(receipts?|exceptions?|approvals?|coverage|backup|reviewer|evidence|time spent|display charge|invoice 882|proof|unplanned effort)\b/, 'one receipt and the approval history for invoice 882'],
   growth:[/\b(orders?|demand|forecast|staffing|capacity|inventory|sales volume|gross profit|stock|cases|hiring|units|headcount)\b/, 'the orders against stock and available rep capacity'],
   receipts:[/\b(receipts?|proof|evidence|substantiation|forwarding|card charges?|inbox)\b/, 'the charge and when the rep supplied proof'],
   coding:[/\b(departments?|defaults?|campaign|cost centers?|coding|marketing charges?|sales charge|booth charge|allocation)\b/, 'a campaign charge and a genuine Sales purchase'],
   approvals:[/\b(approvals?|approvers?|backup|routes?|routing|reviewer|delegation|coverage|invoices?|bills?)\b/, 'one delayed invoice and its approval route'],
   commit:[/\b(signature|proposal|intake|scope|signed|requests?|procurement|commitments?|contracts?|purchase order)\b/, 'one signed proposal and when Finance first saw it'],
   sync:[/\b(sync|rejections?|rejected|mapping|department|errors?|failed|logs?|posting|integration|codes?|ledger)\b/, 'one rejection message and the original entry'],
   adoption:[/\b(orientation|training|email|handout|onboarding|claims?|form|reimbursement|instructions?|mailbox)\b/, 'the onboarding instructions and a new hire’s first claim'],
   physical:[/\b(transfers?|moves?|counts?|site logs?|locations?|inventory|movements?|stock|cases)\b/, 'both site logs for one transfer']
 };
 const clean=q=>q.toLowerCase().replace(/[’']/g,'').replace(/(\d),(?=\d)/g,'$1').replace(/\s+/g,' ').trim();
 const hypothetical=s=>/\b(what (?:would|might|could) (?:you|we|they|that|it|have)|would (?:you|that|it|anything) have|would .* (?:still|change|differ)|would .*have (?:done|approved|changed|spent|committed|made|decided)|how (?:would|might) .*(?:have|decision)|had you (?:seen|known)|if you(?:d)? (?:known|seen|had|knew)|in hindsight|looking back|what if)\b/.test(s)&&/\b(differently|different|decision|instead|earlier|known|seen|before|committed|approved|change[ds]?|done|waited|cut|signed|gone ahead|hindsight)\b/.test(s);
 function conflict(c,q){
   const s=clean(q);
   const claims=re=>s.split(/(?:[.;!?]|\b(?:but|instead|and|whereas)\b)/).some(p=>re.test(p)&&!/(?:\b(?:not|no|never|without|wasnt|didnt|isnt|doesnt|werent|wouldnt|hasnt|any|whether|if|unless|avoided|prevented|ruled out)\b)/.test(p.replace(/if i (?:heard|understand|understood).*?(?:correctly|right)/,'')));
   const wrong=(a,note)=>({ok:false,flag:'conflict',skill:'confirm',a,note});
   if(['media','coding','period'].includes(c.key)&&claims(/(?:netsuite|sync|ledger|posting|entry|integration|charge).{0,30}(reject|fail|blocked|broke|error)|failed (sync|post)|rejected (the )?(charge|entry)|sync failure|sync error/)){
     return wrong('That’s not quite it. '+c.contrast+(c.key==='media'?' And the charge isn’t the same as what we went over by.':''),'Check whether the entry actually failed. Separate what the system accepted from what someone saw on a report. '+c.boundaries)
   }
   if(['media','coding','period'].includes(c.key)&&claims(/lost (?:you )?(?:\$?[\d.]+ (?:in |of )?)?(?:profit|cash|revenue)|(?:profit|cash|revenue) (?:fell|drop|loss|lost|decreas)|(?:hurt|reduced|lowered|cut) (?:your |the |company )?profit|cost you \$?\d+ in (?:lost )?profit/)){
     return wrong('I wouldn’t call it a loss. '+c.impact,c.key==='period'?'Ask what the result looked like before and after the adjustment.':'Separate what was spent, where it appeared and any decision that followed. Ask Finance what actually changed before claiming a loss.')
   }
   if(c.key==='media'){
     const excess=c.impact.match(/put us (\$[\d,]+) over/)?.[1];
     const stated=s.match(/(?:over(?:spent| by| budget by)?|exceeded (?:the )?(?:budget|plan) by)\s*\$(\d+)|\$(\d+)\s*(?:over|overspend)/);
     if(stated&&Number(stated[1]||stated[2])!==Number(excess?.replace(/\D/g,'')||0))return wrong('That’s not the number I have. '+c.impact,'Compare the combined plan to actual commitments. '+c.math);
   }
   if(['people','period'].includes(c.key)&&claims(/(?:missed|delayed|late|pushed back) (?:the |our |your |april )*(?:deadline|close)|close (?:was |ran )?(?:late|delayed)/))return wrong('We still closed on April 30. '+c.impact,'Ask what it took to hit the date. A backlog doesn’t prove a missed deadline.');
   if(['people','receipts','approvals','sync','adoption','commit','supply','physical','growth'].includes(c.key)&&claims(/(?:saved|save|lost|wasted|recovered|guarantee[ds]?) \$\d|\$\d+(?:k)? (?:in |of )?(?:cash |guaranteed )?(?:savings|losses|lost revenue)/))return wrong('We don’t know that number. '+c.scale,c.boundaries);
   if(c.key==='sync'&&claims(/(?:netsuite|ledger) accepted|posted (?:successfully|correctly)|sync (?:went through|succeeded|worked)/))return wrong('That one never made it into NetSuite. '+c.contrast,c.reasoning);
   return null
 }
 // Where the fix lives when it isn't in the software.
 const elsewhere={supply:/\b(?:sales|promis\w*|dates?|buyer|retailer|truck|supplier)\b/,physical:/\b(?:operations|warehouse|transfers?|moves?|sites?|logs?)\b/,adoption:/\b(?:handout|onboarding|training|new (?:hires?|reps?)|instructions|field lead)\b/,growth:/\b(?:sales|operations|demand|stock|capacity|forecast|reps?)\b/};
 function success(c){
  return ({
    media:'Check that the campaign charge reduces the right budget before the next approval. A real Sales purchase should stay in Sales.',
    supply:'Check that AP can see what was billed next to what came in. Ask Sales how they check before they promise a date.',
    period:'Follow the cost into the right month, once. If it was an estimate, check that it comes back out when the real charge goes in.',
    people:'Count the minutes on the next few. Check that they still pay and close on time.',
    growth:'Check that customers would really buy more, and that what those cases earn covers the new cost.',
    receipts:'Count how many of the next ten charges have a receipt before Accounting asks.',
    coding:'Check two purchases from the same vendor. The campaign one and the Sales one should land in different departments.',
    approvals:'Follow one absence. Check that the right person can step in, and that they’re allowed to.',
    commit:'See if the next request reaches Finance while the price and size can still change.',
    sync:'Check that the fixed entry goes in once, under the right department.',
    adoption:'Watch a new hire send a claim with only the new handout. See if AP still has to type it in.',
    physical:'Follow one move, and check that both sites update their counts before the next order.'
  })[c.key]
 }
 function closing(c,q){
   const s=clean(q),[named,record]=evidence[c.key],anchor={test:x=>named.test(x)||/\b(?:that|this|the (?:same|last|original|first|next)) (?:one|example|charge|bill|order|receipt|entry|claim|count|invoice|report|record|case|transfer|contract|proposal|delivery)\b/.test(x)};
   const miss=(a,note,flag='loose')=>({ok:false,flag,skill:'meeting',a,note});
   const wrong=conflict(c,q);if(wrong)return wrong;
   if(leaves(s.replace(/[^a-z0-9$?.!, ]/g,' '))&&!(!quiet(c)&&elsewhere[c.key]?.test(s))){
     const named=evidence[c.key][0].test(s),when=/\b(?:if|until|unless|when|once|again|revisit|check (?:back|in)|next (?:month|quarter|cycle|campaign|time)|watch)\b/.test(s);
     if(quiet(c))return {ok:true,note:'Leaving it alone fits what they told you. '+(when?'You also said when you’d look again.':'Say what would make you look again.')+(named?'':' Name the record that convinced you.')};
     if(s.split(/\s+/).length<26||!anchor.test(s))return miss('We’d go into next month with the same gap.','Part of this may be worth leaving alone. '+c.move,'fit')
   }
   if(c.key==='media'){
     const issue=campaignTurn(c,q,'meeting',new Set(['impact']));
     if(issue?.flag==='conflict')return {ok:false,...issue};
   }
   if(s.split(/\s+/).length<5)return miss('What would we actually do?','Give the owner a clear task, a record and a day.');
   const mismatch=[[/bill pay/,['approvals','supply','people']], [/procurement module|purchase requests/,['commit','supply']], [/reimbursement/,['adoption']], [/travel (?:booking|policy|spend|budget)|payroll system|expense policy|hotel rates|meal policy/,[]], [/receipt matching/,['people','receipts']]].some(([rx,ids])=>rx.test(s)&&!ids.includes(c.key));
   if(mismatch||(!c.id&&/demo|buy|sell|upgrade|roll out|sign up|implement ramp/.test(s)))return miss('How would that fix what we just told you?','Stay with this case. Ask to check '+record+'. '+c.boundaries,'fit');
   if(!/\b(owner|accounting|controller|finance|manager|field lead|marketing|sales|receiving|operations|procurement|ap|warehouse|administrator|rep|analyst|supervisor|ops|it lead|admin|vp|accountant)\b/.test(s))return miss('Who’d do that?','Bring someone who owns the evidence. '+c.owner);
   const meetingDay=s.replace(/\b(?:posted|visible|shown|approved|received|recorded|available|record|saw|used|charge|report|transaction|order|bill|charged|agreed|invoice|signed|paid) (?:on|by|for) (?:the )?(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w* )?\d{1,2}(?:st|nd|rd|th)?\b/g,'').replace(/\b(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w* \d{1,2}(?:st|nd|rd|th)?|(?:mon|tues|wednes|thurs|fri|satur|sun)day(?:s)?)\s+(?:(?:campaign|monthly|budget|original)\s+)?(?:report|charge|purchase|invoice|shoot|approval|decision|transaction|document|entry|statement|record|order|receipt|bill|balance|numbers|data|ledger)\b/g,'');
   if(!/\b(?:monday|tuesday|wednesday|thursday|friday|tomorrow|mon|tue|tues|wed|thu|thurs|fri)\b|(?:meet|schedule|reconnect|check in|follow up|revisit|catch up|regroup|join|review together)(?: on| for)? (?:the )?(?:\d+(?:st|nd|rd|th)|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w* \d{1,2})\b/.test(meetingDay))return miss('Which day would work?','Offer a specific day to check '+record+'.');
   if(!/\b(walk|test|inspect|verify|check|measure|compare|review|bring|trace|map|validate|pilot|follow|audit|pull|reconcile|look at|run through|replay|confirm|assess|try|examine|match|watch|count|see (?:if|whether|where|how|what)|go through|go over|sit with|sit down with|open)\b/.test(s))return miss('What would we be checking?','Name the check. Have the owner compare '+record+'.');
   if(!anchor.test(s))return miss('What should we bring?','Make the test specific to this example. Ask to inspect '+record+'.','fit');
   const proof=/\b(?:if|so that|should|success|works? if|we(?:ll| will) know|expect|measure|count how|before and after|compare|wrong if|goal|less|fewer|zero|no more|without)\b/.test(s);
   return {ok:true,note:'You named a person, a day and a record. '+(proof?'':'Add the result that would prove you right or wrong. ')+success(c)}
 }
 // Leaving something alone is a recommendation too. It fits when the current setup already did its job.
 const quiet=c=>/^Keep the (?:existing|current)/.test(c.move||'');
 const leaves=s=>/\b(?:leave (?:it|this|that|things|everything|your \w+|the \w+(?: \w+){0,2}) (?:alone|as (?:is|they are|it is)|the way)|(?:no|not) (?:a )?change (?:needed|here|at all)|nothing (?:to|needs?(?: to)?|here needs to) (?:change|be changed|fix|be fixed)|keep (?:it|this|things|your \w+(?: \w+)?|the \w+(?: \w+){0,2}) (?:as is|as it is|the way|the same)|(?:dont|do not) (?:think you |really )?need (?:anything|a (?:new )?(?:tool|product)|another|to change|more)|(?:wouldnt|would not|dont|do not) (?:change|recommend|sell|pitch|add|touch) (?:a |any)?(?:thing|new|product|tool|it|this)|no (?:new )?(?:product|tool|purchase|sale) (?:here|needed|is needed)|do nothing)\b/.test(s);
 // Plain phrasings the keyword rules used to miss. Only a clear match counts, and everything else falls through.
 function hear(c,q,r){
  const s=clean(q).replace(/[^a-z0-9$?.!, ]/g,' ').replace(/\s+/g,' ').trim(),vp=r==='vp',has=(...x)=>x.some(y=>y.test(s));
  if(order.some(k=>clean(line(c,k)[1])===clean(q)))return '';
  if(leaves(s)&&!/\?$/.test(s))return 'leave';
  if(has(/\bwhat (?:am|did) i (?:miss|missing|get wrong)\b/,/\bam i missing (?:anything|something)\b/,/\bcorrect me\b/,/\bis that fair\b/,/\bdoes that match\b/)&&s.split(' ').length>6)return 'confirm';
  if(has(/^(?:can|could|may|let) (?:i|me|us|we) (?:just |quickly )?(?:show|demo|walk) you (?:through )?(?:our|ramp|how ramp|the (?:new|product|tool)|a (?:demo|product|feature|tool))/,/^have you (?:tried|considered|seen|thought about) (?:ramp|our|using|turning|adding|buying)/,/\bramp (?:budgets|bill pay|procurement|travel|plus|intelligence)\b/))return 'push';
  if(has(/\bwhere do you (?:spend|lose) (?:the )?(?:most|more)/,/\bwhat (?:eats|takes) (?:up )?(?:the )?most\b/,/\bwhich (?:part|step) (?:takes|costs) (?:the )?most\b/))return 'workflow';
  if(has(/\bwhat does (?:your|the) (?:current )?(?:tool|system|setup|process) do well\b/,/\bwhat (?:works|is working) well\b/,/\bwhats working\b/))return 'tools';
  if(has(/\bwhat (?:increased|grew|went up) first\b/,/\bwhat (?:has )?changed (?:as|since) you grew\b/))return 'change';
  if(has(/\bwhen (?:did|was) (?:accounting|anyone|somebody|someone|they|it|the \w+(?: \w+)?|your team) (?:fix|catch|correct|notice|find|found|spot|arrive|come|came|land|show up|post|delivered|corrected|fixed|caught|deliver)/,/\bhow did (?:it|that|this|the \w+(?: \w+)?) (?:get|end up|wind up) (?:coded|into|in|to|put|filed|posted|under|marked|labeled|labelled)\b/))return 'cause';
  if(has(/\bwhat would you (?:like|want|love|need) (?:to (?:see|change|have|know)|next|from)/,/\bwhat would (?:success|good|better) (?:look|be)\b/,/\bwhat would (?:you|have to) (?:protect|keep|hold|stay|break)\b/,/\bwhat (?:has|needs) to (?:keep working|hold up)\b/))return 'goal';
  if(vp&&has(/\bwhat (?:number|balance|figure|amount|total) (?:did|were|was) you (?:see|saw|use|using|have|look|looking)/,/\bwhich (?:number|balance|figure) (?:did|were) you\b/)&&c.key==='media')return 'scale';
  if(vp&&(has(/^did (?:it|this|that|the \w+(?: \w+)?) (?:really |actually )?(?:hurt|affect|delay|slow|change|cost|matter|set you back|push back)\b/,/\bwould you have (?:reported|signed|told|shown|promised|planned)\b/,/\bwere you surprised\b/)))return 'impact';
  if(vp&&c.key==='media'&&has(/\b(?:tell|told|warn|mention|flag)\w*\b.*\b(?:ads?|charge|agency|balance|before)\b/))return 'scale';
  if(!vp&&has(/\b(?:still|gets?|get) done by hand\b/,/\bby hand\b/,/\bwhat still (?:needs|takes|has to)\b/)&&!has(/\bhow (?:many|often|long)\b/))return 'workflow';
  if(has(/^which report\b/))return vp?'impact':'workflow';
  if(vp&&has(/\bhow (?:much|far|badly) (?:did|were|was) .*\b(?:go(?:ne)?|went|end up|run|ran|come in|spend)?\s?over\b/,/\bwhich (?:campaign|project|launch|team) (?:lost|paid|gave|had to|suffered|took)\b/))return 'impact';
  if(vp&&has(/\bwhat (?:are|were) you (?:most )?(?:worried|nervous|concerned)\b/,/\bwhat (?:worries|concerns) you\b/,/\bwhat keeps you up\b/))return 'goal';
  if(has(/\bwhat did (?:you|the team|accounting) (?:do|try) (?:about|to fix|to stop)\b/,/\bhow did (?:you|the team|accounting) (?:handle|deal with|respond to) (?:it|this|that)\b/))return 'attempted';
  if(!vp&&has(/\bis (?:that|this|it) (?:normal|typical|usual|common)\b/))return 'scale';
  if(['media','coding'].includes(c.key)&&has(/\b(?:what|why|how|who)\b.*\bdefault(?:s|ed)?\b/)&&!has(/\bif\b/,/\bwho (?:can|could|should|would|owns?|needs?|gets to)\b/))return 'cause';
  if(vp&&has(/\bwhy did (?:you|finance) (?:still |even )?(?:approve|sign|say yes|go ahead|agree|commit|choose|pick)/,/\b(?:did|does) (?:it|that|this|any of (?:it|this)) (?:really |actually |even )?matter\b/,/\bwhy (?:does|did) (?:it|that|this) matter\b/))return 'impact';
  const by={
   supply:()=>vp&&has(/\bhow did (?:the )?(?:retailer|buyer|customer|store|sales)\b.*\b(?:take|react|respond|feel|handle)\b/)?'impact':has(/\bwhere (?:were|was|are|is) (?:the )?(?:other|rest|remaining|missing|cases|goods|tea|second)/,/\b(?:were|was) (?:they|it|the \w+(?: \w+)?) (?:on|at|in|still|sitting) (?:the |a )?(?:dock|truck|warehouse|transit|road|on|with)/,/\bwas (?:the )?(?:count|truck) (?:wrong|late|off)\b/)?'cause':
    vp&&has(/\bwhat did (?:the )?(?:retailer|buyer|customer|store) (?:get|say|do|receive|want|end up)/,/\bwhat did sales (?:promise|offer|tell|commit)/,/\bdid (?:you|we|it|they) lose (?:the |a |that )?(?:sale|customer|order|buyer|retailer)/,/\bwhat did (?:the )?(?:wait|waiting|delay|hold) (?:cost|do|mean)/)?'impact':
    has(/\b(?:pay|paid) (?:the supplier |it |them |the bill )?late\b/,/\b(?:supplier|bill) paid (?:on time|late)\b/,/\bpay (?:the supplier|it|the bill) on time\b/)?'ontime':'',
   people:()=>vp&&has(/\b(?:delay|push back|hold up|slow) (?:the )?(?:close|deadline|books)\b/,/\b(?:miss|make|hit) (?:the |your )?(?:deadline|close|date)\b/,/\bclose on time\b/,/\b(?:need|hire|add) (?:another|more|an extra) (?:person|people|headcount|hire|staff)/)?'impact':'',
   period:()=>vp&&has(/\bhow (?:far|much) (?:off|wrong|too high)\b/,/\bhow far off\b/,/\bhow (?:off|wrong) was\b/)?'impact':'',
   growth:()=>has(/\brun out of\b/,/\bsold out\b/,/\bwas it (?:a )?(?:staffing|people|stock|inventory|capacity|demand)\b/)?'cause':vp&&has(/\b(?:rep|reps|hire|person) (?:would )?(?:pay|pays|pay back) (?:for )?(?:itself|themselves|themself|off)\b/,/\bworth (?:hiring|another|a second|adding|buying|ordering|stocking|it)\b/,/\bhow did the (?:second|first|other|last) (?:order|launch|sale) go\b/,/\bshould (?:you|we) hire\b/)?'impact':''
  }[c.key];
  return by?.()||''
 }
 // What Accounting says when someone tests another explanation. A plain yes or no, true for the April on the table.
 function check(c,what){
  const f=Object.fromEntries(c.records||[]),n=t=>Number(String(t||'').replace(/\D/g,'')),charged=c.example.match(/charged us (\$[\d,]+)/)?.[1];
  const own=({
   media:()=>({receipt:'No. The receipt came with the charge.',sync:'No. NetSuite took it the first time.',amount:'The amount was right. The agency charged '+charged+'.',twice:'No. It’s in there once.',approval:'No. The card allowed it, so nobody had to approve it.',approved:'Nobody had to approve it. The card allowed it.',close:'No. We closed on April 30.',bill:'No. The agency’s charge was right. '+(f['Posted to']==='Sales'?'Only the department was off.':'So was the department.'),late:'No. It went on the card, and the card gets paid in May.'}),
   supply:()=>({receipt:'We had a count for '+n(f['First receipt'])+' cases. The rest hadn’t arrived.',sync:'No. This one was about cases, not systems.',amount:'The price and the quantity matched our order. We just didn’t have all the cases yet.',bill:'No. The price and the quantity matched our order. We just didn’t have all the cases yet.',count:'No. The count was right. The rest was on a truck.',twice:'No. One order, one bill.',approval:'Not then. It was waiting for the second truck.',approved:'Not until the second truck came.',lost:'No. The other '+(n(f['PO 104'])-n(f['First receipt'])).toLocaleString('en-US')+' were on a truck.',close:'No. We closed on April 30.'}),
   period:()=>({receipt:'No. We had what we needed. It was waiting for approval.',sync:'No. Nothing failed. It hadn’t been approved yet.',amount:'The amount was right. It was '+f.Cost+'.',twice:f['April record']==='Accrual'?'Not if the May reversal goes in. That’s the part I’d check.':'No. The real charge posted in April, so there’s nothing to reverse.',close:'No. We closed on April 30.',late:'No. It was on the card. Nothing was overdue.',bill:'No. The charge was right. It just hadn’t been approved.'}),
   people:()=>({sync:'No. Nothing failed.',late:'No. The supplier was paid on time.',close:'No. We closed on April 30.',bill:'No. The bill and the count agreed by then.',amount:'The amounts were right.',twice:'No. Everything’s in there once.',receipt:n(f['Receipt follow up'])?'It wasn’t lost. It was sitting in the rep’s email.':'No. The rep forwarded it straight away.',approval:n(f.Coverage)?'Yes. The reviewer was out and nobody was set to cover.':'No. We’d named a backup.',approved:n(f.Coverage)?'Yes, once we found someone who could.':'Yes. The backup approved it.'}),
   receipts:()=>({sync:'No. It went through fine.',amount:'The amount was right. I just couldn’t see what it was for.',approval:'No. We weren’t waiting on a manager.',twice:'No. It’s in there once.',lost:'No. It was in the rep’s email the whole time.'}),
   coding:()=>({sync:'No. It synced fine. It was already wrong in Ramp.',receipt:'No. We had the receipt.',amount:'The amount was right. The department wasn’t.',twice:'No. It’s in there once.'}),
   approvals:()=>({amount:'The price and the quantity were right.',bill:'No. The bill was right.',count:'No. Everything arrived.',sync:'No. Nothing failed.',lost:'No. Everything arrived.'}),
   commit:()=>({late:'No. We paid it on time.',amount:'It was what they’d signed for.',bill:'No. The invoice matched what they’d signed.',sync:'No. Nothing failed.'}),
   adoption:()=>({sync:'No. The form works fine.',lost:'No. They were all in the inbox.'}),
   physical:()=>({bill:'No. The bill was right.',amount:'We paid the right amount.',count:'No. Both counts were right. The cases had moved.',twice:'No. One order, one bill.',sync:'No. Nothing failed.'}),
   growth:()=>({sync:'No. We sold what we could ship.',bill:'No. Every order we delivered was invoiced.',amount:'No. Every order we delivered was invoiced.',twice:'No. Each order went out once.',close:'No. We closed on April 30.'})
  })[c.key]?.()?.[what];
  return own||''
 }
 // What would make the work easier for the person doing it. Finance has its own answer.
 function easier(c){
  const f=Object.fromEntries(c.records||[]),some=v=>v&&v!=='0 min';
  if(c.key==='media')return f['Posted to']==='Sales'?'The right department before the charge posts. Then I’m not moving anything at the end.':'Keep it like this. I’d want the next team’s card to work the same way.';
  if(c.key==='people')return some(f['Receipt follow up'])?some(f.Coverage)?'The receipt arriving with the charge, and a second person who can approve.':'The receipt arriving with the charge.':some(f.Coverage)?'A second person who can approve.':'Nothing. This month was easy.';
  return ({supply:'The count, the order and the bill in one place, so I’m not the one matching them.',period:'Hearing about finished work before the last day.',growth:'One number for demand that Sales and Procurement both use.',receipts:'The proof arriving with the charge, so I only ask once.',coding:'Not moving the same charges every month.',approvals:'Knowing who can approve when someone’s away.',commit:'Seeing the request before anyone signs.',sync:'An error that tells me which field to fix.',adoption:'Every new rep getting the same instructions.',physical:'Both sites writing down the same transfer.'})[c.key]||c.goal
 }
 // How Finance came to know. The date matters, because a decision can come first.
 function told(c){
  const f=Object.fromEntries(c.records||[]),seen=c.scale.match(/showed (\$[\d,]+) left/)?.[1];
  return ({media:seen===f['Real room on April 19']?'It was in the report on April 19.':'Accounting moved the ads on April 30. That’s when I saw it.',supply:'AP held the bill on April 10 and told me why.',period:'Accounting raised it on April 29, before we signed.',people:[f['Receipt follow up'],f.Coverage].some(v=>v&&v!=='0 min')?'People told me it was a scramble. No report showed it.':'There was nothing to find. It was a quiet month.',growth:f.Requested===f.Delivered?'There was nothing to find. We filled every order.':'Sales told me the buyer wanted more than we shipped.',receipts:'Accounting told me they were still chasing receipts.',coding:'Accounting told me. We’d already paused it.',approvals:'The supplier called.',commit:'The invoice landed on my desk.',sync:'The two reports didn’t match.',adoption:'Somebody on the field team asked where their money was.',physical:'I asked how much we had, and got two answers.'})[c.key]||''
 }
 // The shape of a question says what it wants. “When”, “why” and “where” ask for a cause. “Who can change it” asks for an owner.
 // It runs after the exact rules. Proposals, recaps and claims fall through to their own checks.
 const other={
  twice:/\b(?:twice|duplicate\w*|double (?:count\w*|post\w*|pa\w*|book\w*))\b/,
  count:/\bcount\w*\b.*\b(?:wrong|off|right|correct|mistake|short)\b|\bmiscount\w*\b/,
  close:/\b(?:clos(?:e|ed|ing)|deadline|month end|books)\b.*\b(?:slip\w*|late|on time|delay\w*|push\w*|miss\w*|move\w*)\b|\b(?:miss(?:ed)?|slip\w*|delay\w*|push\w* back|hit|make|made|blow|blew|hold up|held up)\b.*\b(?:clos(?:e|ing)|deadline)\b/,
  late:/\b(?:pay|paid|paying|payment)\b.*\b(?:late|overdue)\b|\blate (?:payment|fee)s?\b|\boverdue\b/,
  receipt:/\breceipts?\b.*\b(?:missing|lost|there|attached|on file|with it|late|come in|came in|arrive\w*|wrong)\b|\b(?:missing|lost|no|lose)\b.*\b(?:receipts?|paperwork|documents?)\b/,
  approved:/\b(?:approved|signed off)\b(?!.*\b(?:late|wait\w*|slow\w*)\b)/,
  approval:/\b(?:wait\w*|late|stuck|slow|held up|missing|forgot\w*|problem|delay\w*|need\w*)\b.*\bapprov\w*\b|\bapprov\w*\b.*\b(?:wait\w*|late|stuck|slow|held up|missing|problem|delay\w*|issue)\b/,
  sync:/\b(?:sync\w*|connection|integration|netsuite|systems?|ledger|software|entry|charge|card)\b.*\b(?:fail\w*|reject\w*|errors?|broke\w*|down|issue|problem|glitch|working|go through|accept\w*|bounce\w*)\b|\b(?:fail\w*|reject\w*|errors?|glitch|broken|bug)\b.*\b(?:sync\w*|connection|integration|netsuite|systems?|ledger|entry|charge|post\w*)\b|\bsync (?:problem|issue|error)\b|\bfail\w* to (?:post|sync)\b|\btechnical\b|\berror (?:message|code)\b|\b(?:integration|sync|system|connection)\b.*\b(?:drop\w*|lose|lost|miss\w*)\b/,
  lost:/\b(?:lost|stol(?:e|en)|steal\w*|theft|damaged|disappear\w*)\b/,
  bill:/\b(?:bill|invoice)\b.*\b(?:wrong|mistake|errors?|problem|issue|correct|right|off|itself|fake)\b|\b(?:problem|issue|mistake|error|wrong) (?:with|on|in) (?:the |that |their |this )?(?:bill|invoice|order)\b/,
  amount:/\b(?:amount|price|total|cost|charge|quantity)s?\b.*\b(?:right|correct|wrong|off|too (?:high|much))\b|\bovercharg\w*|\boverbill\w*|\b(?:bill|charg)\w*\b.*\btoo much\b/
 };
 const really={people:['approval','receipt'],period:['approval','approved'],receipts:['receipt'],approvals:['approval','late'],sync:['sync'],physical:['lost']};
 // “So the bill was fine, and it sat with someone who left?” is a summary, whatever words are in it.
 const sums=(q,s)=>/^\W*(?:(?:ok|okay|right|alright|got it)\W+)?so\b/i.test(q)&&s.split(' ').length>5
  &&!/^(?:what|whats|which|who|whos|whose|where|when|why|how|can|could|would|should|did|do|does|is|are|was|were|has|have|had|will|may|tell|walk|talk|show|help|give|if|let|lets|maybe|i|we|lets|thanks|thank)\b/.test(s)
  &&(!/\b(?:monday|tuesday|wednesday|thursday|friday|tomorrow)\b/.test(s)||/\b(?:was|were|sat|waited|went|had|got|missed|paid|came|left|took|stayed|ended|arrived|did not|was not)\b/.test(s)&&!/\bwill\b/.test(s))
  &&!/\b(?:lost|saved?|lose) \$|\b(?:is that|did i|right|correct)\b/.test(s);
 function place(c,q,r){
  const s=clean(q).replace(/[^a-z0-9$?.!, ]/g,' ').replace(/\b(what|who|where|when|how|why)(?:s|re|d|ll|ve)\b/g,'$1').replace(/\b(did|was|were|is|are|could|has|had|does|do|would|should)nt\b/g,'$1 not').replace(/^(?:(?:ok|okay|and|so|but|well|got it|i see|thanks|sorry|great|then|hi|hey)[ ,.!]+)+/,'').replace(/\s+/g,' ').trim();
  const vp=r==='vp',has=(...x)=>x.some(y=>y.test(s)),yes=/^(?:did|was|were|is|are|could (?:it|this|that|the)|might|has|had|does|do|any|anything)\b/.test(s);
  if(order.some(k=>clean(line(c,k)[1])===clean(q)))return null;
  if(!/\?\s*$/.test(q.trim())&&!/^(?:what|which|who|whose|where|when|how|why|did|do|does|was|were|is|are|has|have|had|any|tell|walk|talk|show|help|could (?:it|this|that|the)|if you could)\b/.test(s))return sums(q,s)?{k:'confirm',say:'',note:'',clear:false}:null;
  const at=(k,say='',note='',clear=false)=>({k,say,note,clear});
  if(vp&&has(/\bwhat (?:(?:does|did|is|was|has|would|do) )?(?:it|that|this|all (?:of )?(?:it|this|that)|the (?:delay|wait|waiting|mistake|error|gap|overrun|backlog|mix ?up|rework|chasing)|an? (?:late|slow|missed|wrong) \w+)\b(?: \w+){0,2} cost(?:s|ing|ed)?\b/)&&!has(/\bto (?:buy|run|make|ship|hire|fix)\b/))return at('impact','','',true);
  if(has(/^who (?:can|could|should|would|needs?|has to|gets to)\b/)&&!goods.test(s))return at('owner');
  if(has(/\bwhat would you\b.*\bnext (?:time|month|launch|campaign|quarter|one|order|close)\b/))return vp?at('goal'):at('goal',easier(c),'That’s what would help Accounting. Ask Finance which decision it would change.');
  const extra=common(c,s,vp,has,at);if(extra)return extra;
  if(sums(q,s))return at('confirm');
  if(/^\W*so\b/i.test(q)&&/\b(?:monday|tuesday|wednesday|thursday|friday|tomorrow)\b/.test(s)&&/\b(?:will|going to|brings?|meets?|checks?)\b/.test(s))return at('meeting');
  if(has(/\bhow would you (?:like|want|prefer)\b/))return vp?at('goal'):at('goal',easier(c),'That’s what would help Accounting. Ask Finance which decision it would change.');
  if(has(/\bif you could (?:change|fix|wave|have)\b/,/\bwhat would (?:have|need) to (?:change|happen|be)\b/,/\bwhat would you (?:want|need|like) to (?:see|prove|know|have)\b/))return vp?at('goal'):at('goal',easier(c),'That’s what would help Accounting. Ask Finance which decision it would change.');
  if(hypothetical(clean(q))||vp&&saw(clean(q))||goods.test(s)&&/\b(?:would|could|should|can|want|like|try|tried|help|fix)\b/.test(s))return null;
  if(has(/\b(?:monday|tuesday|wednesday|thursday|friday|tomorrow)\b/,/^(?:can|could|should|would|shall|may) (?:we|i|you|accounting|marketing|sales|the team|someone|somebody|your)\b.*\b(?:meet|compare|bring|test|check|review|walk|try|pull|look at|trace|sit down|schedule|show|send)\b/,/\b(?:did i|am i|is that (?:right|fair)|correct me|heard you|does that (?:match|sound))\b/,/\blost \$|\bsave \$|\$\d+ (?:loss|saving)/))return null;
  if(yes&&!vp)for(const [w,re] of Object.entries(other))if(re.test(s)){
   const a=check(c,w);if((really[c.key]||[]).includes(w)&&!/^(?:No|Not|Nobody)\b/.test(a))return at('cause',a);
   return at('contrast',a||c.contrast,'You tested another explanation and got a straight answer. Keep the ones that are left.')
  }
  if(vp&&yes&&has(other.close,other.late))return at('impact');
  // Asking “this or that?” asks what ran out or what broke.
  if(yes&&!vp&&has(/\bor (?:was|were|did|is|short|just|the|did you|people|time|stock|staff)\b/)&&!has(/\bmore or\b/))return at('cause');
  if(vp&&has(/\b(?:walk|talk|take) me through (?:your|the) (?:thinking|decision|reasoning|logic|call)\b/))return at('impact','','',true);
  if(!vp&&has(/\bhow (?:do|did|can) (?:you|we) (?:know|tell|prove)(?! (?:a|an|when|if)\b)\b/))return at('contrast');
  if(has(/\bhow did (?:you|anyone|somebody|someone|accounting|the team) (?:find out|notice|catch|discover|learn|hear|spot|know|realize|realise)\b/,/\bwhen did you (?:find out|hear|learn|realize|realise|know)\b/)){const a=vp?told(c):'';return a?at('impact',a,'Notice the date. A decision can come before the news does.'):at('cause')}
  if(!vp&&has(/^how did .*\b(?:wind|wound|end|ended) up\b/,/^what happened to\b/,/\bwhat ran out\b/,/^where had\b/))return at('cause');
  if(has(/\b(?:biggest|main|number one|top|worst|hardest|toughest) (?:problem|issue|challenge|headache|pain|pain point|frustration|concern|priority|worry|part)\b/))return vp?at('goal'):at('workflow','Probably this. '+c.signal,'That’s the headline. Ask about the last time it happened.');
  if(has(/\bwhat (?:has|needs) to (?:be|happen) .*\b(?:before|to)\b/))return at('workflow');
  if(vp&&has(/\bhow (?:bad|serious) (?:was|is|did)\b/,/\bhow did (?:it|that|this) (?:sit|feel|go over|land) (?:with|for) you\b/,/^could you still\b/))return at('impact','','',true);
  if(has(/\bwho (?:put|picked|chose|coded|selected|entered|filled|filed|assigned|marked)\b/))return at('cause');
  if(!vp&&has(/\bwho had to\b/,/\bwho (?:was|were) (?:it|they|that|you) (?:waiting|stuck)\b/,/\bwhat (?:tipped you off|gave it away)\b/,/^how did (?:it|that|this|they|the \w+(?: \w+)?) (?!.*\b(?:affect|change|hurt|impact|matter|cost)\b)/))return at('cause');
  if(has(/\bwho (?:do|did|would|should) you (?:usually )?(?:call|ask|chase|go to|contact|email|message)\b/))return at('workflow');
  if(has(/\bwho (?:else )?(?:saw|noticed|notices|felt|feels|got|was (?:waiting|affected|hurt|upset|using|reading|looking|relying)|is (?:affected|waiting|hurt)|used|uses|reads?|relies|relied|depends|depended|cares?|had to|lost)\b/,/\b(?:did|has|does) (?:anyone|anybody|someone|marketing|sales|finance|the \w+)(?: else)? (?:notice|see|feel|complain|care|mind|ask)\b/,/\bcause (?:any )?(?:trouble|problems?|issues?)\b/))return at('impact');
  if(has(/^(?:and )?who(?:se)?\b/,/\bwho (?:owns|decides|sets|approves|signs|checks|counts|trains|watches|runs|manages|controls|can|could|should|would|needs|has to|is responsible)\b/))return at('owner');
  if(vp&&has(/\b(?:hire|hiring|headcount|another (?:rep|person|hire)|extra (?:rep|person|hire)|more (?:people|staff|reps|stock|tea|inventory))\b/)&&['growth','people'].includes(c.key))return at('impact');
  if(vp&&has(/\b(?:do|does|doing) (?:it|this|that) again\b/,/\bkeep (?:it|this|that) up\b/,/\brepeat (?:it|this|that)\b/,/\bcan (?:you|the team) (?:sustain|handle)\b/))return at('impact');
  if(has(/\bwhat would (?:make|help|it take|have to|you (?:want|like|need|change|prefer|stop|fix)|good|better|success|a (?:good|better))\b/,/\bwhat do you (?:want|need|wish|hope|expect)\b/,/\b(?:easier|better|smoother|simpler) for you\b/,/\bwhat (?:does|do|would) (?:an? )?(?:good|better|great|ideal|success\w*)\b/,/\blike to (?:stop|change|see|know|have|get|be)\b/,/\bif you could\b/,/\bwhat would (?:save|take|get|let|stop|convince|persuade|give|free|remove|cut|keep)\b/,/\bwhat are you hoping\b/,/\b(?:different|change|differently) (?:next|for the next|about the next)\b/))return vp?at('goal'):at('goal',easier(c),'That’s what would help Accounting. Ask Finance which decision it would change.');
  if(has(/\bwhat (?:have you|did you) (?:already )?(?:tried|try|done|changed|change)\b/,/\bhave you (?:already )?(?:tried|changed|fixed|done)\b/,/\b(?:already tried|tried already|tried anything|anything you tried)\b/,/\bwhat did you do (?:next|then|after|about|to fix)\b/,/\bbeen done\b/))return at('attempted');
  if(vp&&has(/\bwhat (?:happened|came|changed) (?:because|as a result|after|next|with|to)\b/,/\bcome out of\b/,/\b(?:upset|angry|annoyed|disappointed|happy about)\b/,/\bbig deal\b/,/\bwhat (?:did not|did|got|was|were)\b.*\b(?:done|cut|dropped|wait|cost|lost|delayed|give up|given up|miss(?:ed)?)\b/,/\b(?:have to|had to) (?:cut|cancel|drop|delay|move|give up|postpone|wait|pause)\b/,/\bmiss(?:ed)? out\b/,/\bworth (?:it|buying|hiring|having|paying)\b/,/^(?:did|does|has|was|were) (?:it|that|this|the \w+(?: \w+)?|any of (?:it|this)|going over|you)\b.*\b(?:cost|hurt|affect\w*|delay\w*|lose|lost|cut|trouble|upset|matter|slow\w*|change\w*|damage)\b/))return at('impact','','',true);
  if(!vp&&has(/\bwhat did (?:it|that|this|the \w+) (?:cost|mean|do) (?:to |for )?(?:you|the business|the company|sales|marketing|finance)?\b/))return at('impact');
  if(has(/\bhow (?:many|much|long|often|big|large|common|frequent|short|far short)\b/,/\bone off\b/,/\bwhat (?:was|is|were) (?:the )?(?:total |second |other |actual )?(?:demand|total|value|size|volume|margin|profit)\b/,/\bwhat do you (?:make|earn) (?:on|per|from)\b/,/\bwhat (?:share|portion|percent\w*|percentage)\b/))return at('scale');
  if(!has(/\b(?:system|software|tools?|use|using)\b/)&&has(/\b(?:what|how|when|where|who) do you (?:usually |normally |currently |still |then |first )?(?!want|need|think|like|wish|hope|prefer|expect|see|mean|have|feel|say|suggest|make|earn)\w+/,/\b(?:walk|talk|take) me through (?:how|what you|your|a normal|the usual)\b/,/\bhow does (?:a|an|the|your|it|that|this)\b.*\b(?:work|get|go|move|happen|reach|flow)\b/,/\bwhat happens (?:when|after|before|on|at|to) (?:a|an|the|each|every|you)\b/))return vp&&has(/\b(?:decide|approve|judge|choose|plan|sign)\b/)?at('goal'):at('workflow');
  if(has(/\bwhy\b/,/\bhow come\b/,/\bwhat (?:caused|put|stopped|kept|held|slowed|blocked|broke|made)\b/,/\bwhat (?:was|is) (?:the )?(?:hold ?up|delay|problem|issue|reason|cause|bottleneck|\w+ problem|\w+ issue)\b/,/\bwhat (?:was|were) (?:it|they|you|that) waiting (?:on|for)\b/,/\bwhat went wrong\b/,/^(?:and )?where (?:was|were|is|are|did|do)\b/,/^(?:and )?when (?:did|was|were|is|does|will)\b/,/\bwhat (?:day|date|time) (?:did|was|were)\b/,/\bat what point\b/))return at('cause');
  if(has(/^(?:and )?what happened\b/))return at(vp?'impact':'example');
  // What's left is mostly yes or no. To Accounting it tests another explanation. To Finance it asks what followed.
  if(has(/^(?:is|was) (?:it|that|this) (?:a lot|much|many|typical|normal|usual|common|rare|often)\b/))return at('scale');
  if(!vp&&has(/^(?:did|has|does) (?:it|that|this|any of (?:it|this)|anything)\b.*\b(?:mess|cause|hurt|affect\w*|slow\w*|delay\w*|bother|matter|cost)\b/))return at('impact');
  if(!vp&&yes&&!has(/\b(?:you guys|you all|ok|okay|busy|ready|there now|happy|interested)\b/))return at('contrast',c.contrast,'You tested another explanation. Keep the ones that are left.');
  if(vp&&!has(/\b(?:receipts?|department|post(?:ed|ing)|ledger|netsuite|sync\w*|cod(?:ed|ing)|category|counted|errors?|attached|approver|reviewer|mapping|entry|entries|payroll|crypto|weather)\b/)&&(yes||has(/^what (?:did|got|suffered|else (?:did|got|happened)|was the (?:damage|cost|fallout|result|effect|upshot))\b/,/^how did (?:you|the \w+) (?!know|find|hear|notice|catch)/))&&s.split(' ').length>2)return at('impact','','',!/^what (?:was your decision|did (?:this|that|it) mean)\b/.test(s));
  return null
 }
 // When the keyword rules can't place a question, use the shape of it before giving up.
 function shape(q,r){
  const S=witness.shapes,s=witness.plain(q),vp=r==='vp';
  if(S.story(s))return 'example';
  if(S.goal(s))return 'goal';
  if(/\b(?:sustainable|keep this up|do this again|repeat (?:this|that|it)|(?:orders|volume|spend) (?:doubled|grew|grows|doubles))\b/.test(s))return vp?'impact':'scale';
  if(S.often(s)||S.effort(s))return 'scale';
  if(S.impact(s)||S.worry(s))return vp?'impact':'workflow';
  if(/\b(?:slowed|held|holdup|hold up|stuck|blocked|stopped|went wrong|in the way|bottleneck)\b/.test(s))return 'cause';
  if(/^(?:was|were|is|are|did|does|had|has)\b/.test(s)&&/\b(?:right|wrong|correct|category|receipt|department|approved|matched|valid|complete)\b/.test(s))return 'contrast';
  if(S.setup(s))return 'tools';
  if(S.when(s))return 'cause';
  return 'unknown'
 }
 function words(c,q){
  let s=q.toLowerCase().replace(/[’']/g,'');
  const exact=order.find(k=>line(c,k)[1].toLowerCase().replace(/[’']/g,'')===s);
  if(exact)return exact;
  if(hypothetical(s))return 'impact';
  if(/(?:when you|when marketing|before you|on april 19|sign(?:ing)? off|at the time)/.test(s)&&/(?:available|left|headroom|room|remaining|how much did .+see|balance)/.test(s))return 'scale';
  if(/\b(?:did i get|heard you|am i (?:right|hearing)|summari[sz]e|let me play|if i (?:understand|heard)|does that sound|is that (?:correct|right|accurate|fair)|what im hearing|did i miss|let me repeat|have i got)\b/.test(s))return 'confirm';
  if(/(?:did|was|had|could) (?:the |your |that )?(?:ledger|entry|sync|charge|netsuite|transaction|report|integration).{0,40}(?:fail|reject|go through|arrive|post|error|accept|succeed)|did it (?:post|sync)|wrong (?:field|value) or|what (?:evidence|proof) (?:do|did|would)/.test(s))return 'contrast';
  if(/\b(?:were you able to|did you) (?:still )?(?:hit|meet|make|miss|delay)|\b(?:what|which) (?:changed for|did you (?:decide|approve|commit|have to|trade off|give up|defer)|would that (?:change|mean)|was (?:delayed|affected|at stake))|(?:what|which) (?:else )?(?:had|has) to (?:wait|give)|(?:how|what) did .* (?:affect|change|delay|do to|mean for)|would .*have changed|did that (?:delay|push|change|affect|alter)|what (?:did|do) you (?:think|believe) you had/.test(s))return 'impact';
  if(/\b(?:where did|what (?:was|had|appeared|showed up) (?:on|in)|when did you|at what point|what made|what led|when was|how did .*end up)\b.*\b(?:inbox|ledger|expense|field|show|sales|report|department|approval|default|posting|catch|correct|entry|status|charge|assigned)\b/.test(s))return 'cause';
  if(/\b(?:what was (?:the |your )?(?:total|amount|budget|plan|figure)|what (?:did|does) (?:that|this|it) add up to|what portion|how (?:frequent|common|big|widespread)|out of how many)\b/.test(s))return 'scale';
  if(/rule out|ruled out|how (can|do|did) (you|we) know|what else could|what did you check|other explanation|other causes|what was working/.test(s))return 'contrast';
  if(/(monday|tuesday|wednesday|thursday|friday|tomorrow|next week|\d+:\d+)/.test(s)&&/meet|compare|bring|check|walk|trace|review|test|verify|schedule/.test(s))return 'meeting';
  if(/did i get|heard you|am i (right|hearing)|summari[sz]e|let me play|if i understand/.test(s))return 'confirm';
  if(/what (?:gets|got|is|was|would be) (?:held up|pushed back|delayed|at risk)|what can.t you do|who does (?:it|that|this) affect|what happens (?:to .+ |downstream )?if|what (?:does|did) (?:this|that|it) (?:prevent|stop|keep|mean|hold up)|what (?:slips|suffers|waits)|what.s at stake|decisions? (?:did|do|could|gets?|were|was)/.test(s))return 'impact';
  if(/(?:can|lets|could|would|should|do you want).*(?:demo|pitch|upgrad|sell you|sign up for|set you up with)|(?:recommend|buy|turn on|roll out|enable) (?:ramp|bill pay|procurement|receipt matching)/.test(s))return 'push';
  if(/how (many|much|long|often)|frequency|numbers|per (week|month)|minutes|volume|quantify|how big/.test(s)&&!/thought|think|when you approved|think you had/.test(s))return 'scale';
  if(/which (decision|report did you use)|how did (it|that|this) (impact|change|affect)|what (did .+change|got held up|gets held up|did that mean|decision|was the impact)|room did you think|believe you had|what would .+have meant/.test(s))return 'impact';
  if(/(which|what) department|where did .*(post|go|land|break)|before or after|how did .*happen|what (broke|caused|went wrong|was the status)|was .* (rejected|synced|approved|recorded)|where was .*stuck/.test(s))return 'cause';
  if(/a (recent|real|concrete|specific) (one|event|time|example)|last (one|example|time)|one transaction|for example/.test(s))return 'example';
  return questionModel.classify(q)
 }
 const getKnown=a=>new Set(a.flatMap(e=>[e.gained,e.also]).filter(Boolean));
 // Before awarding credit for a consequence, separate a decision question from a false premise.
 // Values follow the selected April, including runs with an accurate report and no overrun.
 function campaignTurn(c,q,k,known){
   const v=clean(q),fields=Object.fromEntries(c.records);
   const left=fields['Real room on April 19'],seen=c.scale.match(/showed (\$[\d,]+) left/)?.[1],committed=c.impact.match(/committed (\$[\d,]+)/)?.[1];
   const miss=(flag,a,note,skill='impact')=>({k,flag,gained:'',a,note,skill});
   const question=/\b(?:how|what|why|would|could|was|were|did|do|does|had|which|if|with|can|suppose|say|walk|tell|looking back|in hindsight|given|take me)\b/.test(v);
   const assertsFailure=/\b(?:failed sync|sync failure|rejected charge|failed integration|netsuite rejection|sync error|failed to sync|(?:netsuite|sync|integration|entry|charge) (?:had |was |has )?(?:failed|rejected|blocked)|did the (?:sync|integration) fail (?:cost|cause))\b/.test(v);
   const asksWhether=/^(?:did|has|had|could|would|whether|was|wasnt|is|isnt|couldnt|can you (?:check|confirm) whether) (?:there |it |this |that )?(?:be |been )?(?:an? |the )?(?:(?:netsuite|sync|integration|charge|entry) (?:actually |really )?(?:fail|reject|blocked)|(?:failed sync|sync failure|sync error))\b/.test(v);
   const negated=/\b(?:no|not|never|without|wasnt|didnt|did not|ruled out|was not|isnt) (?:the |an? )?(?:netsuite|sync|failed|reject)/.test(v);
   if(assertsFailure&&!negated&&!asksWhether)return miss('conflict',c.contrast,'Check which department received the expense before calling it a failed sync.','contrast');
   const moneyClaim=/\b(?:save|saved|saving|lost|avoided|recover|recovered|wasted|cost) (?:us |you |the company )?(?:the )?\$\d+|\$\d+ (?:of |in |in lost |of lost )?(?:guaranteed )?(?:savings|loss|lost profit|lost revenue|profit was lost|in profit was lost)|(?:lost|guaranteed) (?:profit|revenue|savings)\b/.test(v);
   if(moneyClaim&&!/\b(?:whether|can we verify|did you (?:actually )?(?:lose|save)|did it cost|not|didnt|wouldnt|isnt|no|doesnt|cannot|cant|without|any)\b/.test(v)){
     return miss('conflict','We did buy the ads. I don’t know what we’d have cut, if anything.','Being over budget doesn’t prove a loss or a saving. Ask which work Finance would have chosen.','contrast')
   }
   if(!question||k==='meeting'||k==='confirm')return;
   const rushed=/\b(?:alerts?|dashboard|turn(?:ing)? on|enable|install|buy ramp|upgrade|demo|use[ds]? ramp|switch to ramp|roll out)\b/.test(v);
   if(rushed&&!known.has('impact'))return miss('early','What would that have changed for us?','Before proposing a feature, check which information would have mattered to the decision.');
   const tied=evidence.media[0].test(v)||/\b(?:photo|photos|photography|footage|edit|report|headroom|remaining|balance|figures?|spend|spent|approval|approved|approve|allocation|19th|(?:wrong|bad|right|real|correct|true) (?:numbers?|figures?|balance|report)|error|overspend|overspent|overage|go over|went over|going over|over (?:the )?(?:budget|plan)|work you chose|work you approved)\b/.test(v)||/\$\d+/.test(v);
   const conditional=/\b(?:if|had you|would|could|might|instead|in hindsight|looking back|earlier|with only|given|say|suppose)\b/.test(v);
   const decision=/\b(?:decision|approv(?:e|ed|al|ing)|signed|sign off|said yes|say yes|said no|greenlit|green light|gone ahead|go ahead|committed|commit|chosen|choose|spent|spend|done|do|did|delayed|postpone|postponed|wait|deferred|defer|cut|trim|scale back|reconsider|met your needs|change|changed|influence|impact|affect|differently|different)\b/.test(v);
   const other=/\b(?:travel|payroll|hotels?|meal policy|reimbursements?|software renewal|travel budget)\b/.test(v);
   const vague=()=>miss('vague',/\bwould\b.*\b(?:done|different|differently|instead|changed?)\b/.test(v)?'If I’d known what?':/\bdeci(?:sion|de|ded)\b/.test(v)?'On the shoot?':'About the shoot, or the report?','Name the report or the amount available. Then ask what Finance would have approved.');
   if(other&&k==='impact'&&!tied)return miss('fit','What does that have to do with the campaign?','Keep the question tied to the report Marketing used and the next commitment.');
   if(!tied&&['impact','clarify'].includes(k)&&!/(?:what|which) (?:decision|else|work|commitment).*(?:depend|wait|delay|change|affect)|what (?:got|was) (?:held up|delayed)/.test(v))return vague();
   if(!tied||!decision||other)return;
   if(conditional&&/\b(?:left|remaining|available|headroom)\b/.test(v)){
     const quoted=v.match(/\$(\d+)\s+(?:was |were |of )?(?:left|remaining|available|headroom)\b/)?.[1];
     if(quoted&&seen!==left&&Number(quoted)!==Number(left.replace(/\D/g,''))&&!/instead of|rather than|compared (?:with|to)|versus|\bvs\b|actually saw|what you saw/.test(v)){
       return miss('contrast','The report showed '+seen+'. After the ads, we actually had '+left+' left.','Compare the number Finance saw with the amount after ads. Use the corrected balance for the hypothetical.','scale')
     }
   }
   if(!conditional&&!/\b(?:influence|affect|impact|change|alter|shape|drive|lead to|result|trigger|mean for|inform|what did you decide)\b/.test(v))return;
   if(/\b(?:what|how much) did you (?:think|believe|see)\b/.test(v))return;
   if((q.match(/\?/g)||[]).length>2)return miss('stacked','Which one do you want me to answer?','Ask about one decision and pause for the reply.');
   const alt=conditional&&seen!==left;
   const a=alt?'I would have asked Marketing what could wait. I said yes to '+committed+' because the report said '+seen+' was left. I can’t tell you how much we’d have cut.':c.impact;
   const note=alt?'You tested a different decision with the corrected information. Verify what could change before calling any of it savings.':'Now check the report the team used when it approved the work. '+c.boundaries;
   return {k:'impact',gained:'impact',flag:'',a,note}
 }
 // "What did you know when you decided?" is the question only Finance can answer. It never goes back to Accounting.
 const saw=s=>(!hypothetical(s)||/^had you\b/.test(s)&&!/\b(?:could|might|differently|instead)\b/.test(s))&&!/\bwould\b|\bif\b|\bhow did (?:you|we) (?:know|find|catch)\b|\b(?:see|think) (?:as|of)\b|\bwhat did you see change\b/.test(s)&&(
  /\b(?:what|which|whose|how much|how many)\b.*\b(?:did|were|was|had) (?:you|finance)\b.*\b(?:look(?:ing|ed)? at|see|seen|saw|know|known|knew|told|think|thought|believe[d]?|go(?:ing)? (?:on|by|off)|work(?:ing)? (?:from|with|off)|rely(?:ing)? on|read(?:ing)?|have in front|have at the time|in front of)\b/.test(s)
  ||/\bwhat did (?:the|your|that|marketings) (?:\w+ )?(?:report|budget|numbers?|dashboard|screen|balance) (?:show|say|tell|look)\b/.test(s)
  ||/\b(?:did|were|had) you (?:already |even |actually )?(?:know|aware|seen|heard|been told|told|warned|realize|realise)\b/.test(s)
  ||/\bwhat made you (?:say yes|approve|agree|sign|go ahead|comfortable|think)\b/.test(s)
  ||/\b(?:who|anyone|anybody|somebody|someone|accounting|marketing|they) (?:told|tell|warned|warn|show|showed) you\b/.test(s)
  ||/\b(?:did|had) (?:anyone|anybody|someone|somebody|accounting|marketing|they)\b.*\b(?:tell|told|warn\w*|mention\w*|flag\w*)\b/.test(s)
  ||/\bwhat did (?:april|it|that|things|the (?:month|numbers|result)) look like\b/.test(s)&&!/\bbetter\b/.test(s)
  ||/\bwhat (?:was|were) (?:that|it|this|the|your)(?: \w+)? based on\b|\bwhat did you base\b|\bwhat information did you have\b/.test(s));
 function knew(c){
  const f=Object.fromEntries(c.records||[]),n=t=>Number(String(t||'').replace(/\D/g,'')),out=(a,note)=>({a,note});
  if(c.key==='media'){
   const seen=c.scale.match(/showed (\$[\d,]+) left/)?.[1],spent=c.impact.match(/committed (\$[\d,]+)/)?.[1],left=f['Real room on April 19'],over=n(spent)>n(left);
   if(seen!==left)return out('The report said '+seen+' was left, so I said yes to '+spent+'. The ads weren’t in it yet.','Now you know what the decision was based on. It doesn’t tell you what they’d have done with the right number, so ask that next.');
   return out('The report said '+seen+' was left, with the ads in it. I said yes to '+spent+(over?' anyway.':'.'),over?'They had the right number and chose to go over. A better report wouldn’t have changed that. Ask what made it worth it.':'The report was right and they stayed inside it. There may be nothing to fix here.');
  }
  if(c.key==='supply')return out('We’d been billed for '+f['PO 104']+' and could count '+n(f['First receipt'])+'. I was happy for the bill to wait.','Finance knew about the bill. Now ask what the wait did to the first order.');
  if(c.key==='period')return out('April’s profit without the '+f.Cost+' in it. It looked too high until Accounting added the cost.','They could only judge the month they were shown. Ask whether that number was about to change a decision.');
  if(c.key==='people'){
   const m=n(f['Receipt follow up'])+n(f.Coverage);
   return m?out('A supplier paid on time and a close done by April 30. The '+m+' extra minutes weren’t in anything I read.','A clean close can hide the work behind it. Ask Accounting where those minutes went.'):out('A supplier paid on time and a close done by April 30. It really was that smooth.','Nothing was hidden here. Don’t go looking for a problem that isn’t there.');
  }
  if(c.key==='growth'){const met=f.Requested===f.Delivered;return out('Orders for '+f.Requested+' cases and '+f.Delivered+' shipped. '+(met?'We filled them all.':'I could see the gap. I couldn’t see what caused it.'),met?'They saw it the way it was. Ask what demand they expect next.':'You know what they saw. Ask Accounting what ran out first.')}
  return out(c.impact,'You asked what they knew when they decided. Now check it against Accounting’s record.')
 }
 function chat(c,turns,q,r){
  const last=turns.filter(x=>x.r===r&&x.a).at(-1)?.a,x=smallTalk.read(q,{who:r,firm:c.days?'tea':'brand',last,ready:core(getKnown(turns)),calm:quiet(c)});
  return x&&{q,r,k:'ack',gained:'',flag:'',a:x.a,note:x.note,skill:null,small:true}
 }
 // Why it matters to the VP, and what it does to Accounting's day. Each fits the month on the table.
 const some=(c,...ks)=>{const f=Object.fromEntries(c.records||[]);return ks.some(k=>f[k]&&f[k]!=='0 min')};
 function stakes(c){
  if(quiet(c))return 'It doesn’t, really. It went fine this time.';
  if(c.key==='media'&&c.scale.match(/showed (\$[\d,]+) left/)?.[1]===Object.fromEntries(c.records)['Real room on April 19'])return 'It doesn’t, really. We had the right number and made a choice.';
  return ({media:'I’ll be saying yes to the next one off the same report.',supply:'It was our first retail order. I’d like there to be a second.',period:'People make plans off that profit number.',people:'We’ll launch again, and it’s the same people.',growth:'A buyer we turn away might not ask twice.',receipts:'I can’t plan an event if I don’t know what the last one cost.',coding:'We stopped something that was working.',approvals:'No shipment means nothing to put on the shelf.',commit:'Once it’s signed, all I can do is pay for it.',sync:'With two reports, we argue about which one is right.',adoption:'It’s their first month here. That’s what they’ll remember.',physical:'If I order too early, my cash sits on a shelf. If I order too late, we run out.',cutoff:'I’d have paid for that launch again because of a number that wasn’t finished.',close:'I can ask for one weekend. I can’t ask every month.',rules:'When people think the rules move, they stop asking.',overspend:'Somebody else’s launch paid for it.',repay:'No samples, no new orders.',delivery:'I don’t want to pay for boxes nobody can count.',renewal:'That money was meant for something people would use.',travel:'One pricey hotel is somebody else’s trip.',visibility:'She was ready to go, and she was waiting on an email.',collections:'I don’t want to annoy the customers who pay on time.',funding:'Suppliers remember who pays late.',entry:'I hired people to find problems, not to type.'})[c.key]||c.goal
 }
 function felt(c){
  if(c.key==='media')return Object.fromEntries(c.records)['Posted to']==='Sales'?'I had to go back and fix a report people had already used.':'It didn’t do much to me this time.';
  if(c.key==='people')return some(c,'Receipt follow up','Coverage')?'That was time I needed for close.':'It didn’t do much to me. It was a quiet month.';
  return ({supply:'I couldn’t pay it, and I couldn’t close it either.',period:'I can’t sign off on a month with something missing.',growth:'I’m the one who has to say what we could have sold.',receipts:'I can’t sign off on a charge I can’t see.',coding:'Every time I move a cost, I have to run the reports again.',approvals:'I’m on the phone with a supplier when I should be paying the next bill.',commit:'I’m looking for who said yes, long after it’s signed.',sync:'I check them by hand, so nothing goes in twice.',adoption:'Somebody has to type it all in again.',physical:'I spend two hours looking for cases that were never lost.'})[c.key]||''
 }
 const short={
  more:/^(?:(?:can|could|would|will) you )?(?:please )?(?:tell me (?:a (?:little|bit|little bit) )?more(?: about (?:that|it|this))?|say more(?: about (?:that|it|this))?|(?:walk|talk) me through (?:that|it)|expand(?: on (?:that|it))?|elaborate(?: on (?:that|it))?|explain(?: (?:that|it|more|further))?(?: to me)?|unpack that|be more specific|go on|keep going|continue|like what|such as(?: what)?|for example|for instance|how so|how do you mean|what (?:do|did) you mean(?: by (?:that|it))?|in what way|meaning what|what else|anything else)$/,
  why:/^(?:why|how come|why (?:is|was) (?:that|it|this)|why (?:did|does|do) (?:that|it|this|they|you)(?: (?:happen|do (?:that|it|this)|say that))?|whys that|why so|and why)$/,
  matter:/^(?:why (?:does|did|do|is|was) (?:that|it|this|you|anyone) (?:matter|care|important|a problem|a big deal)(?: (?:to you|for you|to the business|so much))?|who cares|what (?:did|does) (?:that|it|this) (?:mean|do|change)(?: (?:for|to) (?:you|the business|the company|the launch|the team|your team|marketing|finance))|how (?:did|does) (?:that|it|this) (?:affect|impact|hurt|change|hit) (?:you|things|the business|the company|the launch|your plans|your team|the team|your work|finance))$/,
  then:/^(?:and then(?: what)?|then what|then|what happened (?:next|then|after that|after)|what (?:happens|did you do) (?:next|then|after that)|what came next|after that)$/,
  did:/^(?:what (?:did|do) you do(?: (?:about (?:it|that|this)|with (?:it|that|them)|to fix (?:it|that)))|how (?:did|do) you (?:usually )?(?:fix|handle|solve|deal with|sort out|manage|cope with|get around) (?:it|that|this|them|those))$/,
  worked:/^(?:did|does|has) (?:that|it|this) (?:work|help|helped|worked|fix it|solve it|make a difference)$|^is (?:that|it) working$/,
  sure:/^(?:really|seriously|wow|no way|are you (?:sure|serious)|is that (?:so|true))$/,
  you:/^(?:(?:what|how) about you|and you|what do you think|whats your take|your thoughts)$/,
  which:/^(?:which (?:one|ones|\w+)|what (?:one|ones))$/,
  risk:/^what (?:happens |would happen )?if (?:this|it|that) (?:happens?|happened|keeps happening|comes up) (?:again|next month|next time)$|^what (?:happens|would happen|if) (?:if |when )?(?:you|the team|orders?|volume|it|things) (?:(?:had|have|get|got|gets|grow|grew|grows|doubled?|doubles|tripled?|triples) ?)+(?:twice|double|triple|more|busier|bigger|twice as (?:busy|many))?(?: (?:the |as many )?(?:orders?|bills?|people|charges|work|volume))?$|^what (?:are you|is it youre|is it you are) (?:worried|afraid|scared) (?:about|of)$|^whats the (?:worst case|risk)$/
 };
 const chain=['workflow','example','cause','contrast','scale','attempted','owner'];
 // Everyday wording the rules above would miss. Each one goes to the answer a person would give.
 function common(c,s,vp,has,at){
  const f=Object.fromEntries(c.records||[]),out=c.key==='people'&&f.Coverage&&f.Coverage!=='0 min';
  if(has(/\bwhat would you (?:like|want|prefer|need)\b(?!.*\bhave (?:done|been)\b)/))return vp?at('goal'):at('goal',easier(c),'That’s what would help Accounting. Ask Finance which decision it would change.');
  if(has(/\b(?:on your plate|on your mind|keep(?:ing|s)? you busy|(?:are|been) you working on|been (?:going on|happening)|takes? up (?:most of |all )?your (?:time|day|week)|spend(?:ing)? (?:most of |all )?your (?:time|day|week)|(?:trying|need) to (?:figure out|solve|get done|decide)|figuring out)\b/)&&!has(/\bhow (?:much|many|long)\b/))return vp?at('goal'):at('workflow');
  if(!vp&&has(/\b(?:should not|shouldnt|dont want to|do not want to|wish (?:you|they|we) (?:did not|didnt)) (?:have to|need to)\b/,/\bwast(?:e|es|ed|ing)\b.*\btime\b/,/\b(?:tedious|repetitive|annoying|painful)\b.*\b(?:part|thing|task|step)\b/))return at('workflow');
  if(has(/\bhave you (?:ever )?(?:told|asked|shown|reminded|trained|warned|spoken|talked)\b/,/\bwhat did you do\b/,/\bwhat do you do about\b/))return at('attempted');
  if(vp&&has(/\bhow (?:are|do|did|were) you (?:making|make|deciding|decide|planning|plan|running|run|managing)\b/,/\bmak(?:e|ing) (?:a |any |your |those )?decisions?\b/))return at('impact');
  if(has(/^how (?:did|was|is|does|has) (?:the |your |this |last )?(?:month end )?(?:close|month|month end)(?: (?:go|going|look|been))?\b/)&&c.days)return vp?at('impact'):at('workflow',c.key==='people'?(out||f['Receipt follow up']!=='0 min'?'We made the date. It took a lot of chasing.':'We made the date, and it was quiet.'):'We closed on time. '+c.signal,'On time doesn’t mean easy. Ask what the last thing to finish was.');
  if(!vp&&has(/\bwho (?:was|is|were) (?:out|away|gone|missing|off|on leave|on vacation)\b/))return c.key==='people'?at('cause',out?'The person who approves that supplier’s bills. Nobody was set to cover.':'The reviewer was. We’d named a backup, so it didn’t matter.'):at('cause');
  if(!vp&&c.key==='coding'&&has(/\b(?:same|one|which|what) (?:vendor|merchant|supplier)s?\b/))return at('contrast','Mostly one. Both teams buy from them, so I can’t set one rule for it.','You checked whether one rule would fix it. It wouldn’t.');
  if(vp&&c.key==='growth'&&has(/\b(?:each|per|a|one|every) case\b/)&&has(/\b(?:worth|make|earn|profit|margin|bring)\b/))return at('scale','About $7 a case, before we pay anyone to sell it.','That’s what a case earns before anyone gets paid to sell it. Now find out how many more they could sell.');
  if(has(/^(?:does|can|could|will|did|would) (?:ramp|netsuite) (?:\w+ )?(?:track|see|show|catch|know|cover|handle|do|flag|stop|fix|tell)\b/))return c.key==='physical'?at('tools','No. Ramp sees the bill. It can’t see a case move between sites.','Not every problem belongs in the software. Ask who runs the moves.'):at('tools',vp?'You’d know better than me. Accounting set it up.':'I’d have to check. I don’t know everything that’s switched on.','You asked about the setup before suggesting one. Check it together.');
  if(has(/\b(?:isnt|is not|not) (?:really |actually |just )?(?:a |an )?(?:\w+ ){0,2}(?:software|tool|tech|system|finance|ramp|product) (?:problem|issue|fix)\b/))return ['physical','adoption','supply','growth'].includes(c.key)||quiet(c)?at('ack','It doesn’t sound like one.','You noticed the fix isn’t in the software. Now name who would own it, and when.'):at('ack','I don’t know yet. What makes you say so?','It might not be. Find the cause before you decide.');
  return null
 }
 function follow(c,turns,q,r,known){
  const bare=clean(q).replace(/[^a-z0-9$ ]/g,' ').replace(/\s+/g,' ').trim(),s=bare.replace(/^(?:(?:ok|okay|oh|hm+|right|i see|got it|interesting|great|sorry|so|but|well|yeah|sure|thanks|huh|cool|and)\b ?)+(?=.)/,''),is=k=>short[k].test(bare)||short[k].test(s);
  const am=r==='am',t=known||getKnown(turns),has=k=>t.has(k),said=turns.filter(x=>!x.small),last=said.at(-1),mine=last?.r===r,at=last?.k;
  const say=(k,a,note,gained='',flag='')=>({q,r,k,gained,flag,a,note,skill:null}),tell=(k,note)=>say(k,k==='scale'?counted(c,q):reply(c,k,r,t),note,has(k)?'':k);
  // “The shoot, or the report?” Two words back are enough of an answer.
  if(!am&&mine&&last.flag==='vague'&&c.key==='media'&&bare.split(' ').length<10){
   if(/^(?:yes|yeah|yep|(?:(?:about|with|for|on) )?(?:the |that |your )?(?:(?:photo )?shoot|photos?|\$?900|both|all of it|everything))$/.test(bare))return say('impact',c.impact,'You said which part, and got a straight answer. Next time, name it in the question.','impact');
   if(/^(?:(?:about|with|for|on) )?(?:the |that |your )?(?:report|number|numbers|budget|balance)$/.test(bare))return {...say('impact','','','impact'),...knew(c)};
   if(last.a==='If I’d known what?'&&/\$?\d|\b(?:real|right|true|actual|correct|ads?|only)\b/.test(bare)){const x=campaignTurn(c,'If you had known '+Object.fromEntries(c.records)['Real room on April 19']+' was left, what would you have done?','impact',t);if(x)return {q,r,...x}}
  }
  if(!said.length)return null;
  if(is('did'))return tell('attempted','You asked what they do today. Now ask what it costs them.');
  if(is('risk')&&!am)return say('impact',stakes(c),'That’s what’s at stake. Say it back to them before you suggest anything.');
  if(is('matter')){
   if(am)return say('impact',felt(c)+' The VP can tell you what it changed.','That’s what it does to their day. Finance can tell you which decision it changed.','','redirect');
   return has('impact')?say('impact',stakes(c),'Now you know why it matters. Ask what they’d want instead.'):tell('impact','You used what Accounting told you and asked what it meant for them.')
  }
  if(is('risk'))return say('ack',c.records||c.key?'It would get worse. We’d be doing this every day.':'','Growth makes small problems loud. Ask which one would break first.');
  if(!mine)return null;
  if(is('which')&&!am&&!/department|report|number/.test(bare))return say('ack',c.key==='coding'?'One that was working fine. Its cost belonged to another team.':'Accounting has the exact one. I can tell you what it did to us.','Good. Asking for the exact one is how you check what you’ve been told.');
  if(is('which')&&am&&/^(?:which|what) ones?$/.test(bare))return has('example')?say('ack','I can pull it up for you.','Good. Ask to see the record itself.'):tell('example','You asked for the exact one, and got a real case.');
  if(is('sure'))return say('ack','Yes. '+(am?'I can show you the record.':'Accounting can show you the record.'),'Good instinct. Ask to see one record.');
  if(is('worked'))return at==='attempted'?say('attempted',quiet(c)?'Yes. It’s been fine since.':'No. That’s why we’re talking.','They’ve tried something and it wasn’t enough. Ask what got in the way.'):null;
  const next=()=>chain.slice(Math.max(0,chain.indexOf(at)+1)).find(k=>!has(k))||chain.find(k=>!has(k));
  if(am){
   const done=()=>say('ack','That’s everything I have.'+(has('impact')?'':' The VP can tell you what it changed.'),'You’ve heard Accounting’s side. '+(has('impact')?'Say back what you heard.':'Take it to Finance.'));
   if(is('why')){
    if(['workflow'].includes(at)&&!has('example'))return tell('example','You asked why, and got a real case. Stay with it.');
    if(at==='attempted')return say('attempted','It was the easiest thing to try.','Most first fixes are. Ask what they’d do with more time.');
    if(at==='owner')return say('owner','That’s how it’s always been.','Nobody chose it. Ask who could change it.');
    return has('cause')?say('cause','Honestly, I don’t know. Nobody’s asked before.','That’s the end of what they know. Take it to the VP, or to whoever set it up.'):tell('cause','You stayed on one case and asked why. That’s how you get to the cause.')
   }
   if(is('then')){const k=at==='workflow'?'example':['example','owner'].includes(at)&&!has('cause')?'cause':'attempted';return !has(k)?tell(k,'You kept them on the same case, and they told you the next part.'):say('ack','That’s where we are now.','You’re up to date. Ask what it changed for Finance.')}
   if(is('more')||is('you')){const k=next();return k?tell(k,'You kept them talking, and they told you the next part.'):done()}
   return null
  }
  if(is('why')||is('more')||is('then')||is('you')){
   if(!has('impact'))return c.key==='media'&&!['example','cause','scale'].some(has)&&at!=='goal'?null:tell('impact','You stayed with it, and they told you what it did.');
   if(at==='impact'&&!is('then')&&last.a!==stakes(c))return say('impact',stakes(c),'Now you know why it matters. Ask what they’d want instead.');
   return !has('goal')?tell('goal','They told you what they want. Use it to judge any test you suggest.'):say('ack','That’s all I have. Accounting can show you how it happened.','You’ve heard Finance’s side. Say back what you heard.')
  }
  return null
 }
 // A promise about their work, before you know their work.
 const boast=/^(?:(?:and |but |so |well )?(?:it|this|that|we|ramp|bill pay|automation|our \w+(?: \w+)?) (?:would|will|can|could|should|does|did) (?:\w+ )?(?:save|help|fix|solve|make|give|cut|reduce|let|speed|stop|automate|handle)\b)(?=.*\b(?:you|your|hours?|time|money|faster|easier|automatic\w*)\b)(?!.*\?)/;
 function answer(c,turns,q,r,intent){
  const next=!intent&&follow(c,turns,q,r);if(next)return next;
  const small=!intent&&chat(c,turns,q,r);if(small)return small;
  {const s=clean(q),t=getKnown(turns);if(!intent&&/^(?:(?:and|so|but|ok|okay) )*what if\b/.test(s)&&!/\b(?:had|known|seen|shown|showed|left|remaining|report)\b|\$\d/.test(s)&&!goods.test(s))return {q,r,k:'goal',gained:r==='vp'&&!t.has('goal')?'goal':'',flag:'',a:'That would help. '+(r==='am'?easier(c):t.has('goal')?'I’d want to see it on one real case first.':c.goal),note:'You asked what it would change. That’s how you find out what it’s worth.',skill:null}}
  if(!intent&&!core(getKnown(turns))&&boast.test(clean(q)))return {q,r,k:'push',gained:'',flag:'early',a:'How do you know? You haven’t seen how we do it yet.',note:'You promised a result before you knew their work. Ask for one real example first.',skill:['example','cause','impact'].find(k=>!getKnown(turns).has(k))};
  const heard=intent||hear(c,q,r),placed=heard?null:place(c,q,r);
  let k=heard||placed?.k||words(c,q),g='',also='',flag='',note='',a='';
  if(k==='unknown'&&!intent)k=shape(q,r);
  const t=getKnown(turns),am=r==='am',has=k=>t.has(k);
  if(k==='ontime')return {q,r,k:'contrast',gained:has('cause')||has('example')?'contrast':'',flag:'',a:'We paid it on time. It was due April 25. The wait was for the truck.',note:'You ruled out a late payment. Now ask who else was waiting for those cases.'};
  if(k==='leave'){
   if(!core(t))return {q,r,k,gained:'',flag:'early',skill:['example','cause','impact'].find(x=>!has(x)),a:am?'Maybe. Do you know what we do each month?':'You might be right. What makes you say that?',note:'Leaving it alone can be the right answer. Earn it with an example, a cause and what Finance decided.'};
   // Some cases end outside the software. Keeping the tool and naming the real handoff is the right read.
   if(!quiet(c)&&elsewhere[c.key]?.test(clean(q)))return {q,r,k:'confirm',gained:'confirm',flag:'',a:'That’s fair. The check did its job. '+c.goal,note:'You kept what works and moved to the handoff that didn’t. Now name who would test it, and when.'};
   const verdict=closing(c,q);
   return verdict.ok?{q,r,k,gained:'meeting',flag:'',a:'That’s fair. I’d rather hear that than sit through a demo.',note:verdict.note}:{q,r,k,gained:'',flag:verdict.flag,skill:verdict.skill,a:verdict.a,note:verdict.note}
  }
  const previous=turns.at(-1);
  if(placed?.say)return {q,r,k,gained:k==='goal'?'':k,flag:'',a:placed.say,note:placed.note||'',skill:null};
  if(!intent&&previous?.r===r&&previous?.gained&&clean(previous.q||'')===clean(q)){
    const skill=nextKey(t);
    return {q,r,k,gained:'',a:'That’s what I know. What else do you want to look at?',flag:'repeat',skill,note:'Use one detail from the last reply to ask a new question. Start with the decision, date or record they mentioned.'}
  }
  if(!intent&&/^(?:what (?:does|did) (?:it|this|that) mean|what do you mean|so what|can you clarify)[?.!]*$/.test(clean(q))){
    return {q,r,k:'clarify',gained:'',flag:'vague',a:'Which part?',note:'Anchor the follow up to something the customer just said. Ask what decision depended on it.'}
  }
  if(!intent&&!am&&!/did i get|is that right|i understand|i heard|you lost|failed to sync|sync failed/.test(clean(q))){
   const v=clean(q);
   if(c.key==='people'&&/absorb|anything else back|push back|what slipped|what .*fall behind|what .*displace|delay .*deadline|deadline .*move/.test(v))k='impact';
   if(c.key==='period'&&/\bwho\b/.test(v)&&/reversal|may entry|duplicate|posts twice|counted twice|card entry/.test(v))k='owner';
   if(c.key==='growth'&&/another rep|new hire|extra rep|second rep|additional rep/.test(v)&&/how many|how much|could we (?:have )?(?:fill|fulfill)|recover/.test(v)){
     return {q,r,k:'impact',gained:'impact',flag:'',a:'With stock and delivery dates unchanged, at most '+c.recoverable+' more cases on the second order. We would still need the buyer to commit.',note:'Use the volume the hire could recover when you compare gross profit with payroll.'}
   }
  }
  if(!intent&&!am&&saw(clean(q))&&!(c.key==='media'&&k==='scale'&&has('example'))&&!order.some(x=>clean(line(c,x)[1])===clean(q))&&!conflict(c,q)&&(c.key!=='media'||campaignTurn(c,q,'impact',t)?.flag!=='conflict'))return {q,r,k:'impact',gained:'impact',flag:'',...knew(c),skill:null};
  if(k==='clarify'||(k==='unknown'&&/tell me more|what happened next|and then|expand on/i.test(q))){
   k=am?partial.find(v=>!has(v))||'attempted':has('impact')?'goal':'impact'
  }
  if(am&&k==='workflow'&&has('workflow')&&!has('example'))k='example';


  if(!am&&!intent&&c.key==='media'&&k!=='confirm'&&k!=='meeting'&&!(placed&&k==='goal')&&(!Object.hasOwn(goals,k)||clean(q)!==clean(line(c,k)[1]))){
    let campaign=campaignTurn(c,q,k,t);
    // Right after Finance says what it saw, "What would you have done differently?" needs no extra detail.
    if((!campaign||campaign.flag==='vague')&&previous?.r==='vp'&&previous.a===knew(c).a&&/\b(?:would|could|might) (?:you|it|that|any|some|part|the (?:shoot|photos))\b/.test(clean(q)))campaign=campaignTurn(c,'With the right balance, '+q,'impact',t);
    if(campaign&&!(campaign.flag==='vague'&&(placed?.clear||heard==='impact'&&!intent&&/^(?:so |and )?did\b/.test(clean(q)))))return {q,r,...campaign}
  }
  // A short declarative overrun claim can omit a formal recap.
  const varianceClaim=c.key==='media'&&/^(?:so |then )?(?:we|you|they|the campaign|marketing|it|that|this) (?:were|are|was|is|went|ended up|came in|finished) (?:\$\d+ over|over (?:budget |plan )?by \$\d+)/.test(clean(q));
  const check=k==='confirm'||varianceClaim?conflict(c,q):null;
  if(check)return {q,r,k,gained:'',...check};
  const facts=(clean(q).match(/\d+/g)||[]).filter(n=>n.length>1&&(' '+clean([c.example,c.cause,c.scale,c.impact,recap(c)].join(' ')).replace(/[^0-9]+/g,' ')+' ').includes(' '+n+' ')).length;
  if(k==='confirm'&&core(t)&&(!evidence[c.key][0].test(clean(q))&&facts<2||clean(q).split(' ').length<7)&&clean(q)!==clean(line(c,'confirm')[1])){
    return {q,r,k,gained:'',a:'Which part should I check?',flag:'vague',skill:'confirm',note:'Name one fact from the record and connect it to the decision. Then invite a correction.'}
  }
  if(k==='push'||k==='meeting'){
    const proposal=closing(c,q);
    if(!core(t)){flag='early';a='Hold on. Do we even agree on what happened?';note='Get one example, the cause and what it changed before you suggest anything.'}
    else if(proposal.flag==='fit'||proposal.flag==='conflict'||k==='meeting'&&!proposal.ok)return {q,r,k,gained:'',...proposal};
    else if(k==='push'){a='I’d want a small test first. '+(({media:'Would it have changed what I said yes to?',supply:'It won’t make the truck go any faster.',period:'We closed on time without it.',people:'It has to save real hours, not just move them.',growth:'I’m not sure software sells more tea.',adoption:'The form works. People just don’t know it’s there.',physical:'It can’t see a case move between sites.'})[c.key]||c.boundaries);note='Listen to that. It’s what your test has to answer.'}
    else{g=k;a=reply(c,k,r,t);note=proposal.note}
  }else if(!am&&k==='impact'&&hypothetical(clean(q))){
    g='impact';a='I can’t tell you for sure what we’d have done. '+c.impact;
    note='Good distinction. The decision happened. What might have happened with better information is still a hypothesis. '+c.boundaries;
  }else if(!am&&partial.includes(k)&&!(k==='scale'&&has('example')&&c.key==='media')){
    a=has('impact')?'I only know what I decided. Accounting would know that.':'You’d have to ask Accounting. I only see it once it reaches me.';flag='redirect';note='Ask the person closest to the record. Bring the same event back to Finance.'
  }else if(am&&vpOnly.includes(k)){
    a=k==='goal'?easier(c)+' Ask the VP what Finance wants from it.':felt(c)+' The VP can tell you what it changed.';flag='redirect';note='Take this clue to Finance. Let them tell you whether any decision actually changed.'
  }else if(['cause','scale'].includes(k)&&!has('example')&&am&&evidence[c.key][0].test(clean(q))){
    // Naming the record is already an example, so the answer can go straight to the point.
    g=k;also='example';a=k==='cause'?c.cause:counted(c,q);note=k==='cause'?'You named the record, so they went straight to the cause. Now test another explanation.':'You have the numbers. Now find out how it happened.'
  }else if(['cause','contrast','scale'].includes(k)&&!has('example')&&am){
    a=c.example;g='example';note='You have one example now. Follow the record before drawing a conclusion.'
  }else if(k==='contrast'&&!has('cause')){g='contrast';a=c.contrast;note='You checked an alternative. Ask what happened at the first point where the record and the real event diverged.'}
  else if(k==='confirm'&&!core(t)){a='I don’t think we have the whole story yet. Can we look at one together?';flag='early';note='Verify the example, cause and effect before recapping.'}
  else if(k==='unknown'&&/^(?:and |so |but )?what if\b/.test(clean(q))){k='goal';if(!am&&!has('goal'))g='goal';a='That would help. '+(am?easier(c):has('goal')?'I’d want to see it on one real case first.':c.goal);note='You asked what it would change. That’s how you find out what it’s worth.'}
  else if(k==='unknown'){a=reply(c,k,r,t);flag='unclear';note='If this interpretation missed your point, correct it below your question.'}
  else{
    a=reply(c,k,r,t);if(k!=='ack')g=k;
    if(k==='scale')a=counted(c,q);
    if(has(k)&&previous?.gained===k&&previous.r===r){a=am?'That’s really all I know about that.':/\b(?:lost|lose|losing)\b/.test(clean(q))?(c.key==='supply'?'I don’t know yet. I’d like Sales to ask them.':'Not that I know of.'):'Nothing beyond what I told you.';note='Try a different angle instead of repeating the last question.'}
  }
  if(!flag&&(q.match(/\?/g)||[]).length>2){flag='stacked';note='Several questions competed for attention. Ask one and pause.'}
  const skill=flag==='redirect'?k:flag==='early'?['example','cause','impact'].find(x=>!has(x)):null;
  return {q,r,k,gained:g,...(also?{also}:{}),a,flag,note,skill}
 }
 // One April holds one of each event, so a question about how often gets that answer first.
 const counted=(c,q)=>c.key==='media'&&/\bhow (?:long|much time)\b|\bhours\b|\bminutes\b/.test(clean(q))&&Object.fromEntries(c.records)['Posted to']==='Sales'?'It took a few minutes to move. Nobody spotted it until April 30.':(c.days&&(witness.shapes.often(witness.plain(q))||c.key==='media'&&/\bhow many\b/i.test(q))?once(c):'')+c.scale;
 // Once the call has moved on, nobody goes back to set the agenda. Once they’ve agreed to a test, there’s nothing left to ask.
 const nextKey=t=>t.has('meeting')?undefined:order.find(v=>!t.has(v)&&!(['agenda','workflow'].includes(v)&&['example','cause','scale','impact'].some(k=>t.has(k))));
 // In a call without hints one customer cuts in. The learner can answer, adapt and come back to the evidence.
 const first={media:'the department on each ad charge',supply:'telling a buyer about a late truck',period:'catching charges that clear late',people:'finding an approver when someone is out',growth:'having cases on the shelf',receipts:'getting receipts on time',coding:'fixing departments by hand',approvals:'covering for an absent approver',commit:'seeing contracts before they’re signed',sync:'clearing refused entries',adoption:'showing new reps the right form',physical:'knowing which site has the stock'};
 const asides=[
  {key:'show',r:'vp',text:'Can you just show me something?',fit:/\b(?:which|what)\b.*\b(?:one|single|first|task|part|record|report|charge|bill|receipt|step|see|watch|like|want)\b|\b(?:happy to|sure|of course|absolutely|pick|choose)\b/,a:c=>'Start with '+evidence[c.key][1]+'. I’d like to see where it went wrong.',note:'You said yes and asked what to show. One real record beats a tour of the product.',miss:'The VP asked to see something, and you offered a product. Say yes, then ask which one record they want to watch.',say:'Sure. Which one record would you want to see from start to finish?'},
  {key:'growing',r:'vp',text:'We’re growing. That’s probably all this is.',fit:/\b(?:what|which|where)\b.*\b(?:grew|grown|growing|growth|increase\w*|change\w*|first|more|added|up)\b|\bmore (?:orders|people|bills|purchases|reps|customers|sites)\b/,a:c=>reply(c,'change','vp'),note:'Growth can mean more people, more bills or more orders. You asked which one, and each points somewhere else.',miss:'“We’re growing” isn’t a request for a product. Ask what went up first and who still has to touch each one.',say:'What’s growing the fastest?'},
  {key:'fine',r:'am',text:'Honestly, everything is fine.',fit:/\b(?:protect|doubled?|doubles|twice|break first|breaks first|keep working|going well|working well|whats working|what is working|leave it|glad|good to hear|great to hear|happy to hear|busier|hold up)\b/,a:c=>'If we got twice as busy, the first thing I’d worry about is '+first[c.key]+'.',note:'You took “fine” at face value and asked what has to keep working. That’s how you find out if there’s anything to do.',miss:'They told you it was fine and you pushed a product. Ask what they’d protect if the work doubled, or agree there’s nothing to do.',say:'Good to hear. If the work doubled next month, what would you want to protect?'},
  {key:'time',r:'vp',text:'I have to go in five minutes. What do you need from me?',note:'You spent the VP’s last minutes on a decision only they could explain.',miss:'The VP had five minutes, and that question was for Accounting. Ask Finance about the decision and take the record back to Accounting.',say:'What would you have done differently if you’d known?'},
  {key:'support',r:'vp',text:'To be honest, we’ve been unhappy with support.',fit:/\b(?:what|which|when|who|how)\b.*\b(?:happen\w*|open|stuck|block\w*|wait\w*|wrong|tickets?|cases?|requests?|promis\w*|hear\w*|need\w*|still|broke\w*|issues?|owns?|urgent|fixed|long|told|chase|right)\b|\bsorry\b.*\b(?:find out|look into|get you|call you|update|own)\b/,a:()=>'I want one person to own it and tell me what happens next.',note:'You dealt with the complaint first. An open problem comes before any new idea.',miss:'They told you something was broken, and you moved on to a product. Ask what’s still open and own the next update.',say:'I’m sorry. What’s still open?'},
  {key:'fewer',r:'vp',text:'We’re trying to cut subscriptions, not add them.',fit:/\b(?:which|what|when|where|who)\b.*\b(?:overlap\w*|cancel\w*|cut\w*|drop\w*|contracts?|notice|renew\w*|ends?|ending|unused|uses?|used|using|opens?|paying|subscriptions?|tools?|keep|first|list|go)\b/,a:()=>'Probably the ones nobody opens. I’d have to check when each contract ends.',note:'You asked what could really be cancelled, and when. Overlap saves nothing until a contract ends.',miss:'The VP wants fewer tools, and you offered one more. Ask what overlaps and when those contracts end.',say:'Which ones do the same job?'},
  {key:'promise',r:'am',only:['media','period'],text:'Can you guarantee this will sync?',fit:/\b(?:cant|cannot|can not|couldnt|wouldnt|wont|dont know|do not know|not sure|nobody can|no one can|not yet|not without|rather not|not promise|find out)\b|\b(?:test|try|check|send|run|start with|follow|watch|look at)\b.*\b(?:one|single|together|first)\b/,trap:/\b(?:yes|yeah|yep|absolutely|definitely|of course|for sure|certainly|100|hundred percent|guaranteed|i (?:can |will )?(?:promise|guarantee)|you have my word|it will)\b/,a:()=>'Fair enough. Start with one charge and show me where it lands.',note:'You said what you didn’t know and offered to check one record. That’s easier to trust than a yes.',miss:'Nobody can promise that yet. Say what you don’t know, then offer to check one charge with a named person and a day.',say:'I can’t promise that yet. Could we send one charge through together and see where it lands?'},
  {key:'have',r:'am',only:['supply','growth'],text:'We already have a system for stock and deliveries.',fit:/\b(?:what|which|where|how|when)\b.*\b(?:well|good at|handles?|covers?|like about|happy with|tells?|shows?|miss\w*|stops?|falls?|hands?|gaps?|exceptions?|works?|working|does it do|find out|slip\w*)\b|\b(?:leave (?:it|that)|(?:no need|not here) to replace|keep (?:it|using it|that))\b/,a:c=>c.key==='supply'?'It counts what came in. It doesn’t tell Sales when the next truck is due.':'It counts what’s on the shelf. It can’t tell us how many cases buyers will want.',note:'You asked what their system does well. A clean handoff is a good reason to leave it alone.',miss:'They have a system, and you pitched another. Ask what it does well, then follow one order through it.',say:'What does it do well?'},
  {key:'scramble',r:'am',only:['period'],text:'Every close is a scramble. That’s just how it is.',fit:/\b(?:what|which|who|when|where|how)\b.*\b(?:last|finish\w*|final\w*|wait\w*|longest|late\w*|holds?|holding|slow\w*|target|deadline|done|left|end|hours?|minutes?|time|still|scramble)\b/,a:()=>'The creative charge. The work arrived on April 28, and it still had to get into April.',note:'You asked what finishes last. Closing on time and working late are two different problems.',miss:'A scramble isn’t a cause. Ask which item finishes last and who waits for it.',say:'What was the last thing to finish this month?'}
 ];
 // Naming a product, or saying what it would fix, answers a question nobody asked.
 const goods=/\b(?:ramp|demo|products?|features?|tools?|platform|automat\w*|dashboards?|bill pay|integrations?)\b/;
 const back=/\$|\d|\b(?:april|charge[sd]?|ads?|shoot|photos?|creative|department|cod(?:ed|ing)|marketing|budget|reports?|invoices?|bills?|trucks?|deliver\w*|cases|receipts?|approv\w*|retailers?|buyers?|accru\w*|ledger|posted|books|example|decision|plan(?:ned)?|how often|how many|happen\w*|tried|who owns|walk me|last time|fix\w*|affect\w*|impact|you (?:said yes|decided|signed))\b/;
 const sells=/\b(?:hundred percent|youll love|one platform|bundle)\b|\byou (?:just |really )?need (?:automation|software|our|an? (?:tool|system|platform))\b|\b(?:our|new|another|better|different) (?:products?|tools?|systems?|platforms?|dashboards?|features?|software)\b|\b(?:ramp|automation|we have an? (?:tool|product|feature)|our (?:tool|product|platform))\b.*\b(?:would|can|could|will|does|fix\w*|replac\w*|clos\w*|help\w*|solv\w*|handles?)\b|\b(?:mov\w*|switch\w*|replac\w*)\b.*\b(?:ramp|everything)\b|\bours is better\b|\bdemo\b/;
 // Only raise something that fits the April on the table.
 const turnsFor=c=>asides.filter(a=>!a.only||a.only.includes(c.key));
 const aside=(n,c)=>{const list=turnsFor(c),a=list[n%list.length];return {key:a.key,r:a.r,text:a.text}};
 function handle(c,turns,q,r,cut,intent){
  const a=asides.find(x=>x.key===cut.key),t=answer(c,turns,q,r,intent);
  if(!a)return t;
  if(a.key==='time'){
   if(r!=='vp')return t;
   const good=['impact','goal','meeting','confirm','leave'].includes(t.k)&&!['redirect','vague','unclear','conflict'].includes(t.flag);
   return good?{...t,cut:{ok:true},note:t.note||a.note}:{...t,cut:{ok:false,miss:a.miss,say:a.say,who:a.r}}
  }
  const s=clean(q).replace(/[^a-z0-9$?.!, ]/g,' ').replace(/\b(what|who|where|when|how)(?:s|re|d|ll)\b/g,'$1');
  const slip={...t,cut:{ok:false,miss:a.miss,say:a.say,who:a.r}},open=/\b(?:what|which|who|when|how|where)\b/.test(s);
  if(!intent&&(!open&&sells.test(s)||t.k==='push'&&goods.test(s)))return slip;
  if(r==='vp'&&!intent&&saw(clean(q))&&back.test(s))return t;
  // The reply right after an interruption is nearly always about it. Only a question that names the case goes back to the case.
  const lost=['unknown','agenda','ack'].includes(t.k)||['redirect','vague','unclear','conflict'].includes(t.flag)||!back.test(s);
  // Offering one small test is the honest answer to a request for a guarantee, so it can't be too early here.
  const plan=t.k==='meeting'&&!(a.key==='promise'&&t.flag==='early');
  if(!intent&&r===a.r&&!plan&&(a.fit.test(s)||lost&&(open||/\?/.test(q))&&!a.trap?.test(s)))return {q,r,k:'ack',gained:'',flag:'',a:a.a(c),note:a.note,cut:{ok:true}};
  return t.k==='push'||t.flag==='early'||r===a.r&&a.trap?.test(s)?slip:t
 }
 // The Discovery room shares this reader. It has no reply for a ruled out cause, so that question goes to the cause.
 const nobody={key:'',records:[],scale:'',example:'',contrast:'',signal:'x',probe:'',bridge:'',close:'',cause:'',impact:'',move:'',goal:''};
 const kind=(q,r,key='')=>{const k=place({...nobody,key},q,r)?.k||'';return k==='contrast'?'cause':k};
 return {follow,closing,quiet,aside,turnsFor,handle,knew,kind,goals,order,labels,line,reply,rationale,listen,repair,answer,getKnown,nextKey,recap}
})();
