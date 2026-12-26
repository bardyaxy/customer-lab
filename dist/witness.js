// Ask one person one question. A reply can only use what that person could know, and it says what the answer settles.
// Stories supply a book of facts, claims and replies. Rules read the question here in the browser. Nothing is sent anywhere.
const witness=(()=>{
 const numbers={'three hundred':300,'six hundred':600,'nine hundred':900,'twenty six hundred':2600,'thirty two hundred':3200,'thirty five hundred':3500,'forty one hundred':4100,'five thousand':5000,'eight thousand':8000,'three thousand':3000,'one thousand':1000,'a thousand':1000,'sixteen hundred':1600,'eight hundred':800,'two hundred':200};
 function plain(t){
  let v=String(t??'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[’‘'`]/g,'').replace(/[“”"]/g,' ').replace(/[-–—]/g,' ').replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/\b(\d+(?:\.\d+)?)\s?k\b/g,(m,n)=>String(Math.round(n*1000)));
  for(const [w,n] of Object.entries(numbers))v=v.replaceAll(w,String(n));
  return v.replace(/[^a-z0-9?.!% ]+/g,' ').replace(/\s+/g,' ').trim()
 }
 const same=t=>plain(t).replace(/[^a-z0-9]/g,'');
 // A real question starts by asking. “So you lost it, right?” makes a claim, even with a question mark.
 function read(q){
  const v=plain(q),lead=v.replace(/^(?:(?:ok|okay|thanks|thank you|great|and|but|sorry|hi|hello|hey|just curious|quick question|one more thing|got it|i see|interesting)\b[ .!?]*)+/g,'');
  const tail=/\b(?:right|correct|yeah|yes|isnt it|wasnt it|didnt you|didnt it|is that right|no)\s*[?.!]*$/.test(v)&&!/\b(?:is|was|were|are) (?:it|that|this|the \w+(?: \w+)?|they|those) (?:right|correct)\s*[?.!]*$/.test(v);
  const opens=/^(?:did|didnt|do|dont|does|was|wasnt|were|is|isnt|are|has|have|had|can|could|couldnt|would|wouldnt|will|should|what|whats|which|who|whos|whose|when|where|wheres|why|how|any|tell me|walk me|talk me|help me|show me|explain|describe|if|knowing|in your)\b/.test(lead);
  const presumes=/\b(?:the|that|this|your) (?:failed|rejected|broken|missed|lost)\b|\b(?:the|that|this) (?:sync|netsuite|integration) (?:failure|error|problem|rejection)\b|\b(?:the|that|this|your) \d+ (?:loss|saving|savings|mistake)\b/.test(v);
  return {v,q,neutral:opens&&!tail&&!presumes&&!/^(?:so|then)\b/.test(lead),opens,sums:(v.match(/\d+/g)||[]).map(Number)}
 }
 // Shapes that every conversation shares, whatever the topic.
 const any=(...r)=>v=>r.some(x=>x.test(v)),all=(...r)=>v=>r.every(x=>x.test(v));
 const shapes={
  // “When did…” asks for a date. “When you saw…” sets a scene.
  when:any(/\b(?:whend|when (?:did|was|were|is|does|do|will|has|have|had|exactly)|(?:know|remember|recall|prove|show me|tell me) when|(?:what|which) (?:day|date|time)|how (?:long|soon|quickly|fast)|since when|at what point)\b/),
  story:any(/\b(?:tell|walk|talk|take) (?:me|us) (?:through )?(?:(?:a )?(?:little |bit )*more\b(?!.*\b(?:number|balance|report|decision)\b)|(?:about |through )?(?:it|that|this|what happened|the (?:story|situation|timeline|month|process))\s*[?.!]*$|what happened)/,/^(?:so |and |ok |okay |well )?(?:what|whats) (?:happened|going on|(?:was |is )?the (?:story|situation|issue|problem))(?: (?:here|there|next|then|exactly|that day|with (?:that|this|it|the \w+)))?\s*[?.!]*$/,/\b(?:start (?:from|at) the beginning|explain what happened|describe what happened|understand (?:the |your )?(?:timeline|story|situation|sequence|what happened)|give me (?:the )?(?:background|context)|how did (?:we|you) get here|whats (?:the )?(?:issue|problem))\b/),
  often:any(/\b(?:how (?:often|common|frequent\w*|many times|regular\w*)|every (?:month|time|week|order)|pattern|usually|normally|normal|typical\w*|happen(?:s|ed|ing)? (?:a lot|often|before|again|much|every)|first time|one time|one off|isolated|recurring|keeps? happening|happened before)\b/),
  goal:any(/\bwhat (?:would|will) (?:you (?:want|like|need|change|prefer|do differently next|love)|help|make|a? ?(?:good|great|better|perfect)|success)\b/,/\bwhat (?:do|does) (?:success|good|better) look like\b/,/\b(?:next time|going forward|in (?:the )?future|success|ideal\w*|takeaways?|lessons?|matters? most|most important|priorit\w*|what do you (?:want|need|wish)|if you could (?:change|fix)|magic wand|good outcome|better outcome|hoping|wish)\b/),
  worry:any(/\b(?:worr(?:y|ies|ied|ying)|concern\w*|keeps? you up|afraid|biggest (?:problem|issue|risk|challenge|headache|pain)|nervous|bothers?|frustrat\w*)\b/),
  impact:any(/\b(?:impact\w*|consequences?|effects? (?:on|of|did)|what (?:did|does) (?:it|this|that|all this) (?:mean|do|change|matter)|what did (?:that|this|it) mean|big deal|how (?:bad|serious)|why (?:does|did|do) (?:it|this|that|you|anyone) (?:matter|care)|so what|who (?:else )?(?:was|got|is|gets) (?:affected|hurt)|(?:affect|hurt)\w* (?:the )?(?:business|company|team|launch|you|sales|marketing|finance|anyone|customers?|month|april|other|bottom))\b/),
  effort:all(/\b(?:how (?:long|much (?:time|work|effort)|many (?:hours|minutes|steps))|time consuming|hours|minutes|manual\w*|tedious)\b/,/\b(?:take|takes|took|taking|spend|spent|fix\w*|correct\w*|work|working|do|did|does|manual\w*|find|match\w*|chas\w*|is it|was it|tedious|time)\b/),
  // Asking what exists today is discovery. Offering something is a pitch.
  setup:v=>/^(?:and |so |ok )?how do you (?:usually |normally )?(?:record|track|log|enter|count|handle|check|manage|review|match|process|catch|code|sort)\b/.test(v)||/^(?:and |so |ok )?(?:what|which|how|do|does|did|is|are|was|were|has|have|who|where)\b/.test(v)&&/\b(?:set ?up|settings?|alert(?:s|ed)?|warning\w*|notifications?|rules?|checks?|controls?|polic(?:y|ies)|process|workflow|software|tools?|systems?|spreadsheet|configur\w*|currently|today)\b/.test(v)&&!/\b(?:would|could|should|if|how about|what about|thought about|consider\w*|interested|want|looked at|tried)\b/.test(v)
 };
 const pick=(cell,kind)=>typeof cell==='function'?cell(kind):cell&&typeof cell==='object'&&!Array.isArray(cell)?(cell[kind]??cell.any??''):cell??'';
 function resolve(book,who,q,kind,known){
  const r=read(q),key=same(q);if(!key)return ['vague',r];
  const line=(book.asks[who]||[]).find(([,t])=>same(pick(t,kind))===key);
  if(line)return [line[0],r];
  const x=smallTalk.read(q,{who,firm:book.firm??'tea',last:book.last});if(x)return ['chat',r,x];
  for(const c of book.claims)if(c.hit(r,kind,who))return [c.id,r];
  for(const id of ['test','pitch'])if(book[id]?.hit(r,kind,who)&&!(id==='pitch'&&r.neutral&&shapes.setup(r.v)))return [id,r];
  for(const [id,f] of Object.entries(book.facts))if(f.hit(r.v,r,who,kind))return [id,r];
  // A bare “why?” or “like what?” is about what they just said.
  const bare=r.v.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:(?:and|so|but|ok|okay|hm+|oh|interesting) )+/,''),why=book.why?.[who];
  if(why&&/^(?:why|how come|why not|how so|why (?:is|was|did|would|do|does) (?:that|it|this|you|they)(?: (?:happen|do (?:that|it|this)|say (?:that|it)))?)$/.test(bare))return [pick(why,kind),r];
  if(book.facts.story&&/^(?:like what|such as|go on|what (?:do|did) you mean(?: by (?:that|it))?|explain(?: that)?|meaning|for example|say more|then what|what happened next|what did you do(?: (?:then|next|about (?:it|that)))?)$/.test(bare))return ['story',r];
  return [small.test(r.v)?'small':'vague',r]
 }
 const small=/^(?:thanks?|thank you|thx|ok|okay|great|got it|cool|nice|perfect|awesome|i see|understood|makes sense|good to know|that (?:helps|makes sense)|hi|hello|hey|good (?:morning|afternoon))\b[^?]{0,40}$/;
 function ask(book,who,q,kind='',known=[],forced=''){
  const [id,r,small]=forced?[forced,read(q)]:resolve(book,who,q,kind,known);
  if(small)return {q:String(q),who,id,type:'vague',a:small.a,know:'',open:'',note:small.note,next:pick(book.vague.next,kind)||null,title:'Now ask about the work.'};
  const claim=book.claims.find(c=>c.id===id),rule=claim||book[id]||book.facts[id]||(id==='small'?{say:{any:'Sure. What else do you want to know?'},title:'Ask one more thing.',next:book.vague.next}:book.vague);
  let type=claim?pick(claim.type,kind)||(r.neutral?'checked':'premise'):id==='small'?'vague':['test','pitch','vague'].includes(id)&&!book.facts[id]?id:'fact';
  let a=pick(rule.say[who]??rule.say.any,kind);
  const decided=known.some(k=>book.decides.includes(k));
  if(decided&&rule.later){const l=pick(rule.later[who]??rule.later.any,kind);if(l){a=l;type='later'}}
  if(a[0]==='>'){a=a.slice(1);type='pass'}
  const at=x=>{const v=pick(x,kind);return v&&typeof v==='object'?v[who]??v.any??'':v};
  const out={q:String(q),who,id,type,a,know:['fact','checked','later'].includes(type)?at(rule.know):'',open:at(rule.open),note:at(rule.note),next:pick(rule.next,kind)||null};
  out.title=at(rule.title)||({fact:'',checked:'Good check.',premise:'Check the premise.',pitch:'You jumped to a fix.',later:'Worth a small test.',test:'That’s a test you can run.',pass:'Ask someone closer to it.',vague:'Try naming one thing.'})[type];
  if(type==='pass'&&!out.note)out.note=pick(book.pass[who],kind);
  if(type==='vague'&&!out.note)out.note='Name one record, one date or one decision. The lab follows simple rules, so try plainer words if it misread you.';
  return out
 }
 const label=(book,who,id,kind)=>pick((book.asks[who]||[]).find(([k])=>k===id)?.[1],kind);
 // Offer lines this person hasn't already answered.
 const offers=(book,who,kind,used=[],n=3)=>{const all=(book.asks[who]||[]).filter(([id,t])=>pick(t,kind)&&!(book.skip?.[kind]||[]).includes(who+'.'+id));const left=all.filter(([id])=>!used.includes(who+'.'+id));return (left.length>=n?left:all).slice(0,n).map(([id,t])=>[id,pick(t,kind)])};
 return {ask,offers,label,plain,same,read,pick,shapes}
})();
