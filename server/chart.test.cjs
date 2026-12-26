// The org chart. Every problem has people behind it, and every view leads to the next one.
const {load}=require('./harness.cjs');
const run=()=>{
 els.cmRoot=el();els.cmRoot.clientWidth=1100;
 const map=()=>els.cmRoot.innerHTML,text=()=>map().replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');
 const open=ctx=>{els.cmRoot.innerHTML=customerMap.render(ctx);clean(map(),JSON.stringify(ctx).slice(0,80))};
 const tap=k=>{const b={dataset:{cm:k},closest:q=>q==='#cmRoot [data-cm]'?b:null};for(const f of listeners.click)f({target:b});clean(map(),k)};
 const pick=(k,value)=>{const n={value,dataset:{cmfilter:k},closest:q=>q==='#cmRoot [data-cmfilter]'?n:null};for(const f of listeners.change)f({target:n});clean(map(),k+' '+value)};
 const L=chartLinks,cells=['work','approve','decide','metric','prove'];

 // 1. All 17 problems name who works, approves, decides, sees a number move and could disprove the story.
 for(const c of cases){
  const l=L.of(c.id);assert(l,c.id);
  for(const k of cells){assert(roles[l[k].role],c.id+' '+k);assert(l[k].text.length>8,c.id+' '+k)}
  for(const k of ['acts','needs','fails'])assert(l.control[k].length>12,c.id+' '+k);
  assert(roles[l.control.slows.role]&&l.control.slows.text.length>8,c.id+' has nobody who gets an extra step');
 }
 for(const k of L.keys)for(const c of cells)assert(roles[L.of(k)[c].role],k+' '+c);
 for(let n=1;n<=30;n++)assert(L.day(n),'April '+n);

 // 2. Ask each question on each problem. The answer is named, lit and explained.
 open({});pick('lens','issue');
 for(const c of cases){
  pick('value',c.id);
  for(const k of Object.keys(L.asks)){tap('ask:'+k);assert(map().includes('cmAsked'),c.id+' '+k);if(k!=='feel'){const a=L.of(c.id)[k];assert(text().includes(a.text.slice(0,18)),c.id+' '+k);assert(new RegExp('cmAsked[^"]*"[^>]*aria-label="'+roleName(a.role)).test(map()),c.id+' '+k)}else assert(text().includes('Directly'));tap('ask:'+k);assert(!map().includes('cmAsked'))}
  tap('after');for(const t of ['Where it acts','What it needs','Who gets an extra step','How it can fail','Extra step'])assert(text().includes(t),c.id+' '+t);tap('before');
 }

 // 3. From any view, each connection opens and leads somewhere else. Start anywhere and reach everything.
 const seen=new Set(),queue=[];const links=()=>[...map().matchAll(/data-cm="(jump:[^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&'));
 open({});pick('lens','issue');pick('value','coding');queue.push(...links());
 // Each person on a view is one tap away, so their team and role count as connected too.
 while(queue.length){const k=queue.shift();if(seen.has(k))continue;seen.add(k);tap(k);const next=links();if(k.startsWith('jump:issue:'))for(const r of [...map().matchAll(/aria-label="([^"]+)\. (?:Direct|Indirect)/g)].map(m=>Object.keys(roles).find(r=>roleName(r)===m[1])).filter(Boolean)){tap('person:'+r);next.push(...links())}assert(next.length>=4,k+' is a dead end');for(const x of next)if(!seen.has(x))queue.push(x)}
 const kinds=n=>[...seen].filter(k=>k.startsWith('jump:'+n+':')).length;
 for(const [n,least] of [['issue',17],['tool',14],['team',10],['role',14],['metric',17],['record',6]])assert(kinds(n)>=least,n+' reached '+kinds(n));

 // 4. Every view on the menu still works, for all its values and all 15 people.
 const values=()=>[...(map().match(/<select data-cmfilter="value".*?<\/select>/s)?.[0]||'').matchAll(/<option value="([^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&'));
 for(const lens of ['issue','tool','team','role','metric','decision']){pick('lens',lens);const list=values();assert(list.length>=10,lens+' has '+list.length);for(const v of list)pick('value',v)}
 pick('lens','issue');for(const r of Object.keys(roles)){tap('person:'+r);assert(text().includes('Cares about')&&/Needs|Can’t tell alone/.test(text()),r)}

 // 5. One record, one date, one desk. The chart lights up whoever could see it that day.
 pick('lens','record');
 for(const r of evidence.records(fieldCases.sample)){
  pick('value',r.id);const t=evidence.trail(r.id,fieldCases.sample);
  t.stops.forEach((x,i)=>{tap('stop:'+i);assert(text().includes('April '+x.day+'.'));for(const [who] of x.sees)assert(new RegExp('cmdirect[^"]*"[^>]*aria-label="'+roleName(who)).test(map()),r.id+' '+x.day+' '+who)});
  tap('person:'+t.stops[0].sees[0][0]);assert(text().includes('On April ')&&text().includes('Can’t see.'));tap('record');assert(map().includes('skDoc'));
 }

 // 6. Opened from a story, the chart starts on that case and that day.
 open(decisionDemo.context());assert(text().includes('Campaign review'));
 open({c:fieldCases.company(fieldCases.sample)[1],key:'supply',id:'delivery',picks:fieldCases.sample,record:'bill',stop:4});assert(text().includes('Invoice 882')&&text().includes('April 18.'));assert(text().includes('Worked example'));
 // A live month shows its own records and stops at today.
 for(const n of [6,12,20,30]){const m=anyMonth().slice(0,n-1);open({choices:m,day:n,id:aprilModel.event(aprilModel.replay(m)).caseId});assert(text().includes('On April '+n),n);if(n>4){pick('lens','record');assert(text().includes('From your April'));for(const x of map().matchAll(/aria-label="April (\d+)\. /g))assert(Number(x[1])<n,'April '+n+' shows a later day')}}
 // Choices change who is involved.
 const packets=picks=>fieldCases.company(picks);
 const good=month(i=>[0,1,2,3,4,5,6,7][i]!==undefined?({0:1,2:1,6:1}[i]||0):0),kinds2=new Set();
 for(let i=0;i<60;i++)for(const c of packets(anyMonth()))kinds2.add(L.april(c).key);
 for(const c of packets(good))assert(L.april(c));
 for(const k of ['media','mediaLimit','mediaFine','period','periodCard','people','peopleChase','peopleFine','supply','growth'])assert(kinds2.has(k),k);
 // 7. Explain it back. People who work in a tool are kept apart from people who only see what it produces.
 els.ctRoot=el();
 const sheet=ctx=>{const h=caseTools.render('product',{...ctx,form:2}),t=h.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');clean(h,JSON.stringify(ctx).slice(0,90));assert.equal((h.match(/class="ctSay"/g)||[]).length,5,JSON.stringify(ctx).slice(0,90));for(const x of ['It steps in','It needs','It can miss','One question that would tell you','Try','Watch'])assert(t.includes(x),x);return {h,t}};
 const seats=(h,i)=>[...h.split('class="skSees"')[i].split('</ul>')[0].matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1]);
 for(const c of cases){
  const {h,t}=sheet({id:c.id}),hands=seats(h,1),others=seats(h,2);assert(hands.length&&others.length,c.id+' has nobody on one side');
  for(const n of hands){assert(operators[c.tool].some(r=>roleName(r)===n),c.id+' '+n+' doesn’t work in it');assert(!others.includes(n),c.id+' '+n+' is on both sides')}
  const k=L.of(c.id).control;assert(roles[k.tells.role]&&/\?$/.test(k.tells.text),c.id+' has no question');assert(t.includes(k.tells.text)&&t.includes(k.fails)&&t.includes(c.action),c.id)
 }
 for(const k of L.keys)assert(/\?$/.test(L.of(k).control.tells.text)&&roles[L.of(k).control.tells.role],k);
 for(const picks of [fieldCases.sample,fieldCases.plain,good])for(const c of packets(picks))sheet({c,key:c.key,id:c.id,picks});
 for(const c of fieldCases.twins)sheet({c,key:c.key,id:c.id});
 for(let n=1;n<=30;n++)sheet({choices:anyMonth().slice(0,n-1),day:n});
 console.log('Checked 17 problems, 6 questions each, '+seen.size+' connected views, 15 desks, every April record by date, live months that stop at today and Explain it back for every problem.');
};
load(run);
