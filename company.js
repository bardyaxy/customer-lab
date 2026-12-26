const companyLab=(()=>{
 const M=aprilModel,T=groveTours,{money:d,count:q}=M;
 let answers=[],pending=false,mode='month',tour='card',step=0,variant=0,compareDay=3;
 try{
  const a=memory.april;
  if(a&&Array.isArray(a.choices)&&a.choices.length<=30&&a.choices.every(i=>i===0||i===1)){
    M.replay(a.choices);answers=a.choices.slice();pending=answers.length>0&&answers.length<30&&!!a.pending;
  }
 }catch{answers=[]}
 // Looking back at an earlier April borrows this screen. The current month waits in `held` and nothing is saved.
 let held=null;
 const past=()=>memory.pastAprils||[];
 const save=()=>{if(held)return;memory.april={choices:answers,pending};persist()};
 const keepRun=run=>{const key=run.join('');if(run.length===30&&!past().some(p=>p.join('')===key))memory.pastAprils=[run.slice(),...past()].slice(0,6)};
 const release=()=>{if(held){answers=held.answers;pending=held.pending;held=null;compareDay=3}};
 const b=(action,label,cl='',attrs='')=>`<button type="button" data-company="${action}" class="${cl}" ${attrs}>${label}</button>`;
 const pressed=(bool)=>'aria-pressed="'+bool+'"';
 const chevron=icon('chev',17);
 const over=t=>`<div class="gtOver">${t}</div>`;
 const small=(label,val,sub='')=>`<div class="gtStat"><span>${label}</span><strong>${val}</strong>${sub?'<small>'+sub+'</small>':''}</div>`;
 const delta=(v,fn=d)=>v===0?'Unchanged':(v>0?'+':'')+fn(v);
 const rows=(list,cl='')=>`<div class="gtRows ${cl}">${list.map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('')}</div>`;
 const grid=(data,heads=['Debit','Credit','Amount'])=>`<div class="gtTable"><table><thead><tr>${heads.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${data.map(r=>'<tr>'+r.map(i=>'<td>'+i+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
 const entries=items=>items.length?grid(items.map(j=>[M.names[j.dr],M.names[j.cr],d(j.value)])):'<p class="gtHint">No new ledger entry. This step changes the workflow or a future commitment.</p>';
 const ledgerhelp=`<details class="gtInfo"><summary>How to read debits and credits</summary><p>Read across a row. Each amount appears on both sides of one entry. Debits increase assets and expenses. Credits increase liabilities, capital and revenue. A credit to bank cash therefore means money left your bank.</p><p>Example · Receive $3,000 of tea. Debit inventory because you own more goods. Credit goods received, unbilled because you now owe the supplier. Both sides rose by $3,000.</p></details>`;
 const route=(id,label='See the product example')=>b('tour:'+id,icon(T.all[id].icon,18)+label+chevron,'gtText');
 const header=()=>`<div class="gtTop"><div><div class="gtOver">${mode==='month'?'Company simulation':'Visual walkthroughs'}</div><h1>${mode==='month'?'Grove &amp; Tide':'Product tours'}</h1></div>
 ${mode==='month'?btn('nav:tours',icon('play',17)+'Product tours','outline'):b('month','Run the month','outline')}</div>`;
 function bar(s){
  const n=pending?s.day:Math.min(30,s.day+1);
  return `<div class="gtBar">${b('calendar',icon('calendar',18)+(s.closed?'April closed':'April '+n+' of 30'),'gtDate')}<div class="gtProgress" aria-label="${s.day} of 30 days completed">${M.titles.map((title,i)=>`<i class="${i<s.day?'done':i===n-1?'here':''}"></i>`).join('')}</div>${b('books',icon('book',17)+'View books','gtText')}${b('guide',icon('light',17)+'How to play','gtText')}</div>`
 }
 function stats(s,h){
  const m=M.amounts(s);
  const stat=(k,label,fn,sub)=>small(label,fn(m[k]),h?delta(m[k]-h.before[k],fn):sub);
  return `<div class="gtStats">${stat('cash','Bank cash',d,'Available now')}${stat('stock','Cases on hand',q,d(s.a.stock)+' in inventory')}${stat('sales','Net sales',d,d(m.ar)+' still owed to you')}${stat('profit','April profit',d,'Based on posted entries')}
  ${b('issues',small('Open issues',m.queue,m.minutes+' extra staff min')+chevron,'gtIssue '+(m.queue?'gtAlert':''))}</div>`
 }
 function scene(e,s){
  const n=e.n,chapter=n<6?'Build the team':n<12?'Prepare the launch':n<19?'Deliver the goods':n<23?'Grow sales':n<27?'Pay the bills':'Close the books';
  return `<div class="gtPoster gt${e.scene}"><div class="gtStamp">${icon('box',17)}<span>SPARKLING TEA</span><i></i><span>APR ${String(n).padStart(2,'0')}</span></div>
   <div class="gtArt">${groveArt(e.scene)}</div><div class="gtCaption">${chapter}</div><div class="gtTiny">${s.people? s.people+(s.people===1?' rep':' reps')+' · '+q(s.sold)+' cases sold · '+d(s.a.card)+' on card':'Fictional brand · 30 days · One product'}</div></div>`
 }
 function support(e){
  return `<div class="gtSupport"><section><div class="gtRow">${icon('light',21)}<h3>What to understand</h3></div><p>${e.why}</p></section><section><div class="gtRow">${icon('explore',21)}<h3>Follow the workflow</h3></div>
  ${route(e.tour,T.all[e.tour].name)}<div class="gtLinks">${learnLink('people',e.role,'Meet the '+roleName(e.role))}${learnLink('discovery',e.caseId,'See how to ask about it')}</div></section></div>`
 }
 function journey(s){
   const h=s.history.at(-1),labels=[roleName(h.role),'Ramp','Accounting','NetSuite'];
   return `<section class="gtJourney">${over('April '+s.day+' · Follow the handoff')}${groveJourney(s).map((txt,n)=>`<div class="gtHop"><span>${icon(['person','card','inbox','bank'][n],17)}</span><div><b>${labels[n]}</b><p>${txt}</p></div></div>`).join('')}</section>`
 }
 function impact(h){
  return `<div class="gtOutcome">${over('You chose · '+h.label)}<p>${h.result}</p>${entries(h.entries)}</div>`
 }
 // Earlier choices that explain today. Each date opens that day again.
 function echo(){
  const list=evidence.echoes(answers);
  return list.length?'<div class="gtEcho">'+list.map(e=>'<div class="'+(e.good?'isGood':'')+'"><b>'+(e.good?'An earlier choice helped':'This started earlier')+'</b><p>'+e.text+'</p><span>'+e.from.map(n=>b('past:'+(n-1),'April '+n,'gtChip','aria-label="Look back at April '+n+'"')).join('')+'</span></div>').join('')+'</div>':''
 }
 // The books can close on time while people wait and chase. Days of waiting and minutes of work stay separate.
 function took(){
  const x=evidence.behind(answers),n=x.open.length,mark=x.work.map(w=>({...w}));
  if(!n&&!x.minutes)return '';
  const lane=w=>'<li><div><b>'+w.label+'</b><small>'+w.why+'</small></div><div class="gtLane" aria-hidden="true"><i style="--a:'+w.from+';--b:'+(w.to||30)+'"></i></div><span>'+w.days+(w.days===1?' day':' days')+'<small>Apr '+w.from+' to '+(w.to||30)+'</small></span></li>';
  return '<section class="gtCompare gtTook">'+over('Behind the clean report')+'<h2>'+(x.minutes?'You closed on time. Here’s what it took.':'You closed on time, and nobody had to chase.')+'</h2><p>'+(n?evidence.plural(n,'thing')[0].toUpperCase()+evidence.plural(n,'thing').slice(1)+' sat waiting. '+(n>1?'The longest waited '+evidence.plural(x.longest.days,'day')+'. ':''):'')+(x.minutes?'The extra work came to <b>'+x.minutes+' minutes</b>.':'The team spent no extra time on follow up.')+'</p>'+
   (n?'<h3>Days things waited</h3><ul class="gtLanes">'+x.open.map(lane).join('')+'</ul>':'')+
   (mark.length?'<h3>Minutes people worked</h3><ul class="gtMinutes">'+mark.map(w=>'<li>'+avatar(w.role,30)+'<div><b>'+w.minutes+' min</b><small>'+w.label+' · Apr '+w.day+'</small></div></li>').join('')+'</ul>':'')+
   '<p class="gtHint">Waiting isn’t work. Something can sit for days and need only a few minutes of someone’s time. Ask a customer about both.</p></section>'
 }
 // What each stakeholder would bring up about this April. Quiet topics stay, because leaving them alone is an answer too.
 function threads(){
  const list=evidence.threads(answers);if(!list.length)return '';
  const [top,...rest]=list,days=t=>'<span class="gtDays">'+t.days.map(n=>b('past:'+(n-1),'April '+n,'gtChip','aria-label="Look back at April '+n+'"')).join('')+'</span>';
  return '<section class="gtCompare gtThreads">'+over('Switch seats')+'<h2>Your April in their words</h2><p>You’re the account manager now. These are the conversations your choices created.</p>'+
   '<article class="gtTop1">'+avatar(top.speaker,50)+'<div><small>'+roleName(top.speaker)+' · '+(top.weight?'Start here':'Nothing to fix')+'</small><h3>“'+top.line+'”</h3><p>'+top.what+'</p>'+days(top)+b('talk:'+top.key,'Take this call','dark')+'</div></article>'+
   '<ul class="gtMore">'+rest.map(t=>'<li class="'+(t.weight?'':'isQuiet')+'">'+avatar(t.speaker,34)+'<div><b>'+t.topic+'</b><p>'+t.what+(t.weight?'':' There may be nothing to change here.')+'</p></div>'+b('talk:'+t.key,'Ask about it','outline','aria-label="Ask about '+t.topic.toLowerCase()+'"')+'</li>').join('')+'</ul></section>'
 }
 const sum=run=>{const s=M.replay(run),m=M.amounts(s);return [d(m.profit)+(m.profit<0?' loss':' profit'),q(s.sold)+' cases sold',s.people+(s.people===1?' rep':' reps'),(s.creative===900?'Photo shoot':'Footage edit'),s.minutes+' min of chasing'].join(' · ').replace('−','')};
 function earlier(){
  return `<div class="gtModal"><p>Finished months stay on this device. Looking back never changes your current April.</p>${past().length?'<div class="gtEarlier">'+past().map((run,i)=>b('look:'+i,'<span><strong>'+(i?'Earlier April '+(i+1):'Your last finished April')+'</strong><small>'+sum(run)+'</small></span>'+chevron,'gtChoice')).join('')+'</div>':'<p>Finish a month and start another. The finished one will wait for you here.</p>'}</div>`
 }
 function month(s){
  if(s.closed)return report(s);
  const h=pending?s.history.at(-1):null;
  const e=h?M.event(M.replay(answers.slice(0,-1))):M.event(s);
  return bar(s)+`<div class="gtDay ${h?'gtAfter':''}">${h?journey(s):scene(e,s)}<div class="gtDecision">
   <div class="gtPerson">${avatar(e.role,31)}${roleName(e.role)} <i></i>${pending?'What changed':e.opts.length>1?'Your decision':'Today’s task'}</div>
   <h2>${e.title}</h2>
   ${h?impact(h)+echo()+`<div class="gtNext">${b('next','Continue to April '+(s.day+1)+chevron,'dark')}${b('undo',icon('replay',16)+'Redo today','gtText')}</div>`:
   `<p>${e.story}</p><div class="gtOpts">${e.opts.map((o,i)=>b('pick:'+i,'<span><strong>'+o.label+'</strong>'+(o.detail?'<small>'+o.detail+'</small>':'')+'</span>'+chevron,e.opts.length>1?'gtChoice':'gtChoice gtOnly')).join('')}</div>`}
  </div></div>`+stats(s,h)+support(e)+`<div class="gtFoot">${b('calendar','View the 30 day calendar','gtText')}<span>${localOK?'Progress saved on this device':'Progress is temporary in this browser'}</span>${s.day?b('reset','Restart April','gtText'):''}${past().length?b('earlier','Earlier Aprils','gtText'):''}</div>`;
 }
 function cashRows(s){
  const a=s.a,collections=a.revenue-a.ar+a.deposit;
  return rows([['Opening bank cash',d(a.capital)],['Customer collections',d(collections)],['Paid to the supplier',d(-(a.stock+a.cost-a.goods-a.ap))],['Payroll paid',d(-a.wages)],['Employee paid',d(s.personal?-(a.travel-a.employee):0)],['Ending bank cash',d(a.cash)]],'gtTotals')
 }
 function income(s){
  const m=M.amounts(s),a=s.a;
  return rows([['Cases delivered × $12',d(s.sold*12)],...(s.credit?[['Customer credit',d(-s.credit)]]:[]),['Cost of goods sold',d(-a.cost)],['Gross profit',d(m.gross)],...M.expenses.filter(k=>a[k]).map(k=>[M.names[k],d(-a[k])]),['April profit',d(m.profit)]],'gtTotals')
 }
 function sheet(s){
  const a=s.a,m=M.amounts(s),lines=ks=>ks.filter(k=>a[k]).map(k=>[M.names[k],d(a[k])]);
  return rows([...lines(M.assets),['Total assets',d(m.assets)]],'gtTotals')+rows([...lines(M.liabilities),['Starting capital',d(a.capital)],['Profit to date',d(m.profit)],['Liabilities and equity',d(m.capital+m.liabilities)]],'gtTotals')
 }
 function issues(s){
  const open=Object.values(s.open), notes=s.history.filter(h=>h.after.minutes>h.before.minutes);
  return `<div class="gtModal"><h3>${open.length?'Still needs attention':'No open exceptions'}</h3>${open.length?rows(open.map(v=>[v,'Open'])):'<p>Approved balances can still be due. Check the books for obligations.</p>'}
   <h3>Extra work so far</h3>${rows([...notes.map(h=>['Apr '+h.day+' · '+h.title,(h.after.minutes-h.before.minutes)+' min']),['Extra staff time',s.minutes+' min']],'gtTotals')}
   <p>This counts only the extra follow up in this fictional example. It excludes normal review time. Minutes of work are different from days of delay.</p>${b('books','View books','outline')}</div>`
 }
 function books(s){
  return `<div class="gtModal"><p>Through ${s.day?'April '+s.day:'the opening balance'} · US dollars</p>${b('issues',icon('inbox',17)+'Open issues and staff time','gtText')}
   <h3>How much did we earn?</h3>${income(s)}<h3>Where did the cash go?</h3>${cashRows(s)}
   <h3>What do we own and owe?</h3>${sheet(s)}<p>Assets must equal liabilities plus equity. Profit increases the owners’ stake. An unpaid card balance is a liability.</p>
   <h3>Journal · Most recent first</h3>${ledgerhelp}${[...s.journal].reverse().map(j=>`<div class="gtEntry">${over((j.day?'Apr '+j.day:'Start')+' · '+j.label)}${entries([j])}</div>`).join('')}</div>`
 }
 function compare(s){
  const a=M.start(),alt=M.start(),choices=[];
  answers.forEach((pick,i)=>{
   const e=M.event(a),oe=M.event(alt);
   if(e.opts.length===2)choices.push([i+1,e]);
   M.apply(a,pick);M.apply(alt,Math.min(i+1===compareDay?1-pick:pick,oe.opts.length-1));
  });
  const x=M.amounts(s),y=M.amounts(alt);
  const choice=(n)=>choices.find(([k])=>n===k)?.[1];
  const changed=choice(compareDay);
  const sold=alt.sold-s.sold,extraCost=y.op-x.op,discount=(alt.credit||0)-(s.credit||0);
  const bridge=[
    sold? q(Math.abs(sold))+' '+(sold>0?'more':'fewer')+' cases × $7 gives '+delta(sold*7)+' in gross profit before credits.':'',
    extraCost?'Operating costs '+(extraCost>0?'rise':'fall')+' by '+d(Math.abs(extraCost))+'.':'',
    discount?'The change in customer credits moves revenue by '+delta(-discount)+'.':'',
    y.cash!==x.cash?'Bank cash changes by '+delta(y.cash-x.cash)+'.':'',
    y.minutes!==x.minutes?'Follow up changes by '+delta(y.minutes-x.minutes,q)+' minutes.':''
  ].filter(Boolean).join(' ');
  return `<div class="gtCompare"><div class="gtCompareTop"><div>${over('Replay without changing your run')}<h2>What if you chose differently?</h2></div><label>Change one decision<select id="gtCompare">${choices.map(([n,e])=>`<option value="${n}" ${compareDay===n?'selected':''}>April ${n} · ${e.title}</option>`).join('')}</select></label></div>
   <p>${changed.opts[answers[compareDay-1]].label} → <b>${changed.opts[1-answers[compareDay-1]].label}</b></p>
   ${grid([['Cases sold',q(s.sold),q(alt.sold)],['Unfilled demand',q(s.lost),q(alt.lost)],['Inventory',d(s.a.stock),d(alt.a.stock)],['Net sales',d(x.sales),d(y.sales)],['Profit',d(x.profit),d(y.profit)],['Bank cash',d(x.cash),d(y.cash)],['Staff follow up',s.minutes+' min',alt.minutes+' min']],['April results','Your run','Alternate'])}
   <p><b>${x.profit===y.profit?'Profit stays the same.':'Profit changes by '+delta(y.profit-x.profit)+'.'}</b> ${bridge||'This choice changes timing or workflow without changing the closing totals.'}</p>
   <p>${alt.history[compareDay-1].result}</p>
   <div class="gtHint">The replay keeps your later choices wherever possible. A newly available choice uses its first option. All figures are fictional.</div></div>`
 }
 function report(s){
  const m=M.amounts(s),a=s.a,h=s.history.at(-1),gap=s.adCost+s.creative-s.adPlan-900;
  return (held?'<div class="gtHeld"><p><b>An earlier April.</b> '+(held.answers.length?'Your current month is safe on April '+Math.min(30,held.answers.length+(held.pending?0:1))+'.':'You haven’t started a new month yet.')+'</p>'+b('unlook','Back to your current month','gtText')+'</div>':'')+bar(s)+`<article class="gtDay gtFinish">${scene({scene:'close',n:30},s)}<div class="gtDecision">${over('April 30 · Controller signoff')}<h2>${m.profit===0?'You broke even.':m.profit>0?'You earned '+d(m.profit)+'.':'You lost '+d(-m.profit)+'.'}</h2>
   <p>You shipped ${q(s.sold)} cases. ${s.lost?q(s.lost)+' requested cases went unfilled.':'You filled every order.'} ${s.bottleneck==='Demand met'?'The second buyer got their full order.':s.bottleneck+' limited the second order.'} ${gap>0?'The campaign ran '+d(gap)+' over plan.':gap<0?'You finished '+d(-gap)+' under the campaign plan.':'Creative and media spend matched the plan.'}</p>
   ${h.entries.length?'<p>Accounting moved '+d(h.entries[0].value)+' of ads to Marketing at close. Total profit didn’t change.</p>':''}
   <p><b>In May</b> · Collect ${d(a.ar)} from customers and settle ${d(a.card)} on the posted card balance. ${s.accrued?'Reverse the '+d(a.owed)+' accrual and post the actual charge once. It will also need payment.':'The creative cost is already on the card.'}</p>
   <div class="gtNext">${held?b('unlook','Back to your current month','dark'):btn('owncase','Become the account manager','dark')}${b('books','Inspect the books','outline')}${held?'':b('reset','Run another month','outline')}${past().length&&!held?b('earlier','Earlier Aprils','gtText'):''}</div></div></article>
   ${stats(s)}${took()}${threads()}${compare(s)}
   <div class="gtSupport"><section><h3>April income statement</h3>${income(s)}</section><section><h3>Why cash and profit differ</h3>${cashRows(s)}<p>Customers still owe ${d(a.ar)}. ${d(a.stock)} of unsold tea remains an asset. ${d(m.liabilities)} of costs are still unpaid.</p></section></div>
   <div class="gtSupport"><section><h3>Ask the Senior Accounting Manager</h3><p>“${s.minutes?'Which part of those '+s.minutes+' minutes of follow up put the most pressure on close?':'What still needed your judgment before you could sign off?'}”</p>${learnLink('discovery','cutoff','Practice the handoff')}</section><section><h3>Ask the VP of Finance</h3><p>“${s.lost?'You had demand for another '+q(s.lost)+' cases. What would you need to know before investing in the next launch?':'What would you want to prove before scaling the next launch?'}”</p>${learnLink('impact','visibility','Connect the business impact')}</section></div>`
 }
 function calendar(s){
  const now=s.day+(pending?0:1);
  return `<div class="gtModal"><p>Select a completed day to inspect the outcome or replay from that point. Later days open as you reach them.</p><div class="gtCalendar">${M.titles.map((title,i)=>b('past:'+i,'<small>'+String(i+1).padStart(2,'0')+'</small><span>'+title+'</span>'+(i<s.day?icon('check',17):i+1===now?'Today':''),i<s.day?'past':i+1===now?'now':'',i>=s.day?'disabled':'')).join('')}</div></div>`
 }
 const guide=`<div class="gtModal"><p>You run a fictional sparkling tea brand through April. Serve both retailers, keep enough cash and close accurate books. There is no single winning score.</p>
 <h3>One day at a time</h3><p>Choose an action, read what changed, then move ahead. Open the date to revisit a day. View books shows every posting. Select Open issues to trace follow up work. At close you can replay any decision for comparison.</p>
 <h3>How the numbers work</h3><p>The owners put in $50,000. Every case costs $5 and sells for $12, leaving $7 before operating costs. We record inventory on receipt and sales on delivery. Payroll is recognized and paid together on April 26. Card payments fall in May.</p>
 <p>All amounts, events, timings and capacity limits are invented. The exercise excludes taxes, returns, financing and other overhead. The books show simplified entries on the day recorded. Real accounting dates and account names may differ.</p>
 <h3>What Ramp does here</h3><p>The simulation includes work outside Ramp, including hiring, payroll, customer sales and stock movements. Product tours are separate worked examples of one setup. They don’t change your month or connect to real systems.</p>${ledgerhelp}</div>`;
 const names=['Employee','Ramp','Accounting','NetSuite'];
 function tourPage(){
  const ids=Object.keys(T.all),i=ids.indexOf(tour),t=T.all[tour],v=t.make(variant)[step];
  const style=['phone','ramp','audit','erp'][step];
  const flag=/(missing|pending|unapplied|mismatch|hold|unidentified|await|waiting|manual|wrong|not synced|over plan|needs|follow up|needed)/i.test(v.status);
  const flip={card:'Forward the receipt',coding:'Select Marketing',budget:'Set the $1,200 limit',stock:'Receive the other 400 cases',bill:'Settle the supplier bill',expense:'Use completed Ramp ACH',travel:'Complete the hotel stay',cash:'Apply the deposit',sync:'Approve and sync',accrual:'Reverse and post in May'};
  const receipt=tour==='card'&&step<2&&variant;
  const matches=tour==='stock'&&step===1;
  const media=tour==='budget'&&step===1;
  const display=`<div class="gtDevice ${style}"><div class="gtWindow"><div class="gtTopline">${step===0?avatar(t.role,29):icon(['person','card','inbox','bank'][step],18)}${[roleName(t.role),'Ramp · '+toolName(t.tool),'Accounting · Review','NetSuite · Grove &amp; Tide'][step]}<i></i></div>
   <div class="gtSlip"><div class="gtRecord">${v.record}</div><span class="gtBadge ${flag?'warn':''}">${v.status}</span>
   ${rows(v.fields)}${receipt?'<div class="gtProof">'+icon('receipt',19)+' Display Works · 12 × $30 = $360</div>':''}
   ${media||matches?`<div class="gtMeter"><span style="width:${matches?(variant?100:60):(variant?100:66.67)}%"></span></div><div class="gtHint">${matches?(variant?'All units verified':'60% of units verified'):(variant?'Within the approved plan':'$600 beyond the plan')}</div>`:''}
   ${v.entries.length?over('General ledger impact')+grid(v.entries.map(([l,r,val])=>[l,r,d(val)])):step===3?over('No entry for this step'):''}</div></div></div>`;
  return `<div class="gtBar gtToolbar"><label for="gtTour">Workflow ${i+1} of ${ids.length}</label><select id="gtTour">${ids.map((id,n)=>`<option value="${id}" ${id===tour?'selected':''}>${n+1}. ${T.all[id].name}</option>`).join('')}</select>
  <div class="gtSwitch gtToggle">${t.modes.map((label,n)=>b('toggle:'+n,label,'',pressed(n===variant))).join('')}</div></div>
  <div class="gtStages">${names.map((name,n)=>b('stage:'+n,'<span>'+(n+1)+'</span>'+name,'',pressed(step===n))).join('')}</div>
  <div class="gtTourBody">${display}<div class="gtLesson">${over(names[step]+' · '+(step+1)+' of 4')}<h2>${v.heading}</h2><p>${v.explain}</p>
   <div class="gtTry">${over('Change one fact')}<p>${t.tip}</p>${b('toggle:'+(1-variant),icon(variant?'replay':'shuffle',17)+(variant?'Return to '+t.modes[0]:flip[tour]),'gtText')}</div>
   <div class="gtNext">${step?b('stage:'+(step-1),'Back','outline'):''}${step===3?b('tour:'+ids[(i+1)%ids.length],(i===ids.length-1?'First tour':'Next tour')+chevron,'dark'):b('stage:'+(step+1),'See '+names[step+1]+chevron,'dark')}</div>
   ${step===3?ledgerhelp:''}</div></div>
  <div class="gtSupport"><section><div class="gtRow">${avatar(t.role,31)}<h3>Ask the ${roleName(t.role)}</h3></div><p>“${t.question}”</p>${learnLink('products',t.tool,'Study '+toolName(t.tool),'gtText')}</section>
  <section><h3>About these screens</h3><p>These are drawings with made up numbers, and they don’t touch your April. Real screens depend on how a company sets things up.</p>
  <div class="gtLinks"><a class="gtText" href="${T.source(tour)}" rel="noopener noreferrer" target="_blank">Ramp guide ${icon('open',15)}</a>${b('month','Return to April','gtText')}</div></section></div>`
 }
 function draw(){
   main.innerHTML='<div class="gtWrap">'+header()+(mode==='month'?month(M.replay(answers)):tourPage())+'</div>';
 }
 function update(top=true,focus=''){
   draw();if(top)jump();
   if(focus)menus.back(main.querySelector(focus))
 }
 function openTour(id){
  mode='tours';tour=Object.hasOwn(T.all,id)?id:'card';step=0;variant=0;view='company';render()
 }
 function startMonth(){release();mode='month';view='company';render()}
 const modal=(title,html,ic='calendar')=>show(title,html,icon(ic,22));
 document.addEventListener('change',event=>{
   const el=event.target;
   if(el.id==='gtCompare')menus.pick(el,()=>{compareDay=Number(el.value);update(false,'#gtCompare')});
   if(el.id==='gtTour')menus.pick(el,()=>{tour=el.value;variant=step=0;update(false,'#gtTour')})
 });
 document.addEventListener('click',event=>{
   const el=event.target.closest('[data-company]');if(!el||el.disabled)return;
   const [act,k]=el.dataset.company.split(':'),n=Number(k),s=M.replay(answers);
   switch(act){
    case 'guide':return modal('How to play',guide,'light');
    case 'books':return modal('The books',books(s),'book');
    case 'issues':return modal('Open issues',issues(s),'inbox');
    case 'calendar':return modal('April · 30 days',calendar(s));
    case 'past':{
      const h=s.history[n];if(!h)return;
      return modal('April '+h.day+' · '+h.title,`<div class="gtModal"><p>${M.event(M.replay(answers.slice(0,n))).story}</p>${impact(h)}${journey(M.replay(answers.slice(0,n+1)))}
      ${rows([['End of day cash',d(h.after.cash)],['Cases on hand',q(h.after.stock)],['Profit to date',d(h.after.profit)]])}
      <div class="gtNext">${b('calendar','All days','outline')}${held?'':b('reset:'+n,'Replay from this day','dark')}</div></div>`)
    }
    case 'earlier':return modal('Earlier Aprils',earlier());
    case 'look':{const run=past()[n];if(!run)return;dlg.close();if(!held)held={answers,pending};answers=run.slice();pending=false;compareDay=3;return update()}
    case 'unlook':release();return update();
    case 'talk':return accountStudio.open(k,held?'guided':'brief',0,'mine',answers.slice());
    case 'reset':if(held)return;return modal(k?'Replay from April '+(n+1)+'?':'Restart April?',`<div class="gtModal"><p>${k?'Decisions from April '+(n+1)+' onward will be cleared.':s.closed?'This April moves to Earlier Aprils, so you can still look back at it.':'This clears your current month on this device.'}${k&&s.closed?' A copy of this April stays in Earlier Aprils.':''} Your other study progress stays saved.</p><div class="gtNext">${b('rewind:'+(n||0),'Confirm replay','dark')}${btn('dismiss','Cancel','outline')}</div></div>`,'replay');
    case 'rewind':if(held)return;dlg.close();keepRun(answers);answers=answers.slice(0,n);pending=false;compareDay=3;save();return update();
    case 'pick':if(held||s.closed||pending||!M.event(s).opts[n])return;
     answers.push(n);pending=answers.length<30;save();return update(true,'.gtNext button');
    case 'undo':if(pending)answers.pop();pending=false;save();return update();
    case 'next':pending=false;save();return update(true,'.gtChoice');
    case 'tour':return openTour(k);
    case 'tours':mode='tours';return update();
    case 'month':return startMonth();
    case 'toggle':{
     const lower=el.closest('.gtTry');variant=n;update(false,lower?'.gtTry .gtText':'[data-company="toggle:'+n+'"]');
     if(lower&&window.innerWidth<=730)main.querySelector('.gtStages').scrollIntoView({block:'start'});return
    }
    case 'stage':{
     const lower=el.closest('.gtNext');step=n;update(false,'[data-company="stage:'+n+'"]');
     if(lower&&window.innerWidth<=730)main.querySelector('.gtStages').scrollIntoView({block:'start'});return
    }
   }
 });
 function context(){
   if(mode==='tours')return {tour,role:T.all[tour].role};
   const state=M.replay(answers),day=Math.min(30,answers.length+(pending?0:1));
   const e=M.event(M.replay(answers.slice(0,day-1)));
   return {id:e.caseId,day,choices:answers.slice(),role:e.role,tour:e.tour,pending,earlier:!!held};
 }
 return {context,draw,openTour,startMonth,inTour:()=>mode==='tours',resumeTour:()=>{mode='tours';view='company';render()}}
})();
