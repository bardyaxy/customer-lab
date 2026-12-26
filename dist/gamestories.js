// The games. Each one is the same four parts: decide, see what happens, find out why, help them. Only the last two get harder.
// Easy is one person, two clues and one deeper question. Medium is three people, four clues and two deeper questions.
// Hard is four people and six clues in almost any order, then you name the real problem and ask three deeper questions.
// Everything here is plain words. The room in gameroom.js runs them.
//
// `deep` is what an account manager asks once they know why: when it matters, what they've tried, who has to agree. It never mentions Ramp.
// Whatever you decided, the same talk comes next, so nothing in it can depend on your choice.
// `bring` comes last. Two things Ramp sells and “Nothing to sell here”, and one of the three fits. What each product does was read on Ramp's own pages.
//
// A clue has the person who knows it, what has to be found first (`needs`), and three things to ask. One of them gets the clue.
// `not` is what the other people say on a medium game, and `hint` sends you on. On a hard one, someone who isn't ready yet says `early`,
// and someone who's told you everything gets a check mark.
const gameStories=(()=>{
 const usd=aprilModel.money,num=aprilModel.count,april=n=>aprilModel.replay(fieldCases.sample.map((v,i)=>i===18?0:v).slice(0,n));
 // The tea company's amounts come from the April model.
 const books=april(30),ad=books.adCost,fee=books.creative,plan=books.adPlan+fee,total=ad+fee;
 const PLAN=usd(plan),AD=usd(ad),FEE=usd(fee),LEFT=usd(plan-ad),TOTAL=usd(total),OVER=usd(total-plan);
 const order=books.order,first=600,want=800,each=5;
 const vpRole=text=>['vp','You’re the VP of Finance',text];
 const good=(q,a,clue)=>({q,a,clue}),weak=(q,a,t,n)=>({q,a,t,n});
 // Something to bring. `fits` says who it helps and what it can't do. `no` says why it doesn't fit.
 const fits=(p,name,what,who,cant)=>({p,name,what,who,cant}),no=(p,name,what,no)=>({p,name,what,no}),FREE='Nothing to sell here';
 const texted=why=>no('expenses','Receipts by text','People send a photo right after they buy something.',why);
 return [
 {key:'shoot',level:'easy',min:3,name:'The $900 photo shoot',next:'the $900 photo shoot',art:'brand',
  title:'Run a tea company for three minutes.',text:'Marketing wants '+FEE+' for a photo shoot, and the report says there’s money left. Should you trust it?',
  docs:{report:{icon:'chart',title:'Marketing’s budget report',rows:[['Budget',PLAN],['Spent so far',usd(0),AD],['Money left',PLAN,LEFT]]}},
  bars:{over:{parts:[['Ads missing from the report',ad,AD,'a'],['Photo shoot',fee,FEE,'b']],limit:[plan,'Budget '+PLAN],over:OVER+' over',total:['Total spent',TOTAL],
   say:AD+' in ads and '+FEE+' for the photo shoot come to '+TOTAL+'. The budget was '+PLAN+', so that’s '+OVER+' over.'}},
  routes:{yes:['result','why'],check:['caught','whatif']},
  screens:{
   decide:{role:vpRole('You decide what to spend.'),art:'campaign',h:'Marketing wants '+FEE+' for a photo shoot.',doc:'report',picks:[['yes','Say yes','The report shows plenty of money left.'],['check','Check the report first','Ask Accounting if the number’s right.']]},
   result:{role:vpRole('It’s the end of the month.'),h:'You’re '+OVER+' over budget.',p:'The report said you had '+PLAN+'. It was missing '+AD+' in ads.',bar:'over',go:'Find out why'},
   why:{role:vpRole('You ask Accounting what happened.'),h:'The ads were filed under the wrong team.',person:['am','Accounting Manager','The ads got paid with a Sales card, so the system filed them under Sales. I only found it today.'],fixed:'report',so:'So you said yes to money that wasn’t there.',go:'Next'},
   caught:{role:vpRole('You asked Accounting first.'),h:'Good call. The report was wrong.',person:['am','Accounting Manager',AD+' in ads got paid with a Sales card, so the system filed them under Sales. You really have '+LEFT+' left.'],fixed:'report',go:'What if you hadn’t checked?'},
   whatif:{role:vpRole('This time, you trust the report.'),h:'You’d be '+OVER+' over budget.',p:'A VP who trusts that report says yes. Let’s say that’s what happened.',bar:'over',go:'Next'}
  },
  was:['vp','VP of Finance'],meet:'The VP is your customer. You sell software that tracks spending. Pretend you don’t know what happened.',
  goal:'Find out why the VP said yes. You need two clues.',aim:'Find out why the VP said yes.',hello:'Talk to the VP',
  people:[{r:'vp',name:'VP of Finance',open:'We went '+OVER+' over budget on our launch.'}],
  clues:[
   {id:'saw',who:'vp',asks:[weak('Would our spending alerts help?','Maybe. Alerts about what?','Too soon.','You offered a fix before you knew the problem.'),good('What did your report say when you said yes?','It said '+PLAN+' was left. So '+FEE+' looked fine.','The VP trusted a wrong number.'),weak('So that mistake cost you '+AD+'?','No. We did buy those ads. They were just filed in the wrong place.','Not quite.','That money wasn’t lost. Find out what happened before you put a price on it.')]},
   {id:'would',who:'vp',needs:['saw'],asks:[weak('So the right report would’ve saved you '+OVER+'?','I never said that.','That’s a guess.','Don’t answer for the customer. Ask what they would’ve done.'),weak('Whose fault was it?','Nobody’s, really. The system did it on its own.','That won’t get you far.','Blame makes people careful. Ask about the choice they made.'),good('If it had said '+LEFT+', what would you have done?','I’d have asked Marketing what could wait. But we needed those photos, so I might’ve said yes anyway.','The right number might not have changed the answer.')]}
  ],
  check:'Is it worth fixing? Ask the VP one more question.',
  deep:[
   {who:'vp',open:'Anyway, it’s one bad month. We’ll live.',asks:[weak('Can I show you our software?','For one bad month?','Too soon.','You don’t know if it matters to them yet. Ask what’s coming up.'),good('What’s the next thing you’ll decide with that report?','The summer campaign. It’s $12,000, and they need a yes or no by Friday.','They’ll use that report again by Friday, for $12,000.'),weak('Doesn’t that worry you?','Should it?','That’s your worry, not theirs.','Ask about something they have to do next.')]}
  ],
  bring:[
   fits('cards','A card just for Marketing','Everything on it gets filed under Marketing.','The VP sees the right number before saying yes.','It can’t help if somebody pays with the wrong card again.'),
   texted('They never said a receipt was missing. The ads were under the wrong team.'),
   no('current',FREE,'Tell them to be careful next time.','They’ll use that report again on Friday, and nothing’s changed.')
  ],
  end:{p:'The report was wrong. But the VP needed those photos, and might’ve said yes anyway.',wrong:AD+' in ads got filed under Sales, so the report looked fine.',best:'would',why:'It got the VP to tell you what really mattered.',real:'When someone says a report was wrong, ask what they did because of it.',more:['nav:challenge','Ask your own questions']}},

 {key:'ai',level:'easy',min:3,name:'The AI bill that tripled',next:'the AI bill that tripled',art:'robot',
  title:'The AI bill tripled.',text:'It was $2,000 last month, and now it’s $6,000. Turn it off, or see who’s using it?',
  docs:{bill:{icon:'spark',title:'The AI bill',rows:[['Last month','$2,000'],['This month','$6,000'],['Extra','$4,000']]},waiting:{icon:'inbox',title:'Customers waiting for an answer',rows:[['Yesterday','12'],['Today','240']]}},
  bars:{who:{parts:[['The support team',4800,'$4,800','b'],['Everyone else',1200,'$1,200','a']],total:['The AI bill','$6,000'],say:'The support team used $4,800 of the $6,000 bill. Everyone else used $1,200.'}},
  routes:{off:['result'],check:['caught','whatif']},
  screens:{
   decide:{role:vpRole('You run the money at a toy store.'),art:'robot',h:'The AI bill tripled.',doc:'bill',picks:[['off','Turn it off','$6,000 is way too much.'],['check','See who’s using it','It’ll only take a minute.']]},
   result:{role:vpRole('It’s the next morning.'),h:'Now nobody’s answering customers.',p:'Your support team uses AI to write back. You just turned it off.',doc:'waiting',go:'Find out why it tripled'},
   caught:{role:vpRole('You looked before you cut it.'),h:'Good call. One team needs it.',p:'Your support team uses it to answer 240 customers a day.',bar:'who',go:'What if you’d turned it off?'},
   whatif:{role:vpRole('This time, you turn it off.'),h:'Nobody would answer your customers.',p:'That’s 240 people waiting. Let’s say that’s what happened.',doc:'waiting',go:'Next'}
  },
  was:['vp','VP of Finance'],meet:'This toy store is your customer. You’re about to talk to their Support Manager, whose team answers customers.',
  goal:'Find out why the AI bill tripled. You need two clues.',aim:'Why did the AI bill triple?',hello:'Talk to Support',
  people:[{r:'emp',name:'Support Manager',open:'I don’t get it. We’re not using it any more than before.'}],
  clues:[
   {id:'chat',who:'emp',asks:[weak('Is somebody wasting it?','No. They’re answering customers.','That sounds like blame.','Ask what changed, not who did it.'),good('What’s different from last month?','We used to start a new chat for each customer. Now we keep one going all day. It’s faster.','They keep one long chat going all day.'),weak('Would a cheaper AI help?','Maybe. Is that the problem?','Too soon.','You don’t know what’s running it up yet.')]},
   {id:'reread',who:'emp',needs:['chat'],asks:[good('What does it do each time you ask it something?','It reads the whole chat again first. By 4 o’clock, that’s like reading a book. Every time.','It rereads everything, every time.'),weak('Can your team just use it less?','Then customers wait longer.','That’s not a fix.','They’re not using it more. Find out what one question takes.'),weak('So you wasted $4,000?','We answered every customer. You tell me.','Careful.','They did the same work. Find out why it cost more.')]}
  ],
  check:'Is it worth fixing? Ask one more question.',
  deep:[
   {who:'emp',open:'Oh. Then we’ll start fresh for each customer. That’s free.',asks:[good('How would you know if it happened again?','I wouldn’t. I only heard about it when Finance called.','Nobody sees it until the bill comes.'),weak('So we’re all set?','I guess so.','Not yet.','The fix is free. But find out how they’d catch the next one.'),weak('How much would you pay for this to go away?','I don’t pay for it. Finance does.','Wrong person.','Ask about something they’d know.')]}
  ],
  bring:[
   no('cards','A lower limit on the card','The card stops at a set amount.','The payment would fail, and customers would be stuck waiting again.'),
   no('current',FREE,'Tell them to start a fresh chat.','That part’s free, so say it first. But they’d still find out about the next one from the bill.'),
   fits('ai','AI Spend Management','Shows who’s using AI, and can warn you when it jumps.','Finance sees the jump that week, and not when the bill comes.','It can’t start a fresh chat for them. That part’s free, so tell them first.')
  ],
  end:{p:'Nobody used it more. It reread the same long chat all day, and they paid for all that reading.',wrong:'The AI reread one long chat all day.',best:'reread',why:'It got past who used it, to what each question really cost.',real:'When a bill jumps, ask what changed. Don’t ask who did it.',
   story:['This part really happened.','In one stretch of building this game, the AI wrote about 178,000 tokens and reread 53 million. That’s about 300 for every one it wrote. A token is a small piece of a word.'],more:['product:ai','See how Ramp shows it']}},

 {key:'boxes',level:'easy',min:3,name:'The late box bill',next:'the late box bill',art:'bill',
  title:'A supplier keeps calling.',text:'They want $6,400 for boxes. Pay it now, or see what else is going on?',
  docs:{bill:{icon:'invoice',title:'The box bill',rows:[['Amount','$6,400'],['The boxes','All here'],['Late by','11 days']]}},
  routes:{pay:['result'],check:['caught','whatif']},
  screens:{
   decide:{role:vpRole('You decide what to spend.'),art:'bill',h:'You’re late paying for boxes.',doc:'bill',picks:[['pay','Pay it now','The boxes came, and the price is right.'],['check','See what else is late','It’ll only take a minute.']]},
   result:{role:vpRole('It’s two weeks later.'),h:'Now the trucking company’s calling.',p:'You paid for the boxes. But ten more bills are late too.',tally:[11,1,'Paid','Still late'],go:'Find out why'},
   caught:{role:vpRole('You looked before you paid.'),h:'Good call. It’s not just one bill.',p:'Eleven bills are late, from boxes to trucking.',tally:[11,0,'Paid','Late'],go:'What if you hadn’t looked?'},
   whatif:{role:vpRole('This time, you just pay it.'),h:'You’d fix one bill out of eleven.',p:'Two weeks later, the trucking company calls. Let’s say that’s what happened.',tally:[11,1,'Paid','Still late'],go:'Next'}
  },
  was:['vp','VP of Finance'],meet:'This company is your customer. You’re about to talk to their Accounting Manager, who handles the bills.',
  goal:'Find out why bills keep getting stuck. You need two clues.',aim:'Why do bills get stuck?',hello:'Talk to Accounting',
  people:[{r:'am',name:'Accounting Manager',open:'First the box company called. Now it’s the trucking company.'}],
  clues:[
   {id:'kim',who:'am',asks:[weak('Are you low on cash?','No. We have the money.','That’s a guess.','Late doesn’t always mean broke. Find out where the bill went.'),weak('Would paying bills automatically help?','Someone still has to say yes to them first.','Too soon.','You don’t know what’s slowing them down yet.'),good('Where did those bills get stuck?','In Kim’s inbox. She used to say yes to all of them. She left in August.','The bills still go to someone who left.')]},
   {id:'cover',who:'am',needs:['kim'],asks:[good('Who says yes now that Kim’s gone?','Whoever answers me. Nobody really took it over.','Nobody took over Kim’s job.'),weak('So Kim messed up?','She doesn’t even work here anymore.','Blame won’t help.','Kim’s gone. Ask what happens now.'),weak('Can’t you just say yes to them yourself?','I’m not allowed to. I’d be checking my own work.','That’s a good rule.','Don’t look for a way around it. Ask whose job it is now.')]}
  ],
  check:'Is it worth fixing? Ask one more question.',
  deep:[
   {who:'am',open:'I’ll get someone to say yes to these. It’ll be fine.',asks:[weak('How much money are you losing?','None. We still owe it.','Not quite.','A late bill isn’t lost money. Ask what happens if it stays late.'),weak('So do you need our software?','I need someone to say yes.','Too soon.','Find out what’s at risk first.'),good('Which of these bills can’t wait?','The trucking one. They’ll stop coming on Monday. Then nothing ships.','The trucks stop coming on Monday.')]}
  ],
  bring:[
   no('current',FREE,'Tell them to pick someone new.','That fixes Kim’s bills, so do say it. But it won’t help the next time somebody leaves.'),
   fits('bill','Bill Pay','Sends each bill to the right person, and shows who has it.','Accounting can see where a bill’s stuck before the supplier calls.','It can’t pick who takes over for Kim. They still have to do that.'),
   no('cards','More company cards','Lets more people buy things.','More cards won’t move a bill that’s stuck in an inbox.')
  ],
  end:{p:'Nothing was wrong with the bills. They went to someone who left, and nobody took over.',wrong:'Eleven bills went to Kim, who left in August.',best:'cover',why:'It showed you the whole gap, not just one bill.',real:'When a bill’s late, ask where it’s sitting right now.',more:['ask:approvals','Read a full call about this']}},

 {key:'bill',level:'medium',min:5,name:'The $8,000 bill',next:'the $8,000 bill',art:'stock',
  title:'An $8,000 bill just came in.',text:'The order says pay it. The warehouse says something else.',
  docs:{bill:{icon:'invoice',title:'Check the bill',rows:[['You ordered',num(order)+' cases'],['The bill says',num(order)+' cases'],['The warehouse has',first+' cases']]}},
  bars:{
   paid:{parts:[['Tea in the warehouse',first*each,usd(first*each),'a'],['Tea that isn’t here',(order-first)*each,usd((order-first)*each),'gone']],total:['You paid',usd(order*each)],say:'You paid '+usd(order*each)+'. '+usd(first*each)+' of tea is here and '+usd((order-first)*each)+' isn’t.'},
   held:{parts:[['Tea in the warehouse',first*each,usd(first*each),'a'],['Tea that isn’t here',(order-first)*each,usd((order-first)*each),'gone']],total:['The bill',usd(order*each)],say:'The bill is '+usd(order*each)+'. '+usd(first*each)+' of tea is here and '+usd((order-first)*each)+' isn’t.'},
   store:{parts:[['Bought from you',first,first+' cases','a'],['Bought somewhere else',want-first,(want-first)+' cases','b']],total:['They wanted',want+' cases'],say:'The store wanted '+want+' cases. It got '+first+' from you and '+(want-first)+' somewhere else.'}},
  routes:{pay:['result','store'],check:['caught','store']},
  screens:{
   decide:{role:['ap','You’re in Accounts Payable','You pay the bills.'],art:'stock',h:'A supplier wants '+usd(order*each)+' for tea.',doc:'bill',picks:[['pay','Pay it','The bill matches the order.'],['check','Wait','The warehouse only has '+first+' cases.']]},
   result:{role:['ap','You’re in Accounts Payable','You paid it on April 10.'],h:'You paid for tea that isn’t here.',p:num(order-first)+' cases are missing.',bar:'paid',go:'What happens next?'},
   caught:{role:['ap','You’re in Accounts Payable','You’re holding the bill.'],h:'Good call. '+num(order-first)+' cases are missing.',p:'It isn’t due until April 25, so you have time.',bar:'held',go:'What happens next?'},
   store:{role:['ap','You’re in Accounts Payable','It’s April 14.'],h:'Now a store’s upset.',p:'They wanted '+want+' cases today. You only had '+first+'.',bar:'store',go:'Find out why'}
  },
  was:['ap','Accounts Payable'],meet:'This tea company is your customer. Three people were part of it, and each one saw a different piece.',
  goal:'Find out why the store came up short. Talk to three people and find four clues.',aim:'Why did the store get less?',hello:'Start asking',
  people:[{r:'wh',name:'Warehouse Lead',does:'Counts what comes in',open:'I count every truck that gets here.'},{r:'buyer',name:'Purchasing Manager',does:'Orders from suppliers',open:'I ordered '+num(order)+' cases from them.'},{r:'sales',name:'Sales Manager',does:'Sells to stores',open:'That store was our first big order.'}],
  clues:[
   {id:'count',who:'wh',lead:'First, how much tea was here?',hint:'Ask the person who counts what comes in.',not:{buyer:'I order it. I don’t count it.',sales:'I sell it. The warehouse counts it.'},asks:[weak('Could you have counted wrong?','No. I counted the whole truck.','That’s a guess.','Ask what they counted before you doubt it.'),good('How many cases had come in by April 14?',first+'. One truck came on April 9, and I counted it that day.','Only '+first+' cases had come in.'),weak('Would you like a better way to count your stock?','Not really. The count was right.','Too soon.','You’re fixing something that isn’t broken.')]},
   {id:'truck',who:'buyer',needs:['count'],lead:'So where was the rest of it?',hint:'Ask the person who talks to the supplier.',not:{wh:'It never got here. That’s all I know.',sales:'No idea. I don’t talk to suppliers.'},asks:[good('Where was the rest of the order?','On a second truck. The supplier told me it’d get here April 18.','The rest was on a late truck.'),weak('Did the supplier cheat you?','No. We trust them.','Careful.','That’s a big thing to say without proof.'),weak('Should you find a supplier you can count on?','Over one order? No.','Too big, too soon.','Find out what happened to this order first.')]},
   {id:'told',who:'buyer',needs:['truck'],asks:[weak('Couldn’t you rush it?','For $400, maybe. Nobody asked me to.','Good to know, but not yet.','First find out who knew it was late.'),weak('So it’s your fault the store came up short?','I don’t drive the truck.','Blame shuts people down.','Ask what they did when they found out.'),good('Who did you tell about the late truck?','Sales. I told them before they called the store.','Sales knew the truck was late.')]},
   {id:'offer',who:'sales',needs:['told'],lead:'Now find out what the store was told.',hint:'Ask the person who talks to the store.',not:{wh:'I’ve never talked to a store.',buyer:'I talk to suppliers. Sales talks to stores.'},asks:[weak('Did you lose that store?','I don’t know yet. They haven’t said.','Don’t guess the damage.','Ask what the store was told.'),good('What did you offer the store?','One delivery, with the '+first+' we had. They would’ve taken two deliveries. I just didn’t offer it.','Nobody offered the store a second delivery.'),weak('Would live stock numbers help?','I had the right number. I knew we had '+first+'.','Too soon.','They had the number. Ask what they did with it.')]}
  ],
  check:'Is it worth fixing? Ask two more questions.',
  deep:[
   {who:'sales',open:'It was one order. They’ll get over it.',asks:[weak('So that cost you thousands?','Who said that?','You made that up.','Nobody gave you a number. Ask what the store does next.'),good('What’s the next big thing that store will order?','Summer. 4,000 cases. They pick a supplier on May 1.','A 4,000 case order gets decided May 1.'),weak('Were they mad?','A little.','That’s just gossip.','Ask what’s coming up with that store.')]},
   {who:'buyer',open:'That bill was for all '+num(order)+' cases, by the way.',asks:[good('Who checks what came in before you pay?','Accounts Payable calls the warehouse. When they remember.','Nobody checks every bill against what came in.'),weak('Is your supplier always this bad?','No. That was their first late truck.','Wrong target.','They told you it’d be late. Ask how a wrong bill gets caught.'),weak('So you just pay for tea that isn’t here?','Not on purpose.','That stings.','Ask how they’d catch a wrong bill.')]}
  ],
  bring:[
   fits('buy','Bill matching','Checks each bill against what came in.','Nobody pays for tea that isn’t there, even when they forget to call.','It can’t call the store. Offering two deliveries is a new habit, and it’s free.'),
   no('bill','Faster payments','Gets the money out the same day.','They’d still pay for tea that isn’t there, just sooner.'),
   no('current',FREE,'Tell them to offer two deliveries.','That part’s free, so do tell them. But the next wrong bill could still get paid.')
  ],
  end:{p:'It looked like a billing problem. Really, nobody offered the store a second delivery.',wrong:'Sales knew the truck was late, and still offered just one delivery.',best:'offer',why:'You followed the problem all the way to the customer.',real:'When a bill looks wrong, ask who else was waiting on that order.',more:['nav:invoice','Ask your own questions']}},

 {key:'jars',level:'medium',min:5,name:'The missing jars',next:'the missing jars',art:'candle',
  title:'500 jars are missing.',text:'A candle company can’t find them. Buy more, or look first?',
  docs:{count:{icon:'box',title:'The jar count',rows:[['Ordered','1,200'],['Counted','700','1,200'],['Missing','500','0']]}},
  bars:{extra:{parts:[['Jars you already had',1200,'1,200','a'],['Jars you just bought',500,'500','b']],total:['Jars you have now','1,700'],say:'You already had 1,200 jars. You bought 500 more, so now you have 1,700.'}},
  routes:{buy:['result'],check:['caught','whatif']},
  screens:{
   decide:{role:vpRole('You run the money at a candle company.'),art:'candle',h:'500 jars are missing.',doc:'count',picks:[['buy','Buy 500 more','It’s $2,000, and you need them.'],['check','Look for them first','Have someone check the shelf.']]},
   result:{role:vpRole('It’s the next day.'),h:'You already had them.',p:'All 1,200 jars were on the shelf. You spent $2,000 on more.',bar:'extra',go:'Find out why'},
   caught:{role:vpRole('You had someone look.'),h:'Good call. They’re all here.',p:'All 1,200 jars are on the shelf. The count was wrong.',fixed:'count',go:'What if you hadn’t looked?'},
   whatif:{role:vpRole('This time, you trust the count.'),h:'You’d buy jars you already have.',p:'That’s $2,000 on the wrong count. Let’s say that’s what happened.',bar:'extra',go:'Next'}
  },
  was:['vp','VP of Finance'],meet:'This candle company is your customer. Three people touched that order.',
  goal:'Find out why the count was wrong. Talk to three people and find four clues.',aim:'Why was the count wrong?',hello:'Start asking',
  people:[{r:'buyer',name:'Purchasing Manager',does:'Orders from suppliers',open:'I ordered 1,200 jars, and they sent 1,200.'},{r:'ap',name:'Accounts Payable',does:'Pays the bills',open:'I match every bill to the count.'},{r:'wh',name:'Warehouse Lead',does:'Counts what comes in',open:'Two crews unloaded that truck, day and night.'}],
  clues:[
   {id:'typed',who:'wh',lead:'The jars were on the shelf. So how did they get counted?',hint:'Ask the person who counts what comes in.',not:{buyer:'I order them. I don’t count them.',ap:'I just see a number on my screen.'},asks:[weak('Did someone take them?','No. They never left the shelf.','That’s a guess.','Nothing was missing. Ask how they got counted.'),weak('Would barcode scanners help your crews count faster?','Maybe. What do you think went wrong?','Too soon.','You don’t know what went wrong yet.'),good('Where did the other 500 get written down?','On order 75. The night crew meant to type 57.','500 jars went on the wrong order.')]},
   {id:'lids',who:'buyer',needs:['typed'],lead:'Order 75? What was that one for?',hint:'Ask the person who places the orders.',not:{wh:'It’s just a number on a slip to me.',ap:'I’d have to look it up. Purchasing placed it.'},asks:[weak('Should you drop that supplier?','They did everything right. Why would I?','Wrong target.','The jars came. Ask about order 75.'),good('What was order 75 for?','Lids. It’s from a whole different company.','Order 75 was for lids, not jars.'),weak('Is the night crew careless?','I’ve never worked with them.','Blame won’t help.','Ask about the order, not the people.')]},
   {id:'often',who:'ap',needs:['lids'],lead:'Now find out if this happens a lot.',hint:'Ask the person who gets stuck when the numbers don’t match.',not:{wh:'We type it in and move on.',buyer:'I only hear about it if a supplier complains.'},asks:[good('How often do you have to fix one of these?','Twice last month. Each one took me about an hour.','It happened twice last month.'),weak('So you’re paying the wrong bills?','No. I hold them until the numbers match.','That’s a guess.','Ask how often this happens.'),weak('Would another person help you keep up with this?','Let’s not get ahead of ourselves.','Too soon.','Find out how big it is first.')]},
   {id:'stops',who:'ap',needs:['often'],asks:[weak('Can’t people just be more careful?','They are. It still happens.','That won’t fix it.','Find out what happens when someone slips.'),weak('Want to see our software?','To fix what, exactly?','Too soon.','You’re one question away. Find out what stops a wrong number.'),good('What happens if someone types the wrong number?','Nothing. The screen takes any order, even one for lids.','Nothing stops a wrong number.')]}
  ],
  check:'Is it worth fixing? Ask two more questions.',
  deep:[
   {who:'ap',open:'It’s two hours a month. I can live with it.',asks:[good('What happens when you get busier?','The holidays. Ten trucks a week, not two. I can’t fix ten of these.','At the holidays, it’ll happen a lot more.'),weak('Isn’t two hours a lot?','Not really.','Don’t make it bigger than it is.','They said it’s small. Ask when it wouldn’t be.'),weak('What’s your time worth?','Is this a survey?','That feels like math class.','Ask what’s coming up.')]},
   {who:'wh',open:'We told the crew to double check.',asks:[weak('Did that work?','Sort of.','That only gets a yes or a no.','Ask what else they’ve tried.'),weak('Want to see some new software?','We just learned this one.','Too soon.','Find out what they’ve already got.'),good('What else have you tried?','There’s a setting that checks the order number. Nobody’s ever turned it on.','They already have a setting for this.')]}
  ],
  bring:[
   no('buy','Bill matching','Checks each bill against what came in.','They already hold a bill when the numbers don’t match. This wouldn’t stop the typo.'),
   texted('Nobody’s missing a receipt. They typed a number on the wrong order.'),
   fits('current',FREE,'Help them turn on the setting they’ve got.','The screen stops the night crew before it’s a problem.','It can’t catch a wrong count on the right order.')
  ],
  end:{p:'Nothing was missing. Someone typed 75 instead of 57, and nothing stopped them.',wrong:'500 jars got typed onto an order for lids.',best:'stops',why:'It turned a typo into something they can fix.',real:'When someone says a number’s wrong, ask how it gets in there.',more:['twins:count','Try another company with the same complaint']}},

 {key:'event',level:'hard',min:7,name:'The report’s wrong again',next:'the report that’s wrong again',art:'pets',
  title:'The report’s wrong again.',text:'Everybody at this pet food company blames somebody else. Find out who’s right.',
  docs:{report:{icon:'chart',title:'Marketing’s report',rows:[['Ads','$7,800'],['Events','$0','$4,200'],['Total spent','$7,800','$12,000']]}},
  bars:{gap:{parts:[['On the report',7800,'$7,800','a'],['Missing',4200,'$4,200','gone']],total:['Really spent','$12,000'],say:'The report shows $7,800. Another $4,200 is missing, so they really spent $12,000.'}},
  routes:{use:['result','blame'],check:['caught','whatif','blame']},
  screens:{
   decide:{role:vpRole('You plan next month’s spending.'),art:'pets',h:'Marketing’s total looks low.',doc:'report',picks:[['use','Use it anyway','Reports are usually right.'],['check','Ask Marketing first','They had an event this month.']]},
   result:{role:vpRole('It’s a week later.'),h:'You planned with the wrong number.',p:'Marketing’s $4,200 event never showed up.',bar:'gap',go:'What happened?'},
   caught:{role:vpRole('You asked Marketing first.'),h:'Good call. An event’s missing.',p:'It cost $4,200, and it’s not on the report.',fixed:'report',go:'What if you hadn’t asked?'},
   whatif:{role:vpRole('This time, you trust the report.'),h:'You’d plan with the wrong number.',p:'You’d be $4,200 off. Let’s say that’s what happened.',bar:'gap',go:'What happened?'},
   blame:{role:vpRole('You ask everyone what happened.'),h:'Everybody blames somebody else.',says:[['mkt','Marketing Director','Accounting keeps losing my charges.'],['am','Accounting Manager','I enter everything. It’s the system.'],['it','IT Manager','Nothing’s broken. Somebody typed it wrong.']],go:'Find out who’s right'}
  },
  was:['vp','VP of Finance'],meet:'This pet food company is your customer. Four people know a piece of it. Talk to them in any order.',
  goal:'Find out why charges go missing. Get six clues, then name the real problem.',aim:'Why do charges vanish?',hello:'Start asking',
  people:[{r:'mkt',name:'Marketing Director',does:'Runs the ads and events',open:'I ran an event. It’s not on my report.'},{r:'am',name:'Accounting Manager',does:'Keeps the books',open:'I enter everything I get.'},{r:'it',name:'IT Manager',does:'Runs the systems',open:'OK. What did Accounting see?',early:'Nothing’s broken here. What are you seeing?',earlyTip:'IT needs something to look at. Start with Accounting.'},{r:'vp',name:'VP of Finance',does:'Plans the spending',open:'Is this about the Marketing report?'}],
  clues:[
   {id:'label',who:'mkt',asks:[weak('Is Accounting bad at this?','I’m not going to say that.','Don’t pick a side.','You’ll need everyone’s help. Ask about the event.'),good('How did you pay for the event?','With the company card. I picked Marketing, and I still have the receipt.','Marketing labeled the charge right.'),weak('Would it help to get the report faster?','Only if my event’s on it.','Too soon.','A faster report would still be wrong.')]},
   {id:'back',who:'am',asks:[good('What happened when you entered that charge?','The system kicked it back. I tried it twice.','The system keeps kicking it back.'),weak('Did you forget to enter it?','No. I don’t forget.','That sounds like blame.','Ask what happened when they entered it.'),weak('Can’t you just add the charge yourself, by hand?','I could. I’d have to do it again next month.','That hides the problem.','Find out why it didn’t go through.')]},
   {id:'often',who:'am',needs:['back'],asks:[weak('That must cost you thousands, right?','I don’t know where you got that number.','You made that up.','Ask how many there are.'),weak('Do you need more help?','I need it to work.','Too soon.','Find out how big this is first.'),good('How many got kicked back last month?','36. At ten minutes each, that’s six hours.','It happens 36 times a month.')]},
   {id:'code',who:'it',needs:['back'],asks:[weak('Why is your system broken?','It isn’t. It’s doing what it’s told.','Now they’re defensive.','Ask what the system said.'),good('What does the error say?','That the team’s code is turned off. We got a new one in March.','The code on it got turned off.'),weak('Should you replace the whole thing?','Over one error? No.','Way too big.','Read the error before you fix anything.')]},
   {id:'fix',who:'it',needs:['code'],asks:[good('Who can switch it to the new code?','I can, today. Accounting just has to check it. Nobody told me this was happening.','IT can fix it today. Nobody told them.'),weak('Whose job was it to catch this?','I don’t know. Nobody’s, I guess.','That sounds like blame.','Ask who can fix it now.'),weak('Can you turn the old code back on?','Then we’d have two codes for one team.','That’s a patch.','Ask who can switch it to the new one.')]},
   {id:'second',who:'vp',asks:[weak('How much would you pay to make this go away?','I don’t even know what’s wrong.','Too soon.','Find out what it’s doing to them first.'),weak('Don’t you trust your team?','I trust my team. I don’t trust the report.','Wrong target.','Ask what they do when the report’s wrong.'),good('What do you do when the report’s wrong?','I don’t use it. My team builds a second one by hand.','Finance stopped using the report.')]}
  ],
  solve:[['Marketing labels its charges wrong.','Marketing picked the right team. That was one of your clues.'],['Accounting forgets to enter things.','They entered it twice, and the system kicked it back.'],['An old code got turned off, and the charges still use it.'],['They need a new system.','The system works. It’s just using an old code.']],
  check:'Is it worth fixing? Ask three more questions.',
  deep:[
   {who:'vp',open:'It’s one old code. What’s the rush?',asks:[weak('How much is this costing you?','I have no idea.','They can’t answer that.','Ask when they’ll need the report.'),good('When do you need that report to be right?','By January 15. That’s when next year’s budget is due.','Next year’s budget is due January 15.'),weak('Don’t you want it fixed?','Sure. Someday.','That’s easy to brush off.','Ask when it’ll matter.')]},
   {who:'vp',asks:[weak('So that’s thousands of dollars a month?','I never said that.','You made that up.','Ask about their time, not your math.'),weak('Can’t your team just skip the second one?','Then I’d have nothing.','That’s not a fix.','Ask how long it takes them.'),good('How long does that second report take?','Two days a month. That’s two days nobody’s planning.','The second report takes two days a month.')]},
   {who:'am',open:'If IT changes the code, I have to check it.',asks:[good('How would we know it worked?','Send one charge through. If it lands on Marketing’s report, we’re good.','One test charge will prove it.'),weak('Can we just do them all at once?','Not before I’ve seen one work.','Slow down.','They have to trust it. Ask what would prove it.'),weak('Don’t you trust IT?','I trust what I can see.','Don’t pick sides.','Ask what they’d need to see.')]}
  ],
  bring:[
   texted('The receipt was never missing. Marketing still has it.'),
   fits('sync','Ramp’s accounting connection','Shows every charge that didn’t go through, and why.','Accounting and IT both see the error the day it happens.','It can’t guess the new code. Someone still has to pick it.'),
   no('current',FREE,'Tell IT to switch the code.','IT can fix this one today, so do tell them. But nobody would know about the next one.')
  ],
  end:{p:'Nobody messed up. An old code got turned off in March, and every charge that used it got kicked back.',wrong:'36 charges a month got kicked back, and nobody told IT.',best:'code',why:'Everybody had an opinion. The error had the answer.',real:'When people blame each other, ask to see the last one that failed.',more:['twins:report','Try another company with the same complaint']}},

 {key:'books',level:'hard',min:7,name:'The books are always late',next:'the books that are always late',art:'late',
  title:'The books are always late.',text:'Everybody at this sock company says it’s the receipts. Is it?',
  docs:{due:{icon:'calendar',title:'November’s books',rows:[['Due','Monday'],['Steps finished','9 of 10'],['Steps left','1']]},spent:{icon:'people',title:'That weekend',rows:[['People who came in','5'],['Days','Saturday and Sunday'],['Steps they finished','1']]}},
  routes:{work:['result','blame'],check:['caught','whatif','blame']},
  screens:{
   decide:{role:vpRole('You run the money at a sock company.'),art:'late',h:'It’s Friday. The books are due Monday.',doc:'due',picks:[['work','Call everyone in','Have the team work all weekend.'],['check','Ask what’s left first','It might not take everybody.']]},
   result:{role:vpRole('It’s Monday morning.'),h:'You made it. Your team’s worn out.',p:'Five people worked all weekend to finish one step.',doc:'spent',go:'What happened?'},
   caught:{role:vpRole('You asked first.'),h:'Good call. It’s just one step.',p:'You don’t need the whole team for that.',doc:'due',go:'What if you hadn’t asked?'},
   whatif:{role:vpRole('This time, you call everyone in.'),h:'Five people lose their weekend.',p:'All that for one step. Let’s say that’s what happened.',doc:'spent',go:'What happened?'},
   blame:{role:vpRole('You ask why it’s always like this.'),h:'Everybody has a theory.',says:[['vp','You','It’s the receipts. People turn them in late.'],['am','Accounting Manager','We just need more people.'],['sales','Sales Manager','Accounting’s slow. It’s always been slow.']],go:'Find out who’s right'}
  },
  was:['vp','VP of Finance'],meet:'This sock company is your customer. Four people know a piece of it. Talk to them in any order.',
  goal:'Find out why the books run late. Get six clues, then name the real problem.',aim:'Why are the books late?',hello:'Start asking',
  people:[{r:'vp',name:'VP of Finance',does:'Wants the books on time',open:'It’s the receipts. It’s always the receipts.'},{r:'sales',name:'Sales Manager',does:'Runs the sales team',open:'Let me guess. You’re here about receipts.'},{r:'am',name:'Accounting Manager',does:'Keeps the books',open:'I was there all weekend.'},{r:'ctrl',name:'Controller',does:'Gives the final OK',open:'I heard it was a rough weekend.',early:'The books got done on time. What’s the problem?',earlyTip:'You need something specific. Find out what was left that Saturday.'}],
  clues:[
   {id:'receipts',who:'sales',asks:[weak('Why’s your team always late with its receipts?','Who told you that? We’re not.','You repeated a rumor.','Ask when they turned them in.'),weak('Do you need stricter rules?','For what?','Too soon.','Find out if they’re even late.'),good('When did your team turn in its receipts?','The same day they bought something. It’s all on their phones now.','The receipts weren’t late.')]},
   {id:'done',who:'am',asks:[weak('Why are you so slow?','We’re not slow.','Ouch.','Ask what was left to do.'),good('What was left on Saturday morning?','Nothing, really. Eleven things were done. They just needed an OK.','The work was done. It needed an OK.'),weak('How many more people do you need to keep up?','Two, maybe. I haven’t thought about it.','Too soon.','Find out what was left before you add people.')]},
   {id:'hours',who:'am',needs:['done'],asks:[good('How much of that weekend was real work?','Three hours, maybe. The rest was refreshing my email.','Three hours of work took all weekend.'),weak('So you wasted two days?','That’s one way to put it.','That stings.','Ask how much was work and how much was waiting.'),weak('Can you do it faster next time?','Do what faster? It was done.','They weren’t slow.','Ask how much of it was waiting.')]},
   {id:'plane',who:'ctrl',needs:['done'],asks:[weak('Did you forget?','No. I did it as soon as I saw it.','That sounds like blame.','Ask where they were when it came in.'),weak('Can you do your part any faster next time?','It takes me ten minutes.','Speed isn’t the problem.','Ask where they were when it came in.'),good('Where were you when they needed the OK?','On a long flight home. I’m the only one who can give it.','Only the Controller can give the OK.')]},
   {id:'cover',who:'ctrl',needs:['plane'],asks:[weak('Could you travel less?','I get to go home sometimes.','That’s not the problem.','People get to be away. Ask who covers.'),good('Who does it when you’re away?','Nobody. We never set that up. And I’m away again in January.','Nobody covers for the Controller.'),weak('Can’t the computer just OK it?','No. A person has to look at it.','That’s a good rule.','Keep the check. Ask who else could do it.')]},
   {id:'lose',who:'vp',asks:[weak('Is it really the receipts?','That’s what everybody says.','That’s a rumor.','The VP wasn’t there. Ask what it did to the team.'),good('What did that weekend do to your team?','One of them asked if every month’s going to be like this. I can’t lose her.','The VP’s afraid of losing someone.'),weak('Would better software help?','Would it have saved that weekend?','Too soon.','You can’t answer that yet. Ask what it did to the team.')]}
  ],
  solve:[['People turn in their receipts late.','Sales turned them in the same day. That was one of your clues.'],['Nobody can give the OK when the Controller’s away.'],['Accounting needs more people.','The work was done. More people would’ve just waited too.'],['They need better software.','Software can’t give the OK for someone on a plane.']],
  check:'Is it worth fixing? Ask three more questions.',
  deep:[
   {who:'vp',open:'We made it. That’s what counts.',asks:[good('When’s the next one due?','January 4. It’s the big one, for the whole year. And the Controller’s away that week.','The biggest one’s due January 4.'),weak('Shouldn’t you have planned better?','Is that a question?','That’s blame.','Ask about the next one.'),weak('So everything’s fine now?','We made it, didn’t we?','That only gets a yes or a no.','Ask when it could happen again.')]},
   {who:'ctrl',open:'I could do it from the airport next time.',asks:[weak('Could you just fly another day?','My family’s there.','That’s not the problem.','People get to be away. Ask who could cover.'),good('Who would you trust to do it for you?','The Accounting Manager. For anything under $10,000.','The Controller already trusts someone.'),weak('Isn’t that risky?','Which part?','You’re guessing.','Ask who they’d trust.')]},
   {who:'vp',open:'So what did you find out?',asks:[weak('Can we sign something today?','Sign what?','Way too soon.','Make sure you heard them right first.'),weak('Didn’t I tell you it wasn’t the receipts?','No. You didn’t.','This isn’t about being right.','Say what you heard, and let them fix it.'),good('The work was done, and it waited on one person. What did I miss?','Nothing. I really thought it was the receipts.','The VP sees it now, too.')]}
  ],
  bring:[
   fits('current',FREE,'Help them name a backup before January 4.','Nobody on the team loses another weekend.','It can’t help if the work isn’t done. A backup can only say yes.'),
   texted('Sales turned theirs in the same day. That was one of your clues.'),
   no('coding','Automatic labels','Labels each charge for Accounting.','The work was already done. It was waiting on one person.')
  ],
  end:{p:'It was never the receipts. Everyone was waiting for one person on a plane.',wrong:'Only the Controller can OK the books, and nobody covers.',best:'cover',why:'One short question, and the whole problem was right there.',real:'When something’s always late, ask what it was waiting for.',more:['ask:close','Read a full call about this']}}
 ]
})();
