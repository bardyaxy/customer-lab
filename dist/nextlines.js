// Lines you didn’t expect. The clue, what’s going on, and a short thing to say.
// [who, line, clue, what’s going on, say this, skill, and for the other person]
const nextLines=(()=>{
const drill=[
 ["am","Most of it goes through. A few just sit.","just sit","Something she doesn’t control is missing. A count, an approval or an answer.","What are they waiting for?","clue"],
 ["vp","Day five numbers are fine for me.","fine for me","The late close may not hurt him at all. It might only be extra work for Accounting, and that lowers the priority.","What are you comfortable deciding on day five?","clue","What does it take to get it to day five?"],
 ["am","We just use a spreadsheet for that.","just","Somebody built it because the system couldn’t do something. It works until that person is out.","What does the spreadsheet do that NetSuite doesn’t?","clue"],
 ["am","I’ve emailed him four times.","four times","A missing receipt isn’t a missing charge. The cost may already be in the books.","What can’t you finish until he answers?","clue"],
 ["am","It’s coded wrong about half the time.","coded wrong","Wrong coding moves a cost to the wrong team. The total doesn’t change.","Who notices when it’s wrong?","bridge"],
 ["vp","I don’t trust the number until the tenth.","until the tenth","Something lands between now and then. Find out which line moves.","Which line moves the most before then?","clue"],
 ["am","We accrue it and move on.","accrue it","She books an estimate so the cost lands in the right month. The estimate has to come out when the real bill arrives, or it counts twice.","What happens when the real bill shows up?","clue"],
 ["vp","Can Ramp do that?","","He wants a straight answer. Give him one line, then go back to him.","I think so, and I’ll confirm it. How often does that come up?","hold"],
 ["am","That’s how we’ve always done it.","always","There was a good reason once. Find it before you touch it.","What was it protecting you from?","clue"],
 ["vp","Honestly, we’re happy with BILL.","happy","They may have a good reason to keep it. Learn what it does well first.","What does it do well for you?","hold"],
 ["am","The sync worked. The number was still wrong.","still wrong","A sync moves the record. It doesn’t check that the department is right.","What was wrong about it?","clue"],
 ["vp","We almost missed payroll once.","once","A scare like that changes how people act for months. He may be holding cash because of it.","What happened that time?","calm"],
 ["am","I stay late the first week.","the first week","That’s close. Some of it is work, and some is waiting for other people.","How much of that is waiting?","size"],
 ["vp","I’d have to guess.","guess","Nobody’s measured it. That’s useful. Don’t fill in the number for him.","What would we look at to find out?","size"],
 ["am","The warehouse is usually behind.","behind","She can’t approve a bill for goods until someone says they arrived.","What can’t you pay until they catch up?","clue"],
 ["vp","My CEO keeps asking for margin by channel.","keeps asking","Shared costs like freight have to be split before that number means anything.","What’s the CEO going to do with it?","bridge","What do you have to do to get him that number?"],
 ["am","There’s a $20,000 item on there twice.","twice","Twice in the books is a typing mistake. Twice at the bank means the money left twice.","Twice in NetSuite, or twice at the bank?","clue"],
 ["vp","That’s more of an accounting thing.","accounting thing","He’s stepping back. Carry something over so he has a reason to come back in.","Fair. Where does it land on your side?","bridge"],
 ["am","Nobody reads the policy.","reads","A rule that depends on memory won’t hold. Find the moment the person decides.","What do they see when they’re buying?","clue"],
 ["vp","Just show me what you’ve got.","Just","He’s short on time. A demo now would be a guess.","Happy to. What would you want it to fix first?","hold"],
 ["am","We caught it before it went out.","caught it","A near miss. Either a check worked or someone got lucky.","What tipped you off?","clue"],
 ["vp","It’s not a big deal.","not a big deal","It may be true. Let that lower the priority instead of arguing.","Good to know. What is a big deal right now?","calm"],
 ["am","I can’t close until everything’s in.","everything","Some items don’t need to stop the books. Small ones can be estimated.","Which ones really stop you?","clue"],
 ["vp","Our card spending’s down this month.","down","It could be the season, a closed store, or spending that moved to another card.","What changed?","clue"],
 ["am","The approver left in August.","left","The bill is tied to a person, not a job.","What else still goes to that person?","size"],
 ["vp","Let’s look at it next quarter.","next quarter","It’s a polite no, or it’s a real date. Find out which.","What happens next quarter?","calm"],
 ["am","I’m the only one who knows how.","only one","That’s a risk even when nothing’s broken.","What happens when you’re out?","bridge","If she were out that week, what would you be missing?"],
 ["vp","I need it to be accurate.","accurate","Accurate and early pull against each other. Ask which one the decision needs.","Accurate for what?","clue"],
 ["vp","We got burned by our last vendor.","burned","He’s telling you what trust costs here.","What did they get wrong?","calm"],
 ["am","Support told me it’s resolved.","told me","The ticket’s closed. The problem might not be.","How’s it been since they closed it?","calm"],
 ["vp","So we save ten hours. So what?","So what","He’s right to ask. Hours only turn into money if they spend less on people. They can still buy time for something that matters.","What would Accounting do first with ten hours?","hold"],
 ["am","The report changed after he’d already seen it.","already seen it","He may have acted on the first version.","What changed?","bridge","What did you do with the first one?"],
 ["vp","I already told you, it’s fine.","already told you","You’ve pushed enough. Give him the floor back.","You did. Where should we spend the time?","calm"],
 ["am","Every department does it differently.","differently","Nobody owns it, so the mess reaches her at month end.","Which one gives you the most trouble?","clue"]];
const drillKinds={clue:["Hear the clue","Pick up the exact words they gave you."],bridge:["Bring the other person in","Carry one fact across the table."],size:["Find the size","Separate work from waiting, and once from always."],hold:["Don’t pitch yet","Answer in one line, then go back to them."],calm:["Stay steady","When they push back, get simpler."]};

return {lines:drill,kinds:drillKinds}
})();
