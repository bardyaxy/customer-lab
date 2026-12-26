// Small pictures that explain an idea with real numbers in them. Plain markup, so every number can be read aloud and nothing has to load.
// A picture is a short list: its type, then its parts. `pictures.draw(['stack',...])` turns it into markup.
const pictures=(()=>{
 const bit=t=>String(t).split('|');
 const pct=n=>Math.round(n*1000)/10+'%';
 const mark=ok=>ok==='ok'?'<i class="pxOk">'+icon('check',15)+'</i>':ok==='no'?'<i class="pxNo">'+icon('close',15)+'</i>':'';
 const face=k=>'<span class="pxFace">'+(roles[k]?avatar(k,40):'<em>'+icon(k,20)+'</em>')+'</span>';
 const key=list=>'<ul class="pxKey">'+list.map(([name,,val,tone])=>'<li><i class="px_'+(tone||'on')+'"></i><span>'+safe(name)+'</span><b>'+safe(val)+'</b></li>').join('')+'</ul>';
 const types={
  // Two stretches of time with a line between them, and the moments along the way.
  when:(bands,cut,stops)=>{
   const [a,b]=bit(bands),n=stops.length,turn=(t,late)=>'<li class="pxTurn'+(late?' isLate':'')+'">'+safe(t)+'</li>';
   return '<div class="pxBands" aria-hidden="true"><span style="flex:'+cut+'">'+safe(a)+'</span>'+(b?'<span class="isLate" style="flex:'+(n-cut)+'">'+safe(b)+'</span>':'')+'</div><ol class="pxLine">'+stops.map((s,i)=>{const [d,t,tone]=bit(s);return (i?i===cut&&b?turn(b,true):'':turn(a))+'<li class="pxStop'+(i>=cut?' isLate':'')+(i?'':' isFirst')+(i===n-1?' isLast':'')+(tone?' is_'+tone:'')+'"><b>'+safe(d)+'</b><span>'+safe(t)+'</span></li>'}).join('')+'</ol>'
  },
  // An entry in the books, with its left and right sides.
  books:(blocks,hi='')=>{const amount=t=>'<td>'+(t?safe(t):'<i aria-hidden="true"></i>')+'</td>';return blocks.map(([name,rows])=>'<div class="pxBook '+(hi?'hi_'+hi:'')+'"><table><thead><tr><th scope="col">'+safe(name)+'</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead><tbody>'+rows.map(([acct,l,r,tone])=>'<tr class="'+(tone?'is_'+tone:'')+'"><th scope="row">'+safe(acct)+'</th>'+amount(l)+amount(r)+'</tr>').join('')+'</tbody></table></div>').join('')},
  // Papers side by side that should agree.
  papers:list=>'<div class="pxPapers n'+list.length+'">'+list.map(p=>{const [t,v,ok]=bit(p);return '<div class="'+(ok==='no'?'isOff':'')+'"><small>'+safe(t)+'</small><b>'+safe(v)+'</b>'+mark(ok)+'</div>'}).join('')+'</div>',
  // One amount and what it's made of. Anything past the total sticks out.
  stack:(name,total,parts)=>{
   const sum=parts.reduce((n,p)=>n+p[1],0),max=Math.max(total,sum)||1;
   return '<div class="pxTop"><span>'+safe(name)+'</span></div><div class="pxBar'+(sum>total?' isOver':'')+'">'+parts.filter(p=>p[1]).map(([,v,,tone])=>'<i class="px_'+(tone||'on')+'" style="width:'+pct(v/max)+'"></i>').join('')+(sum>total?'<u style="left:'+pct(total/max)+'"></u>':'')+'</div>'+key(parts)
  },
  bars:rows=>{const max=Math.max(...rows.map(r=>r[1]))||1;return '<div class="pxRows">'+rows.map(([name,v,val,tone])=>'<div><span>'+safe(name)+'</span><b>'+safe(val)+'</b><div class="pxTrack"><i class="px_'+(tone||'on')+'" style="width:'+pct(Math.max(v/max,.012))+'"></i></div></div>').join('')+'</div>'},
  // Who has it now, and where it stops.
  route:(steps,stuck=-1,note='Stops here')=>'<ol class="pxRoute n'+steps.length+'">'+steps.map(([k,t,who],i)=>'<li class="'+(i===stuck?'isStuck':i>stuck&&stuck>=0?'isWaiting':'')+'">'+face(k)+'<span><b>'+safe(roles[k]?roleName(k):who||'')+'</b>'+safe(t)+(i===stuck?'<em>'+safe(note)+'</em>':'')+'</span></li>').join('')+'</ol>',
  // One record and the labels on it.
  tag:(name,amount,rows)=>'<div class="pxTag"><div class="pxTagTop"><b>'+safe(name)+'</b><strong>'+safe(amount)+'</strong></div>'+rows.map(r=>{const [a,b,tone]=bit(r);return '<div class="'+(tone?'is_'+tone:'')+'"><span>'+safe(a)+'</span><b>'+safe(b)+'</b></div>'}).join('')+'</div>',
  // Start with a number, take things away, see what's left.
  fall:rows=>{
   let run=0;const spans=rows.map(([name,v,end])=>{const from=end?0:run,to=end?v:run+v;run=to;return {name,v,end,lo:Math.min(from,to),hi:Math.max(from,to)}});
   const lo=Math.min(0,...spans.map(s=>s.lo)),hi=Math.max(1,...spans.map(s=>s.hi)),w=hi-lo;
   return '<div class="pxFall">'+spans.map(s=>'<div class="'+(s.end?'isEnd':'')+'"><span>'+safe(s.name)+'</span><div class="pxTrack"><i class="px_'+(s.v<0?'bad':s.end?'lime':'on')+'" style="margin-left:'+pct((s.lo-lo)/w)+';width:'+pct(Math.max((s.hi-s.lo)/w,.008))+'"></i></div><b>'+(s.v<0?'−':'')+'$'+Math.abs(s.v).toLocaleString('en-US')+'</b></div>').join('')+'</div>'
  },
  // What a company has next to what it owes.
  sides:(a,b,foot='',hi='')=>'<div class="pxSides">'+[a,b].map(([name,rows],i)=>'<div class="'+(hi===(i?'b':'a')?'isHi':'')+'"><b>'+safe(name)+'</b>'+rows.map(([n,v])=>'<p><span>'+safe(n)+'</span><strong>'+safe(v)+'</strong></p>').join('')+'</div>').join('')+'</div>'+(foot?'<p class="pxFoot">'+safe(foot)+'</p>':''),
  // The same thing in two systems.
  link:(sysA,a,sysB,b,ok=true)=>'<div class="pxLink'+(ok?'':' isOff')+'"><div><small>'+safe(sysA)+'</small><b>'+safe(a)+'</b></div>'+mark(ok?'ok':'no')+'<div><small>'+safe(sysB)+'</small><b>'+safe(b)+'</b></div></div>',
  // A sum, one piece at a time.
  sum:parts=>'<div class="pxSum n'+parts.length+'">'+parts.map(p=>{const [v,t,tone]=bit(p);return '<div class="'+(tone?'is_'+tone:'')+'"><b>'+safe(v)+'</b><small>'+safe(t)+'</small></div>'}).join('')+'</div>',
  // A crowd, and the few that need a look.
  dots:(n,k,all,few)=>{const on=new Set(Array.from({length:k},(_,j)=>Math.floor((j+.5)*n/k)));return '<div class="pxDots" aria-hidden="true">'+Array.from({length:n},(_,i)=>'<i class="'+(on.has(i)?'isFew':'')+'"></i>').join('')+'</div>'+key([[all,0,String(n),'plan'],[few,0,String(k),'bad']])},
  cards:list=>'<div class="pxCards">'+list.map(c=>{const [n,v,off]=bit(c);return '<div class="'+(off?'isOff':'')+'"><i aria-hidden="true"></i><b>'+safe(n)+'</b><small>'+safe(off||v)+'</small></div>'}).join('')+'</div>',
  rows:list=>'<div class="pxTable">'+list.map(r=>{const [a,b,c,tone]=bit(r);return '<div class="'+(tone?'is_'+tone:'')+'"><b>'+safe(a)+'</b><span>'+safe(b)+'</span>'+(c?'<span>'+safe(c)+'</span>':'')+'</div>'}).join('')+'</div>',
  log:list=>'<ol class="pxLog">'+list.map(r=>{const [d,t,tone]=bit(r);return '<li class="'+(tone?'is_'+tone:'')+'"><b>'+safe(d)+'</b><span>'+safe(t)+'</span></li>'}).join('')+'</ol>',
  // Twelve months of one cost.
  months:(vals,note)=>{const max=Math.max(...vals);return '<div class="pxMonths" aria-hidden="true">'+vals.map((v,i)=>'<span><i class="px_'+(i?'soft':'on')+'" style="height:'+Math.max(3,Math.round(v/max*100))+'px"></i><small>'+'AMJJASONDJFM'[i]+'</small></span>').join('')+'</div><p class="pxFoot">'+safe(note)+'</p>'},
  // Jobs across the days of a close. The longest wait sets the date.
  days:(n,rows)=>'<div class="pxDays" style="--n:'+n+'"><div class="pxDaysTop"><span></span><div>'+Array.from({length:n},(_,i)=>'<small>'+(i+1)+'</small>').join('')+'</div></div>'+rows.map(([name,from,len,tone])=>'<div><span>'+safe(name)+'</span><div>'+(len?'<i class="px_'+(tone||'on')+'" style="margin-left:'+pct(from/n)+';width:'+pct(len/n)+'"></i>':'')+'</div></div>').join('')+'</div>',
  // A limit, what's used, and what happens to the next charge.
  limit:(name,limit,used,usedText,next,ok)=>'<div class="pxTop"><span>'+safe(name)+'</span><b>'+safe(limit)+'</b></div><div class="pxBar"><i class="px_on" style="width:'+pct(Math.min(used,1))+'"></i></div><p class="pxFoot">'+safe(usedText)+'</p><div class="pxTry '+(ok?'isYes':'isNo')+'">'+mark(ok?'ok':'no')+'<span>'+safe(next)+'</span></div>'
 };
 const draw=p=>'<div class="px px-'+p[0]+'">'+types[p[0]](...p.slice(1))+'</div>';
 return {draw,types}
})();
