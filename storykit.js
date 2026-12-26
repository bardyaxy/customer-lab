// Shared pieces for the short stories. Each story passes its own data attribute, so one click reaches one story.
const storyKit=(attr,names={})=>{
 const M=aprilModel;
 const nav=(k,txt,cls='cdGo',more='')=>'<button type="button" data-'+attr+'="'+k+'" class="'+cls+'"'+(more?' '+more:'')+'>'+txt+'</button>';
 const kit=(k,txt,cls='cdLink')=>'<button class="'+cls+'" type="button" data-kit="'+k+'">'+txt+'</button>';
 const call=r=>names[r]||roleName(r);
 const person=(r,words,size=50)=>'<div class="cdPerson">'+avatar(r,size)+'<div><b>'+call(r)+'</b><p>'+words+'</p></div></div>';
 const line=(a,b,cls='',mark='')=>'<div class="cdRow '+cls+'"><span>'+a+(mark?'<em class="cdSeen">'+mark+'</em>':'')+'</span><strong>'+b+'</strong></div>';
 const say=t=>'“'+safe(t)+'”';
 // Two boxes carry the same idea everywhere. What an answer settles, and what it leaves open.
 const tell=(know,open)=>'<div class="cdTell">'+(know?'<div class="cdKnow"><b>'+icon('check',16)+'Now you know</b><p>'+safe(know)+'</p></div>':'')+(open?'<div class="cdOpen"><b>'+icon('chat',16)+'Still open</b><p>'+safe(open)+'</p></div>':'')+'</div>';
 const advice=(title,note)=>'<div class="cdAdvice">'+(title?'<b>'+safe(title)+'</b>':'')+'<p>'+safe(note)+'</p></div>';
 const coach=r=>(r.title&&r.note?advice(r.title,r.note):'')+tell(r.know,r.open);
 const people=(list,on='')=>'<div class="cdWho">'+list.map(([r,what,act])=>nav(act||'who:'+r,avatar(r,44)+'<span><b>'+call(r)+'</b><small>'+what+'</small></span>','cdFace',on?'aria-pressed="'+(on===r)+'"':'')).join('')+'</div>';
 const lines=(list,act)=>'<div class="cdQuestions">'+list.map(([id,t])=>nav(act+id,safe(t),'cdQuestion')).join('')+'</div>';
 const form=(id,r,back,draft='')=>'<form id="'+id+'Form" data-story="'+attr+'"><label for="'+id+'Typed">Your question for '+(names[r]?'the '+names[r]:'the '+roleName(r))+'</label><textarea rows="3" id="'+id+'Typed" required maxlength="340" placeholder="Ask in your own words…">'+safe(draft)+'</textarea><div class="cdButtons"><button class="cdGo">Ask</button>'+nav(back,'Show examples','cdAlt')+'</div><small>The lab reads your question with simple rules and can misread it. It stays in this browser.</small></form>';
 function frame({stage,left,body,banner='',foot,steps=['Decide','Trace','Ask','Apply']}){
  return '<div class="cdWrap"><div class="cdTop"><span>'+left+'</span><div role="group" aria-label="Step '+(stage+1)+' of 4">'+steps.map((s,i)=>'<span class="'+(i<=stage?'cdOn':'')+'" '+(i===stage?'aria-current="step"':'')+'>'+s+'</span>').join('')+'</div></div>'+
   '<div class="cdStage" tabindex="-1">'+banner+body+'</div><div class="cdFine">'+foot+'</div></div>'
 }
 // Say what an entry did to each account before showing debits and credits.
 const debit=k=>[...M.assets,'cost',...M.expenses].includes(k);
 const move=(k,v,left)=>'<li><span>'+M.names[k]+'</span><b>'+((debit(k)===left)?'+':'−')+M.money(v)+'</b></li>';
 function books(entries){
  if(!entries.length)return '<p class="skNone">Nothing goes in the books today.</p>';
  return '<ul class="skMoves">'+entries.map(e=>move(e.dr,e.value,true)+move(e.cr,e.value,false)).join('')+'</ul><details class="skFold"><summary>See it as debits and credits</summary><ul class="skMoves">'+entries.map(e=>'<li><span>Debit '+M.names[e.dr]+'</span><b>'+M.money(e.value)+'</b></li><li><span>Credit '+M.names[e.cr]+'</span><b>'+M.money(e.value)+'</b></li>').join('')+'</ul></details>'
 }
 // One record on one date. The same header stays put while the date changes.
 function trail(t,i,act=nav,heading='h2'){
  const n=Math.max(0,Math.min(i,t.stops.length-1)),x=t.stops[n],next=t.stops[n+1];
  return '<div class="skTrail"><div class="skDoc"><div><small>'+safe(t.vendor)+'</small><b>'+safe(t.name)+'</b></div><div><strong>'+M.money(t.amount)+'</strong><span class="skState">'+safe(x.status)+'</span></div></div>'+
   '<div class="skMeta"><span>Owner <b>'+safe(t.owner)+'</b></span><span>Comes from <b>'+safe(t.source)+'</b></span></div>'+
   '<div class="skTime" role="group" aria-label="Dates on this record">'+t.stops.map((s,j)=>act('stop:'+j,'<small>Apr</small>'+s.day,j===n?'isOn':j<n?'isPast':'','aria-pressed="'+(j===n)+'" aria-label="April '+s.day+'. '+safe(s.head)+'"')).join('')+'</div>'+
   '<div class="skBody" aria-live="polite"><'+heading+' class="skHead">April '+x.day+'. '+safe(x.head)+'</'+heading+'>'+
   '<div class="skCols"><div><h3>On the record</h3><dl class="skRows">'+x.rows.map(([k,v,hot])=>'<div class="'+(hot?'isNew':'')+'"><dt>'+safe(k)+'</dt><dd>'+safe(v)+(hot?'<span class="skSr"> Changed since the last date</span>':'')+'</dd></div>').join('')+'</dl><h3>In the books</h3>'+books(x.entries)+'</div>'+
   '<div><h3>Who can see what</h3><ul class="skSees">'+x.sees.map(([r,w])=>'<li>'+avatar(r,34)+'<div><b>'+roleName(r)+'</b><p>'+say(w)+'</p></div></li>').join('')+'</ul><div class="skWhy"><b>'+safe(x.why.title)+'</b><p>'+safe(x.why.text)+'</p></div>'+mixups.fold(x.pair)+'</div></div></div>'+
   '<div class="skStep">'+(n?act('stop:'+(n-1),'April '+t.stops[n-1].day,'cdAlt','aria-label="Back to April '+t.stops[n-1].day+'"'):'<span></span>')+(next?act('stop:'+(n+1),'Next, April '+next.day,'cdGo'):'')+'</div></div>'
 }
 return {nav,kit,person,line,say,tell,advice,coach,people,lines,form,frame,books,trail,call}
};
