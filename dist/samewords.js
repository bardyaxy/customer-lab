// Two customers use the same words for different problems. Three questions each, no coaching until the end.
// Customers here are invented and stand apart from Grove & Tide and from the learner's own April.
const sameWords=(()=>{
 const W=witness,S=W.shapes,any=(...hits)=>(...x)=>hits.some(h=>h.test?h.test(x[0]):h(...x)),K=storyKit('same'),{nav,person,advice,tell,people,lines,form}=K;
 const LIMIT=3;
 const pairs={
  count:{
   title:'The count doesn’t match',line:'The warehouse count doesn’t match what we were billed for.',cast:['wh','ap','buyer','vp'],key:'where',
   split:'Both warehouses had everything they paid for. One wrote it on the wrong order. The other moved it after counting.',better:'When did the two numbers last agree?',
   topics:{
    story:[S.story],
    often:[any(S.often,S.effort,/\b(last month|how many (?:orders|bills|deliveries)|how long does)\b/),{wh:'How often does this happen?'}],
    how:[v=>/\b(how|why|who)\b/.test(v)&&/\b(happen\w*|end up|ended up|get|got|wrong|mix\w*|pick\w*|cho\w*|typed?|enter\w*|move\w*|order number|other site|there|cause[ds]?)\b/.test(v)&&!/\bhow (?:often|many|much|long)\b/.test(v)||/\b(root cause|what caused)\b/.test(v)],
    setup:[v=>S.setup(v)||/\b(set ?up|settings?|screen|system|software|allow\w*|required|field|configur\w*|check for|catch|warn\w*|slip)\b/.test(v),{ap:'What does the count screen let people enter?'}],
    late:[v=>/\b(how much (?:is|was) (?:it|that|this|the bill)|paid|pay|payment|due|late|overdue|hold|held|holding|on hold|stuck)\b/.test(v),{ap:'Is the bill on hold or paid?'}],
    impact:[any(S.impact,S.worry,/\b(cost|mean\w*|impact|affect\w*|chang\w*|decision|decid\w*|matter\w*|hurt|effect|business|because of|reorder\w*|lose|lost)\b/),{vp:'Did this change a decision you made?'}],
    agree:[v=>S.when(v)||/\b(agree\w*|last match\w*|first differ\w*|start\w*|at delivery|on delivery|the day|ever match\w*)\b/.test(v),{ap:'When did the numbers last agree?'}],
    where:[v=>/\b(wheres?|shelf|dock|warehouse|building|missing|rest|others?|entered|logged|recorded|wrote|written|short|(?:all|really|actually|physically) (?:here|there|arrive\w*|missing)|look(?:ed)? for|find|found|recount\w*|mov(?:e|ed|ing))\b/.test(v),{wh:'Where did you write down the others?',buyer:'Where did the supplier say they went?'}],
    order:[v=>/\b(order\w*|supplier|deliver\w*|sent|sen[dt]|shipped|everything|price|right quantity|bill (?:right|correct)|bill\w*)\b/.test(v)&&!/\b(counted?|order number)\b/.test(v),{buyer:'Did the supplier send everything you ordered?'}],
    count:[v=>/\b(count\w*|how many|receiv\w*|arriv\w*|came in|number\w*|see|saw|show\w*)\b/.test(v),{wh:'What did you count?'}],
    goal:[any(S.goal,/\b(would you (?:want|like|change)|better|improve|help you)\b/),{vp:'What would you want to be different?'}]
   },
   guess:{ap:'Would automatic invoice capture fix this?',buyer:'So the supplier sent you short, right?',vp:'Would a dashboard help you see this sooner?'},
   customers:[
    {name:'A candle maker',makes:'We make candles. We sell them online and in gift shops.',brand:'1,200 jars ordered at $4 each',best:'setting',near:['process'],
     reveals:['wh.where','wh.how','ap.how'],recap:[/\b(order 75|(?:wrong|another|different|other) order|typed|typo|mistyped|swapp\w*|night crew|wrong number)\b/,'That’s right. The night crew put 500 on order 75.'],
     say:{
      story:{wh:'Two crews unloaded that delivery. The day crew logged 700 on order 57.',ap:'The bill said 1,200 jars, and the count said 700. I’ve been looking for the other 500.',buyer:'I ordered 1,200 jars. The supplier says it sent them all.',vp:'I was told we were 500 jars short, so I almost ordered more.'},
      where:{wh:'All 1,200 jars are on the shelf. The night crew counted 500 of them on order 75 instead of 57.',buyer:'The supplier says all 1,200 were delivered on March 12.',ap:'>I can’t see the shelf. My screen says 700 on order 57.',vp:'>I was told we were 500 short. Ask Receiving.'},
      count:{wh:'700 on order 57. That was the day crew.',ap:'The bill says 1,200. The count on that order says 700.',any:'>Receiving does the counting.'},
      agree:{ap:'They never did. The count was 700 from the first day.',wh:'The day crew’s count was right. The night crew’s went somewhere else.',any:'>Ask Accounts Payable. They compare the two.'},
      how:{wh:'They type the order number from the slip. 57 and 75 are easy to swap.',ap:'Someone typed the wrong order number. I found it by looking for 500 jars.',any:'>Ask Receiving how they enter a count.'},
      often:{wh:'Twice last month. Both were typed by hand.',ap:'Two bills last month. Each took me about an hour to track down.',any:'>Receiving and Accounts Payable would know.'},
      setup:{ap:'It accepts any open order, even from another supplier. I don’t think anyone has looked at that setting.',wh:'It lets me save a count on any order number I type.',any:'>Ask the people who use that screen.'},
      late:{ap:'I’m holding the $4,800 bill. It’s due next week.',vp:'It’s on hold until the numbers agree.',any:'>Accounts Payable handles the bill.'},
      order:{buyer:'Yes. One order for 1,200 jars, and one bill for 1,200.',ap:'The bill matches the order. The count doesn’t.',any:'>Procurement placed the order.'},
      impact:{vp:'Nearly. I was about to buy 500 more jars for $2,000. We already had them.',ap:'I spent an hour looking for jars that weren’t lost.',any:'>Ask Finance what it changed.'},
      goal:{vp:'I want to trust the count before I reorder.',wh:'I’d like the screen to stop me when the number is wrong.',any:'I’d like to stop chasing things that aren’t missing.'}
     },
     know:{story:'500 jars are missing from one record.',where:'Every jar is here. 500 were counted on another order.',count:'Order 57 shows 700 of 1,200.',agree:'The numbers never agreed on this order.',how:'Someone typed the wrong order number.',often:'It happened twice last month.',setup:'The screen accepts any order number.',late:'The bill is waiting and not yet due.',order:'The supplier sent it all.',impact:'Finance almost bought jars it already had.',goal:'They want a count they can trust.'},
     ideas:{setting:['wh','Good. If the screen checks the order number against the slip, we’d both sleep better. Can we try it on the next delivery?','That fits this customer.','The jars are here and the count is on the wrong order. Check what the current setup allows before you promise it.'],process:['wh','We could read the numbers out loud to each other. I’d rather the screen caught it.','That could work.','A second look helps. Ask whether the screen they already use can do the checking.'],product:['ap','We already have a place to enter counts. What would another tool do?','That adds a tool nobody asked for.','Start with the screen where the mistake happens.'],leave:['vp','I nearly bought 500 jars I already had. I can’t leave that.','They told you why it matters.','Finance almost spent $2,000 on the wrong count.']},
     done:'The next three deliveries land on the right order.',ruled:'The supplier wasn’t short and no truck was late.'},
    {name:'A snack brand',makes:'We make snacks. They’re in stores and offices.',brand:'600 cases ordered',best:'process',near:['leave'],
     reveals:['wh.where','wh.how'],recap:[/\b(moved|move|other site|another site|transfer\w*|van|second site|drove|different site)\b/,'That’s right. 20 cases moved, and nobody wrote it down.'],
     say:{
      story:{wh:'All 600 cases came in. A week later the shelf had 580.',ap:'We paid for 600. Then I heard the shelf said 580.',buyer:'I ordered 600, and 600 were delivered.',vp:'The shelf didn’t match the bill, so I held off on a reorder.'},
      where:{wh:'All 600 arrived. A week later 20 went to our other site, and nobody wrote it down.',buyer:'All 600 were delivered. The supplier has a signed slip.',ap:'>I can’t see the shelf. The bill was for 600.',vp:'>I’m told they turned up at the other site. Ask Receiving.'},
      count:{wh:'600 on the day they came. 580 on the shelf now.',ap:'600 when we paid the bill.',any:'>Receiving does the counting.'},
      agree:{ap:'On delivery day. The order, the bill and the count all said 600.',wh:'The day they came in. We were 20 off a week later.',any:'>Ask Accounts Payable. They compare the two.'},
      how:{wh:'Someone drove them across in a van. There’s no form for moving stock.',ap:'It wasn’t the bill. Something happened after we paid.',any:'>Ask Receiving how cases move between sites.'},
      often:{wh:'Three times last month. We found every case.',ap:'I hear about it three times a month. Each one takes about two hours to sort out.',any:'>Receiving would know.'},
      setup:{ap:'The count screen worked. Moves between sites don’t go through it.',wh:'I enter deliveries. There’s nowhere to enter a move.',any:'>Ask the people who use that screen.'},
      late:{ap:'We paid it on time. There was nothing to hold.',vp:'It’s paid.',any:'>Accounts Payable handles the bill.'},
      order:{buyer:'Yes. 600 ordered, 600 delivered.',ap:'The bill, the order and the delivery agreed.',any:'>Procurement placed the order.'},
      impact:{vp:'I held off on a reorder until we knew which site had the stock. Nothing was written off.',wh:'We spent an afternoon counting both sites.',any:'>Ask Finance what it changed.'},
      goal:{vp:'I want to know what each site has before I reorder.',wh:'I’d like the van driver to leave a note.',any:'I’d like to stop reopening bills that were right.'}
     },
     know:{story:'The numbers split after delivery, not on the day.',where:'Every case is accounted for. 20 moved after the count.',count:'600 arrived and 580 are on this shelf.',agree:'The numbers agreed on delivery day.',how:'Cases moved between sites with no record.',often:'It happened three times last month.',setup:'The spending tools never see a move between sites.',late:'The bill was right and paid.',order:'The supplier sent it all.',impact:'A reorder waited. Nothing was lost.',goal:'They want stock they can see by site.'},
     ideas:{process:['wh','I can do that. One line in the log each time cases leave the building.','That fits this customer.','The bill was right. The cases moved afterwards, so this belongs with Operations and not in the finance software.'],setting:['ap','Our bills already match. What would that setting catch?','That fixes a step that works.','The order, the bill and the count agreed on delivery day. Look at what happened next.'],product:['ap','We’d be buying a tool for bills that were never wrong.','That doesn’t reach the problem.','Nothing in this spending workflow could see a van.'],leave:['vp','Nobody lost money. I’d still like to know where my stock is.','Fair for the finance tools.','You can leave the bill process alone. The site log still needs an owner.']},
     done:'Both sites agree after the next move.',ruled:'The bill was right, and nothing was short on delivery.'}
   ]
  },
  report:{
   title:'The report was wrong',line:'Marketing’s report was wrong again.',cast:['am','it','mkt','vp'],key:'wrong',
   split:'One charge never reached the books. The other was fixed before anyone used the number.',better:'Who used it before it was fixed?',
   topics:{
    story:[S.story],
    often:[any(S.often,/\b(how many|last month|how long does (?:it|each|one))\b/,v=>S.effort(v)&&!/\bhow long (?:did|was)\b/.test(v)),{am:'How many were there last month?'}],
    owner:[v=>/\b(who|whose|whos)\b/.test(v)&&/\b(own\w*|chang\w*|fix\w*|responsib\w*|control\w*|manage\w*|decid\w*|in charge|check\w*)\b/.test(v),{it:'Who can change that connection?'}],
    used:[v=>(S.impact(v)||S.worry(v)||/\b(us(?:e|ed|ing)|rel(?:y|ied)|decision|decid\w*|approv\w*|act\w* on|change\w*|based|forecast|because of|affect\w*|impact|matter\w*|mean\w*|cost|hurt|look(?:ed)? at|trust\w*|saw it)\b/.test(v))&&!/\bwhat (?:changed|did you change) (?:in|on) the\b/.test(v)&&!S.goal(v),{vp:'Did you use that report before it was fixed?',mkt:'Did it change what you spent?'}],
    error:[v=>/\b(error|message|logs?|sync\w*|reject\w*|refus\w*|fail\w*|post\w*|netsuite|integration|reach\w*|go through|went through|connection|system say|ramp|books)\b/.test(v),{it:'What does the system say about that charge?',am:'Did the charge reach the books?'}],
    fixed:[v=>S.when(v)||/\b(fix\w*|correct\w*|sort\w* out|resolved?|still|catch|caught)\b/.test(v),{am:'When did you fix it?'}],
    wrong:[v=>/\b(what|whats|which|where|how|why|show me|was|did|is)\b/.test(v)&&/\b(wrong|missing|department|cod(?:e|ed|ing)|label\w*|happen\w*|charges?|report|numbers?|mistake|see|saw|show\w*|off)\b/.test(v),{am:'What was wrong with it?',mkt:'What did you see on the report?'}],
    goal:[any(S.goal,/\b(would you (?:want|like|change)|better|improve|help you)\b/),{vp:'What would you want to be different?'}]
   },
   guess:{am:'Would a default department on the card fix this?',it:'So the card had the wrong department, right?',mkt:'Would you like alerts when a report changes?'},
   customers:[
    {name:'A pet food brand',makes:'We make pet food. We sell it online and in pet shops.',brand:'An event charge is missing',best:'setting',near:[],
     reveals:['am.wrong','it.wrong','it.error','am.error','am.story'],recap:[/\b(old|retired|inactive|refus\w*|reject\w*|never (?:posted|reached|synced)|didnt (?:post|sync|reach|go through)|sync\w* (?:fail\w*|error|problem|issue)|fail\w* (?:to )?sync\w*|(?:charge|entry|it) failed|error)\b/,'That’s right. The books keep refusing an old department code.'],
     say:{
      story:{am:'An event charge went through in Ramp and never showed up in the books.',it:'Accounting sent me a ticket about one entry. I haven’t changed anything yet.',mkt:'I ran an event, and it isn’t on my report.',vp:'Marketing’s total looked low, so I stopped using that report.'},
      wrong:{am:'The charge has the right department in Ramp. It never reached the books. NetSuite refused it.',mkt:'My event isn’t there at all. I know I spent the money.',it:'It’s an old department code. The books don’t accept it anymore.',vp:'>I just know the total looked low. Ask Accounting.'},
      error:{it:'The department is inactive. We retired that code in March, and the connection still sends it.',am:'No. I’ve sent it twice and got the same error both times.',mkt:'>I only see the report. Ask Accounting.',vp:'>Ask Accounting. They watch the errors.'},
      fixed:{am:'It isn’t fixed. Sending it again gives the same error.',it:'I can change the code today. Someone has to check it posts once.',any:'>Accounting is working on it.'},
      used:{vp:'I stopped using it. My team rebuilds the forecast from a separate file.',mkt:'I kept my own list, so no. It’s annoying to run two.',any:'>Ask Finance which report it used.'},
      often:{am:'36 of 900 entries last month. About ten minutes each.',it:'Every charge for that department will fail until we change it.',any:'>Accounting counts those.'},
      owner:{it:'I can change where that code points. Accounting should check the result.',am:'IT owns the connection. I check that each entry posts once.',any:'>Ask IT.'},
      goal:{vp:'One report I can trust.',am:'I want each charge to post once.',any:'I’d like my event to show up.'}
     },
     know:{story:'One charge is missing from the report.',wrong:'The charge never posted.',error:'An old department code is being refused.',fixed:'Sending it again won’t help.',used:'Finance keeps a second report going.',often:'36 entries at ten minutes is six hours a month.',owner:'IT changes the connection and Accounting checks it.',goal:'They want one report.'},
     ideas:{setting:['it','I can point it at the new code and send one charge through as a test.','That fits this customer.','Here the entry really was refused. Fix where the code points, then check that one entry posts once.'],process:['am','I could keep sending them by hand. The error won’t change.','That repeats the work.','The same entries will fail next month. Find what refuses them.'],product:['vp','I already have two systems that don’t agree. A third won’t help.','That adds another place to disagree.','Start with the one field that’s being refused.'],leave:['vp','I’m running two reports every month. I’d like to stop.','They told you what it costs.','Six hours of retries and a second forecast are worth a small test.']},
     done:'A month goes by with no refused entries.',ruled:'The department was right on the card.'},
    {name:'A coffee roaster',makes:'We roast coffee. We sell to cafes and online.',brand:'An event charge sat in Sales',best:'leave',near:['setting'],
     reveals:['am.wrong','mkt.wrong','it.wrong','am.story','am.fixed'],recap:[/\b(already (?:fixed|sorted|right|corrected)|same (?:day|afternoon)|fixed (?:it|before|already)|nobody (?:used|noticed|relied)|no (?:one used|decision|impact|harm)|didnt (?:matter|change|affect|hurt)|not a (?:big deal|problem))\b/,'That’s right. It was sorted before anyone used it.'],
     say:{
      story:{am:'A charge posted to Sales in the morning. I moved it after lunch.',it:'Nothing on my side. Everything posted.',mkt:'My event was missing one morning. It was there by the afternoon.',vp:'I heard it was wrong for a few hours. I hadn’t opened it yet.'},
      wrong:{am:'It said Sales. I moved it to Marketing that same afternoon.',mkt:'My event was missing in the morning. It was there after lunch.',it:'Nothing failed. The charge posted with the wrong department.',vp:'>It looked fine to me. Ask Accounting.'},
      error:{it:'There’s no error. It posted the first time.',am:'It posted fine. It just had the wrong department.',any:'>Ask Accounting. They watch the entries.'},
      fixed:{am:'The same day. I check new charges every afternoon.',mkt:'Before I needed it.',any:'>Accounting would know.'},
      used:{vp:'No. The report I used was already right.',mkt:'No. I didn’t decide anything that morning.',any:'>Ask Finance which report it used.'},
      often:{am:'Six last month. About four minutes each.',any:'>Accounting counts those.'},
      owner:{am:'I check them. It’s a short job.',it:'The connection is fine. Accounting handles the labels.',any:'>Ask Accounting.'},
      goal:{vp:'Nothing. I trust the report I get.',am:'I’d tell you if the list got longer.',any:'It works for me.'}
     },
     know:{story:'The report was wrong for part of a day.',wrong:'It was wrong for a few hours.',error:'Nothing was refused.',fixed:'Accounting caught it the same day.',used:'No decision used the wrong number.',often:'Six at four minutes is 24 minutes a month.',owner:'Accounting already has this covered.',goal:'Nobody is asking for a change.'},
     ideas:{leave:['vp','Good. Check back if a wrong number ever reaches me.','That fits this customer.','The check works, and nothing changed because of the mistake. Agree on what would make you look again.'],setting:['am','It might save me 24 minutes a month. I’d want to see the Sales charges stay right too.','Small, and you can say so.','It’s a fair offer if you call it what it is. Nobody’s decision depends on it.'],process:['am','We already catch them the same day. What would we change?','That process works.','They have a daily check. Leave it with the person who runs it.'],product:['vp','What would it fix?','They have nothing for it to fix.','Ask what decision changed. Here the answer is none.']},
     done:'You’d look again if a wrong total reached a decision.',ruled:'Nothing failed, and no decision used the wrong number.'}
   ]
  }
 };
 const moves=[['setting','Test a setting they already have'],['process','Change who does what, or when'],['product','Add another product'],['leave','Leave it alone for now']];
 const pitch=/\b(alerts?|notifications?|dashboards?|automat\w*|turn(?:ing)? on|enabl\w*|install\w*|upgrad\w*|demo|buy|sell you|sign up|roll(?:ing)? out|(?:new|another|extra) (?:tool|product|feature|module|system|software)|ramp|bill pay|invoice capture|virtual card|default department|coding rule)\b/;
 const accuse=/\b(so|right|correct|must have|obviously|clearly)\b/;
 // One book per customer. The two customers in a pair answer the same topics.
 const books={};
 for(const [id,p] of Object.entries(pairs))p.customers.forEach((c,i)=>{
  const facts=Object.fromEntries(Object.entries(p.topics).map(([t,[hit]])=>[t,{hit:v=>hit(v),say:c.say[t],know:c.know[t],open:''}]));
  const asks=Object.fromEntries(p.cast.map(r=>[r,[...Object.entries(p.topics).filter(([,x])=>x[1]?.[r]).map(([t,x])=>[t,x[1][r]]),...(p.guess[r]?[['guess',p.guess[r]]]:[])]]));
  const ask=(r,...list)=>Object.fromEntries(p.cast.map(w=>[w,list[p.cast.indexOf(w)]]));
  books[id+i]={why:id==='count'?{wh:'how',ap:'how',buyer:'order',vp:'impact'}:{am:'wrong',it:'error',mkt:'used',vp:'used'},firm:c.makes,decides:[p.key],asks,pass:Object.fromEntries(p.cast.map(r=>[r,'They work with a different record.'])),facts:{...facts,guess:{hit:()=>false,say:id==='count'?{ap:'I don’t type much. What would it catch?',buyer:'No. '+(i?'All 600':'All 1,200')+' were delivered.',vp:'What would it show me that the count doesn’t?'}:{am:i?'It might. These take me 24 minutes a month.':'The department is right on the card.',it:i?'Yes, but only until that afternoon.':'No. The card was right. The books refused the code.',mkt:'I’d rather the report was right.'},know:'',open:''}},
   claims:[{id:'recap',type:'checked',hit:r=>!r.neutral&&!pitch.test(r.v)&&c.recap[0].test(r.v),say:{any:c.recap[1]},know:c.know[p.key],note:''},{id:'claim',hit:r=>!r.neutral&&accuse.test(r.v)&&!pitch.test(r.v)&&/\b(short\w*|late|lost|stolen|overcharg\w*|overbill\w*|wrong|fail\w*|broke\w*|sync|error|fault|sales|department|save\w*|cost)\b/.test(r.v),say:id==='count'?{any:i?'I wouldn’t say that. The delivery was right.':'I wouldn’t say that. We haven’t lost anything.'}:{any:i?'I wouldn’t say that. It was sorted the same day.':'I wouldn’t say that yet. Look at what the books did with it.'},note:''}],
   pitch:{hit:r=>pitch.test(r.v),say:Object.fromEntries(p.cast.map(r=>[r,{ap:'What would it have caught here?',wh:'I just need people to write things down.',buyer:'The order was fine. What would it change?',vp:'What problem would that solve for us?',am:'Which part of this would it fix?',it:'What would it connect to?',mkt:'I’d rather talk about what happened.'}[r]])),know:'',open:'',note:''},
   vague:{say:{any:'Could you ask me about one thing? A record, a day or a decision.'},note:''}
  }
 });
 // The first line for each topic that gives the case away.
 const order=Object.keys(pairs);
 const quiet=()=>({asks:[],idea:''});
 const fresh=()=>({pair:'count',at:0,page:'open',who:'',runs:{},seen:[]});
 let st=fresh(),writing=false,missed='',draft='';
 const pair=()=>pairs[st.pair],key=(i=st.at)=>st.pair+i,run=(i=st.at)=>st.runs[key(i)]??=quiet(),client=(i=st.at)=>pair().customers[i];
 const reveals=(i,r)=>r.know&&(r.id==='recap'||client(i).reveals.includes(r.who+'.'+r.id));
 const replies=(i=st.at)=>{const known=[];return run(i).asks.map(a=>{const r=W.ask(books[key(i)],a.who,a.q,'',known);if(r.know)known.push(r.id);return r})};
 function tidy(x){
  const out=fresh();if(!x||typeof x!=='object')return out;
  if(pairs[x.pair])out.pair=x.pair;if(x.at===1)out.at=1;
  if(Array.isArray(x.seen))out.seen=x.seen.filter(k=>pairs[k]).slice(0,2);
  for(const id of order)for(const i of [0,1]){const r=x.runs?.[id+i];if(!r||typeof r!=='object')continue;out.runs[id+i]={asks:Array.isArray(r.asks)?r.asks.filter(a=>a&&pairs[id].cast.includes(a.who)&&typeof a.q==='string'&&a.q.trim()).map(a=>({who:a.who,q:a.q.slice(0,340)})).slice(0,LIMIT):[],idea:moves.some(([m])=>m===r.idea)?r.idea:''}}
  const r=out.runs[out.pair+out.at],ready={open:true,ask:true,asked:r?.asks.length,suggest:true,review:r?.idea,side:order.length&&[0,1].every(i=>out.runs[out.pair+i]?.idea)};
  if(pairs[out.pair].cast.includes(x.who))out.who=x.who;out.page=ready[x.page]?x.page:'open';return out
 }
 const copy=()=>JSON.parse(JSON.stringify(st)),keep=()=>{memory.samewords=copy();persist()};
 st=tidy(memory.samewords);
 const started=id=>Object.entries(st.runs).some(([k,r])=>(!id||k.startsWith(id))&&(r.asks.length||r.idea));
 // Tools stay separate here, so opening the org chart can't give the cause away.
 const context=()=>({blind:!run().idea,...(run().idea?{id:{count0:'delivery',count1:'delivery',report0:'sync',report1:'coding'}[key()]}:{})});

 const tabs=()=>'<div class="ivDates swTabs" role="group" aria-label="Choose a complaint">'+order.map(k=>nav('pair:'+k,pairs[k].title+(st.seen.includes(k)?'<small>Done</small>':''),'cdQuestion','aria-pressed="'+(k===st.pair)+'"')).join('')+'</div>';
 function open(){
  const p=pair(),fin=[0,1].map(i=>run(i).idea);
  return '<section class="cdPanel cdCall"><div class="cdTag">Same words, new customers</div><h1>Two customers said the same thing.</h1>'+person(st.pair==='count'?'am':'mkt','“'+p.line+'”')+
   '<p class="cdLead swLead">You get three questions with each one. Then suggest a next step. The coaching comes at the end.</p>'+tabs()+
   '<div class="cdButtons">'+nav('meet:'+(fin[0]&&!fin[1]?1:0),fin[0]&&fin[1]?'Start again with '+p.customers[0].name.toLowerCase():(run(fin[0]?1:0).asks.length?'Go back to ':'Talk to ')+p.customers[fin[0]?1:0].name.toLowerCase())+(fin[0]&&fin[1]?nav('side','See both calls','cdAlt'):'')+'</div></section>';
 }
 const left=()=>LIMIT-run().asks.length;
 const remain=()=>left()===1?'1 question left':left()+' questions left';
 function ask(){
  const c=client(),p=pair();
  return '<section class="cdPanel cdCall ivWide"><div class="cdTag">'+c.name+' · '+remain()+'</div><h1>Who do you want to ask?</h1>'+person(st.pair==='count'?'am':'mkt','“'+p.line+'”')+
   '<div class="ivCast swCast">'+people(p.cast.map(r=>[r,roles[r][1]]),st.who)+'</div>'+(missed?'<p class="cdHint" role="status">'+missed+'</p>':'')+
   (st.who?writing?form('sw',st.who,'lines',draft):'<h2 class="cdNext">Ask the '+K.call(st.who)+'</h2>'+lines((books[key()].asks[st.who]||[]).slice(0,4),'q.')+nav('own','Ask in your own words','cdLink'):'')+
   (run().asks.length?'<div class="cdLinks">'+nav('advise','I’m ready to suggest something','cdLink')+'</div>':'')+'</section>';
 }
 function asked(){
  const r=replies().at(-1);
  return '<section class="cdPanel cdCall"><div class="cdTag">You asked the '+K.call(r.who)+' · '+remain()+'</div><h1 class="cdQuote">'+safe(r.q)+'</h1>'+person(r.who,'“'+safe(r.a)+'”')+
   '<div class="cdButtons">'+(left()?nav('people','Ask another question')+nav('advise','Suggest a next step','cdAlt'):nav('advise','Suggest a next step'))+'</div>'+
   (own(r)?'<div class="cdLinks">'+nav('undo','That’s not what I asked. Take it back','cdLink')+'</div>':'')+'</section>';
 }
 // Simple rules can misread somebody's own words. Taking a question back costs nothing.
 const own=r=>!(books[key()].asks[r.who]||[]).some(([,line])=>line===r.q);
 const script=(i,mark)=>{const all=replies(i),first=all.findIndex(r=>reveals(i,r));return '<ol class="swTalk">'+all.map((r,n)=>'<li class="'+(mark&&reveals(i,r)&&n===first?'isClue':'')+'"><p><b>You asked the '+K.call(r.who)+'</b> '+safe(r.q)+'</p><div class="cdAnswer">'+avatar(r.who,30)+'<p>“'+safe(r.a)+'”</p></div></li>').join('')+'</ol>'};
 function suggest(){
  return '<section class="cdPanel cdCall"><div class="cdTag">'+client().name+'</div><h1>What would you try first?</h1>'+(run().asks.length?'<details class="ivNotes"><summary>Read the call again</summary>'+script(st.at)+'</details>':'')+lines(moves,'idea:')+(left()?'<div class="cdLinks">'+nav('people','Ask another question','cdLink')+'</div>':'')+'</section>';
 }
 // Only name a weak moment that really happened. A question the lab couldn't read never counts.
 function moments(i=st.at){
  const all=replies(i),c=client(i),p=pair(),k=p.key,out=[],found=all.some(r=>reveals(i,r)),who=p.cast.find(r=>c.say[k][r]&&c.say[k][r][0]!=='>');
  const line=p.topics[k][1][who];
  all.forEach((r,n)=>{
   const act=r.id==='guess'?(pitch.test(W.plain(r.q))?'pitch':'premise'):r.type;
   if(act==='pass')out.push({n,title:'You asked someone who couldn’t know.',note:'The '+K.call(r.who)+' doesn’t work with that record.',who,line});
   if(act==='pitch')out.push({n,title:'You offered a fix before you had a cause.',note:'It used one of three questions and taught you nothing about what happened.',who,line});
   if(act==='premise')out.push({n,title:'You told them what happened.',note:'They had to correct you first. Ask what they saw.',who,line});
  });
  if(!found)out.push({n:-1,title:'You didn’t find out '+(st.pair==='count'?'where the rest went.':'what was wrong with the charge.'),note:'That answer splits these two customers.',who,line});
  return out.slice(0,3)
 }
 function review(){
  const c=client(),r=run(),[who,a,title,note]=c.ideas[r.idea],fit=r.idea===c.best,all=replies(),got=[...new Set(all.filter(x=>x.know).map(x=>x.know))],weak=moments(),found=all.some(x=>reveals(st.at,x));
  const deeper=!all.some(x=>['impact','used'].includes(x.id)&&x.know)?['vp',st.pair==='count'?'Did this change a decision you made?':'Did you use that report before it was fixed?']:!all.some(x=>x.id==='often'&&x.know)?[st.pair==='count'?'wh':'am',pair().topics.often[1][st.pair==='count'?'wh':'am']]:null;
  return '<section class="cdPanel"><div class="cdTag">'+c.name+' · You suggested</div><h1 class="cdQuote">'+moves.find(([m])=>m===r.idea)[1]+'</h1><div class="cdGrid"><div>'+person(who,'“'+a+'”')+advice(title,note)+(fit&&!found?advice('You couldn’t have known that yet.','The idea fits, but you hadn’t found the cause. A customer will ask how you got there.'):'')+
    (fit&&found?'<p class="cdHint"><b>You’d be done when</b> '+(c.done.startsWith('You’d')?'they agree to leave it, and you’d look again if a wrong total reached a decision.':c.done[0].toLowerCase()+c.done.slice(1))+'</p>':'')+'</div>'+
   '<div class="cdChecks"><h2>'+(weak.length?(weak.length===1?'One moment to retry':'Moments to retry'):'What held up')+'</h2>'+
    (weak.length?weak.map(m=>'<div class="swMoment"><b>'+(m.n>=0?'Question '+(m.n+1)+'. ':'')+m.title+'</b>'+(m.n>=0?'<p class="swSaid">“'+safe(all[m.n].q)+'”</p>':'')+'<p>'+m.note+'</p><p><b>Try</b> asking the '+K.call(m.who)+' “'+safe(m.line)+'”</p>'+nav('retry:'+(m.n>=0?m.n:Math.min(all.length,LIMIT-1)),m.n>=0?'Go back to question '+(m.n+1):'Ask that now','cdLink')+'</div>').join(''):'<ul class="swGot">'+got.map(g=>'<li>'+icon('check',16)+safe(g)+'</li>').join('')+'</ul>'+(deeper?'<p class="cdHint"><b>One step further.</b> Ask the '+K.call(deeper[0])+' “'+deeper[1]+'”</p>':'<p class="cdHint">You checked the cause and what it changed. That’s enough to act on.</p>'))+'</div></div>'+
   '<div class="cdButtons">'+(st.at===0?nav('meet:1',(run(1).idea?'Look again at ':'Now talk to ')+pair().customers[1].name.toLowerCase()):nav('side','Put the two calls side by side'))+(fit?'':nav('advise','Try another idea','cdAlt'))+'</div></section>';
 }
 function side(){
  const p=pair(),col=i=>{const c=client(i),r=replies(i),hit=r.some(x=>reveals(i,x)),who=p.cast.find(w=>c.say[p.key][w]&&c.say[p.key][w][0]!=='>');
   return '<article class="cdStory"><div class="cdStoryTop"><h2>'+c.name+'</h2><em>'+c.brand+'</em></div>'+script(i,true)+(hit?'':'<div class="swMissed"><b>What you didn’t hear</b><div class="cdAnswer">'+avatar(who,30)+'<p>“'+c.say[p.key][who]+'”</p></div></div>')+'<dl class="cdTest"><div><dt>What that rules out</dt><dd>'+c.ruled+'</dd></div><div><dt>What fits</dt><dd>'+moves.find(([m])=>m===c.best)[1]+'.</dd></div></dl></article>'};
  const other=order.find(k=>k!==st.pair);
  return '<section class="cdPanel cdBoth"><div class="cdTag">Same words, different problems</div><h1>One line split them.</h1><div class="cdPair swPair">'+col(0)+col(1)+'<p class="cdVerdict"><b>What was different.</b> '+p.split+'</p></div>'+
   advice('Take this to your next account.','Ask “'+p.better+'” before you name a cause.')+
   '<div class="cdButtons">'+(learningPath.onward(st.pair,'cdGo')||btn('nav:company','Now run the company','cdGo'))+btn('nav:training','Back to Practice','cdAlt')+nav('again','Do these calls again','cdLink')+'</div></section>';
 }
 const panes={open,ask,asked,suggest,review,side},stageOf={open:0,ask:1,asked:1,suggest:2,review:2,side:3};
 function draw(){main.innerHTML=K.frame({stage:stageOf[st.page],left:st.page==='open'?'Three questions each':nav('back','‹ Back','cdLink'),body:panes[st.page](),steps:['Listen','Ask','Suggest','Compare'],foot:'Made up customers, for practice.'})}
 const up=()=>({ask:run().asks.length?'asked':'open',asked:left()?'ask':'suggest',suggest:run().asks.length?'asked':'ask',review:'suggest',side:'review'})[st.page]||'open';
 function put(q){
  q=q.trim().slice(0,340);if(!q||left()<1)return;
  const r=W.ask(books[key()],st.who,q);draft='';
  // A question the rules can't read costs nothing. It stays in the box so the learner can reword it.
  if(r.id==='chat'){missed='“'+safe(r.a)+'” Small talk is free. You still have '+remain().replace(' left','')+'.';return}
  if(r.type==='vague'){missed='The '+K.call(st.who)+' didn’t follow that, so it doesn’t count. Try naming a record, a day or a decision.';draft=q;return}
  missed='';writing=false;run().asks.push({who:st.who,q});st.page='asked'
 }
 function act(k,typed){
  const [head,arg]=k.split(':'),was=st.page;if(!['q','typed'].includes(head)&&!head.startsWith('q.')){missed='';draft=''}
  if(k==='back'){st.page=up();writing=false}
  if(head==='pair'&&pairs[arg]){st.pair=arg;st.at=0;st.who='';st.page='open'}
  if(head==='meet'){const i=+arg;if(run(0).idea&&run(1).idea&&!i){st.runs[key(0)]=quiet();st.runs[key(1)]=quiet()}st.at=i?1:0;st.who='';st.page=run().idea?'review':run().asks.length?'asked':'ask'}
  if(k==='people'||k==='lines'){st.page=left()?'ask':'suggest';writing=false;if(k==='people')st.who=''}
  if(head==='who'&&pair().cast.includes(arg)){st.who=arg;st.page='ask';writing=false}
  if(k==='own'&&st.who)writing=true;
  if(head.startsWith('q.')){const l=W.label(books[key()],st.who,head.slice(2),'');if(l)put(l)}
  if(k==='typed')put(typed||'');
  if(k==='undo'&&run().asks.length){const a=run().asks.pop();st.who=a.who;st.page='ask';writing=true;draft=a.q;missed='That one doesn’t count. Say it another way.'}
  if(k==='advise')st.page='suggest';
  if(head==='idea'&&moves.some(([m])=>m===arg)){run().idea=arg;st.page='review'}
  if(head==='retry'){const n=Math.max(0,Math.min(+arg||0,LIMIT-1));run().asks=run().asks.slice(0,n);run().idea='';st.who='';st.page='ask'}
  if(k==='side'&&[0,1].every(i=>run(i).idea)){st.page='side';st.seen=uniq([...st.seen,st.pair])}
  if(k==='again'){st.runs[key(0)]=quiet();st.runs[key(1)]=quiet();st.at=0;st.page='ask';st.who=''}
  keep();
  if(was===st.page&&(['who','own','lines','pair'].includes(head)||missed)){draw();learningPath.sync();(main.querySelector(writing?'textarea':'[data-same="'+k+'"]')||main.querySelector('.cdStage'))?.focus({preventScroll:true});if(head==='who'||writing)main.querySelector('.ivCast+*')?.scrollIntoView?.({block:'nearest'});return}
  render();main.querySelector(writing?'textarea':'.cdStage')?.focus({preventScroll:true});if(writing)$('swForm')?.scrollIntoView?.({block:'center'})
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-same]');if(!b||view!=='samewords')return;act(b.dataset.same)});
 document.addEventListener('submit',e=>{if(e.target.id!=='swForm'||view!=='samewords')return;e.preventDefault();const q=$('swTyped').value.trim();if(q)act('typed',q);else $('swTyped').focus()});
 return {draw,context,pairs,books,moves,moments,mark:()=>({at:st.page+st.pair+st.at,s:copy()}),recall:x=>{st=tidy(x);writing=false;missed=''},state:()=>copy(),tidy,started,open:k=>{if(pairs[k]){st.pair=k;st.at=0;st.page='open';keep()}}}
})();
