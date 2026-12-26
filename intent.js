// On device question classification. Weighted nearest neighbors over labeled practice language.
// Unfamiliar language can be corrected by the learner without changing the case.
const questionModel=(()=>{
const examples={
 agenda:'What would make this a useful conversation for both of you|How should we spend the next half hour|What do you hope to get out of today|Can we agree on an agenda|what do you want to accomplish today|Thanks for making the time my name is|I am your new account manager|Do we still have thirty minutes|what matters most to each of you today|can we align on what would make this valuable|My plan for today is to|What is top of mind right now|What are your priorities|Is there anything else you want to cover|what should we focus on today',
 change:'What has changed since you started using ramp|tell me about the growth since onboarding|how are you scaling|what changed in the business|why now|when did this start|what is different from last quarter|what has led to this increase|what are your growth plans|why has this become a priority now|have you added team members|where are you growing|when did this first become a problem|What has been going on since we last spoke|Is this new or has it always been like this|how has hiring kept up with growth',
 workflow:'Walk me through your process end to end|how do you do that today|what is happening today|where in the process does it break down|what are you doing manually|where are you stuck right now|which part is manual|which step takes the most effort|what part is the hardest|how are you currently handling that|help me understand how that works|from start to finish|how do you reconcile today|what is the bottleneck|describe a normal month end|what are the steps|what does the current workflow look like|where are the gaps|how do you get from purchase to approval|what are the biggest pain points|what are the challenges|where is the friction',
 example:'give me an example|Tell me about one instance|can you show me a specific example of a transaction|what happened during the last close|take me back to the last time this happened|Could you walk me through the most recent one|can we look at an actual charge|what did that look like last month|how did that play out on Friday|can we pick one bill and follow it|when did it last happen|tell me a story|think of a time this went wrong|take your last expense and talk me through it|what is a real example|Last time that happened what did you do|what happened on the last order',
 cause:'what is driving that|what was missing|what exactly went wrong|why is that happening|what causes these delays|where does the error come from|what is the root cause|what is getting in the way|why do you think that is|how come|what are you waiting for|what makes it so difficult|why is this manual|what kept it from going through|was it before or after sync|why does that take so long|what do you attribute that to|what was still sitting in your queue|what did you have to fix|what held things up|why was that necessary|what did the error say|What was the reason|can you pinpoint the issue|why is that',
 scale:'how often does this happen|how much time per transaction|how long are you waiting for that|how many people does that take|do you have a rough estimate|can we put a number on it|how frequent is that|what does that cost you|how many hours per month|what is the volume of invoices|how many hours per week do you spend fixing that|ballpark what is the cost|what percent needs manual intervention|how much did you go over by|how many days to close|in terms of dollars what is that worth|how big is that backlog|how much work is that|can you quantify it|what’s that number|is this a one off or recurring|what is your baseline',
 impact:'what does that mean for the business|what gets held up for the team|what does it affect downstream|how does it impact you personally|what decisions get put off|how does that show up for finance|what happens if nothing changes|what is at risk here|how does this affect your forecast|what would happen if you left things as they are|what slips|how does that affect the launch|why does this matter to you|so what|when you spend that time what are you not doing|what else gets pushed back|what are the consequences|what happens as a result|what has to wait|is there a business impact|how does finance feel that|who else is impacted|what is the ripple effect|what does that prevent you from doing|what business outcome gets delayed|where else does this show up|what does that do to your plans|how does that play out for you|does that change a decision',
 owner:'who owns that process|who do we need to involve|who is responsible for that|who would need to be in the room|who else touches the process|who approves those expenses|who signs off on a new vendor|who makes the final call|who is in charge of the process|who should be at the next meeting|whose job is it|who is the decision maker|is there anyone else we should include|who on your team handles that',
 attempted:'what have you tried already|have you attempted to solve this|what steps have you taken to address this|how did you try to fix it|what workarounds have you put in place|why did that solution fail|what else have you done|what have you tried that didn’t work|how have you tried to solve that so far|what helped|have you tested anything to improve it|what changes have you made to fix it',
 goal:'what does success look like|in an ideal world how would that work|what would good look like|what would you want to be different|how would you measure success|what is your ideal state|what do you want to accomplish this year|what would you do with that time back|what would a win look like|what is the goal|how will you know if this worked|where do you want to be in six months|what is your target|what would you change about it|what would make this worth solving|what would that free you up to do',
 push:'you should buy our product|we can solve that for you|I would recommend Ramp Bill Pay|let me show you a demo|can we upgrade you to plus|we can help automate that|you need our accounting agent|I think a new card would help|you should use procurement|I can fix that with Ramp|we offer a solution|we should add another product|let me show our platform|we could turn on our new feature|would you want me to demo this',
 meeting:'can we schedule time next week|lets set up a follow up call|are you free on Thursday|lets put time on the calendar|what is a good time to reconvene|can we meet with your controller next Wednesday to review one invoice|what is the best next step|I will send the invite|would a working session on Tuesday work|could we test this together on Friday|shall we book a meeting|would it make sense to get together again|could we meet again to verify a sample',
 clarify:'can you tell me more about that|can you elaborate|can you unpack that|say more|expand on that|what does that mean|can you help me understand|and then what|go on|could you clarify|can you dig into that a little more|then what happened|what about you|your thoughts|can you explain|tell me more|how about you',
 tools:'what systems are you using today|what is your ERP|where do your records live|which products do you use|how has Ramp been going|what has been working well with ramp|which software do you have|what do you currently use for accounting|how are you using ramp|what have you liked about the platform|what do you use today|what is your current tech stack|how was implementation|how is adoption going|how are the cards working|what tools do you have',
 confirm:'what I am hearing is|let me make sure i understand|let me repeat that back|does that sound right|if I heard you correctly|would it be fair to say|did i get that right|is that accurate|is that a fair summary'
};
const tokens=q=>{
 const words=(q.toLowerCase().replace(/[’']/g,'').replace(/\bfollow.up\b/g,'followup').match(/[a-z0-9]+/g)||[]).filter(x=>!['the','to','an','a','me','you','our','your','can','could','would','for','this','i','really','just','im','curious','please'].includes(x)).map(x=>x.length>5?x.replace(/(ing|ed|s)$/,''):x);
 return [...new Set(words.concat(words.slice(1).map((w,i)=>words[i]+'_'+w)))];
};
const docs=[],df={};
for(const [label,group] of Object.entries(examples))for(let line of group.split('|')){
 let t=tokens(line);if(t.length){docs.push({t,label});for(let w of t)df[w]=(df[w]||0)+1}
}
const weight=w=>Math.log((docs.length+1)/((df[w]||0)+1))*(w.includes('_')?1.2:1);
function vector(ts){let m=new Map(),len=0;for(const w of ts){if(!df[w])continue;const x=weight(w);m.set(w,x);len+=x*x}for(const [w,v]of m)m.set(w,v/Math.sqrt(len));return m}
for(let d of docs)d.v=vector(d.t);
function predict(q){
 const v=vector(tokens(q)),s=docs.map(d=>{let val=0;for(let [w,x]of d.v)val+=x*(v.get(w)||0);return [d.label,val]}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const votes={};for(let [k,z]of s)votes[k]=(votes[k]||0)+z**3;
 const top=Object.keys(votes).sort((a,b)=>votes[b]-votes[a])[0];
 return s[0][1]>=.27?top:'unknown'
}
const normalize=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%]+/g,' ').trim();
const scripts=new Map();
if(typeof cases!=='undefined')for(const c of cases){
 for(const [k,i] of [['ask','example'],['bridge',c.other==='vp'?'impact':'workflow'],['close','meeting']])
   scripts.set(normalize(c[k]),{id:c.id,intent:i,k});
}
// Keep the coaching examples and simulator in sync, including spoken variants.
const natural=new Map();
const teach=(q,intent,id='',k='lesson')=>{
 const rule=scripts.get(normalize(q))||{id,intent,k};
 scripts.set(normalize(q),rule);
 const list=tokens(q).filter(t=>!t.includes('_'));
 if(list.length>=5)natural.set(list.join(' '),{list,rule})
};
const script=q=>{
 const direct=scripts.get(normalize(q));if(direct)return direct;
 const parts=tokens(q).filter(x=>!x.includes('_'));if(parts.length<5)return;
 const signature=parts.join(' ');
 const close=natural.get(signature);if(close)return close.rule;
 let best=.82,chosen;
 for(const {list,rule} of natural.values()){
   if(Math.abs(list.length-parts.length)>3)continue;
   const similarity=list.filter(x=>parts.includes(x)).length/Math.max(list.length,parts.length);
   if(similarity>best){best=similarity;chosen=rule}
 }
 return chosen
};
const classify=input=>{
 const known=script(input);
 if(known)return known.intent;
 let q=input.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%]+/g,' ').trim();
 if(/^((hello|hey|good morning|good afternoon|hi|thanks for (joining|making|taking))\b|.*\b(agenda|our time today|time together|useful (meeting|conversation)|get out of (today|this)|make .*valuable|worth your time|top of mind|spend our time|make .*useful|new account manager|priorities for today|time well spent|do you want to cover|first time meeting|like to cover|today useful|worthwhile|today valuable)\b)/.test(q))return 'agenda';
 if(/\b(new since|keeping pace|same people|came on board|since (we|you) (joined|signed|last spoke)|how has .*grown)\b/.test(q))return 'change';
 if(/\b(pick one|one of those|that one|follow .*through|what happened (last|with)|yesterday)\b/.test(q)&&!/(meet |test |review .*with |schedule |how (often|many|much|long|frequently)|per (week|month)|how common)/.test(q))return 'example';
 if(/\b(roll out|implement .*for you|why dont we (use|buy|start|add)|we should (buy|enable|turn|add|use))\b/.test(q))return 'push';
 if(/\b(configured|running .*through|what systems|tools .*in place|setup|setup straight|netsuite|in place today|have .*enabled|parts of ramp|modules|turned on)\b/.test(q)&&!/(cause|error|why|issue|fail|went wrong|what happened|what did|last time|already tried)/.test(q))return 'tools';
 if(/\b(schedule|next week|next steps?|working session|follow up (meeting|call)|meet (again|with|on|next)|reconvene|calendar|send .*invite|monday|tuesday|wednesday|thursday|friday|book .*time)\b/.test(q)&&!/\b(last|previous|what happened|who|which|walk me)\b/.test(q))return 'meeting';
 if(/\b(recommend|upgrade|demo|sell you|our solution|we (can|could) (help|solve|fix|set|offer|address|enable|automate)|you (should|need to) (use|buy|adopt|try|get|implement|switch)|let me show|have you (thought about|considered) (buying|using|switching)|id suggest|i suggest|our (platform|product|tool) (can|will|could))\b/.test(q))return 'push';
 if(/\b(hearing (you|is)|did i (hear|get)|if i heard|fair (summary|to say)|understand correctly|recap|let me summarize|does that sound (right|accurate)|did i miss anything)\b/.test(q))return 'confirm';
 if(/\b(how (many|often|much|frequently|long)|percent(age)?|quantify|run you|add up|dollar (amount|figure)|in (hours|dollars)|roughly|ballpark|how big|how common|how prevalent|estimate|volume|what fraction|what proportion|put a number|how significant|one off|cost (the|your|you)|costing|hours? (do|does|are|per|each))\b/.test(q)&&!/(how long (have|has)|why .*how long|how much longer can)/.test(q))return 'scale';
 if(/\b(tried|already been done|been doing to|attempted|work ?around|tr[y]ing to (solve|fix)|already done|done so far|taken to (fix|address)|worked so far)\b/.test(q))return 'attempted';
 if(/\b(what changed|what has changed|whats changed|changed since|growth|since (you|we|onboarding)|when did .*start|why now|when did .*begin|changed (the most|recently)|business (changed|grown))\b/.test(q)&&!/(affect|impact|if|because|workload|decision)/.test(q))return 'change';
 if(/\b(ideal|success|successful|end goal|measure (it|that)|look .*better|what would a win|time back|free .*up|magic wand|if .*get this right|dream|wish list|target|look like .*fixed)\b/.test(q))return 'goal';
 if(/\b(affect|impact|impacts|affected|impacted|ripple|consequence|downstream|at risk|what (decisions?|slips|suffers|gets held|gets put|has to wait|falls|waits)|what else (gets|is)|what .*(delayed|slips|held up|pushed|decisions|inhibit|prevent)|if nothing|nothing (changed|changes)|if .*continues|where else|mean for|cost of (inaction|doing nothing)|what happens if|how .*show up|what does .* do to|what are you not doing|why .*matter)\b/.test(q))return 'impact';
 if(/\b(who|whose|responsible|sit with|accountable|which (team|person|department)|anyone else|stakeholders?)\b/.test(q)&&!/(last time|last invoice|last month|real example)/.test(q))return 'owner';
 if(/\b(example|last (case|time|one|transaction|invoice|incident|month|charge|close|payment|bill)|most recent|specific (instance|case|time|charge|transaction)|one (specific|real|recent|charge|transaction|example|bill|invoice|purchase)|last months|last weeks|last orders?)\b/.test(q))return 'example';
 if(/\b(erp|stack|system (do|are)|software|which tools|what tools|what platform|what .*(working well|going well)|ramp going|how has ramp|how is ramp|using (right now|today|currently|ramp)|use for accounting)\b/.test(q))return 'tools';
 if(/\b(why|root cause|caus(e|es|ing|ed)|what led to that|what happened there|how did (that|this) happen|how could (this|that) happen|what got in the way|what went sideways|how did (we|you) get here|driving|makes .*hard(er)?|fall(s)? apart|what goes wrong|missing|went wrong|behind (that|it)|the reason|what broke|how come|what led|waiting (for|on)|kept|block(ed|ing)|what stopped|holding .*up|where .*break|before or after|what field|which field|error message)\b/.test(q))return 'cause';
 if(/\b(walk (us|me)|where .*go from|behind the scenes|day to day|process|workflow|manual|bottleneck|pain|challenge|struggl|friction|steps|stuck|hardest|day to day|doing today|currently (do|handl)|happening today|takes .*most|clean ?up|what does .*look like)\b/.test(q))return 'workflow';
 if(/^(thank you|thanks|ok|okay|understood|got it|that makes sense|sounds good|right|interesting|yes|no|great|cool)$/.test(q))return 'ack';
 if(/mean by|explain that|more about|elaborate|how so|can you explain|could you expand/.test(q))return 'clarify';
 return predict(q)
};
return {classify,script,teach,predict,examples,count:docs.length};
})();
