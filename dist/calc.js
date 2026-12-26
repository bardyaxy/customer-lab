// Fictional examples for practicing discovery math. Units are monthly volumes,
// incidence in percent, minutes of hands on work, USD per hour, reduction in percent.
function renderCalc(id) { impactLab.render(id) }
const impactLab = (() => {
  const evidenceMath={
    receipts:'240 × 5 minutes = 20 hours of follow up last month. That’s one charge in five.',
    coding:'85 × 4 minutes = 5 hours and 40 minutes of corrections. Ask how many share the same cause.',
    sync:'36 × 10 minutes = 6 hours of investigation. Four percent of entries failed.',
    cutoff:'$14,000 moved between periods. That affects reported margin. It doesn’t establish a cash saving. Ask about adjustment time.',
    close:'2 people × 4 hours = 8 extra hours in one weekend. Verify paid overtime before putting a dollar amount on it.',
    rules:'140 × 3 minutes = 7 hours of review. Ask how much time the nine follow ups added.',
    overspend:'$23,500 less $20,000 = $3,500 above plan on one campaign. Check whether the spend was intentional before extrapolating.',
    repay:'18 of 60 claims waited a week. At ten minutes each, chasing those 18 would take 3 hours. A week waiting isn’t a week of labor.',
    commit:'$48,000 was committed before review. Ask what would have changed if Finance had seen those proposals earlier.',
    approvals:'12 of 80 bills were delayed. At 10 minutes each, the team spent 2 hours chasing those approvals. Verify fees separately.',
    delivery:'5 partial orders × 2 people × 20 minutes = 3 hours and 20 minutes of comparison work.',
    renewal:'One contract renewed for $12,000. Ask if the team would have canceled, negotiated or renewed anyway.',
    travel:'8 × $75 = $600 above policy last month. Check whether compliant rooms were available before assuming the difference was avoidable.',
    visibility:'4 teams × 2 requests × 15 minutes = 2 hours each week. Ask which reports are identical.',
    collections:'24 × 15 minutes = 6 hours researching deposits. The payment had already arrived.',
    funding:'8 × 15 minutes = 2 hours each month. Ask which checks still need a person.',
    entry:'300 × 6 minutes = 30 hours entering invoices each month. Check how many follow the same format.'
  };
  function evidence(){
    return '<details class="clEvidence card"><summary>'+icon('chat',18)+'From the simulation · '+fcase(id).name+'</summary><p>'+caseNotes.data[id].scale+'</p><p><b>What you can say</b> '+evidenceMath[id]+'</p><p>The calculator below uses separate practice assumptions. Only carry over figures the customer confirmed.</p></details>';
  }
  const examples = {
    receipts: ['Card charges','Missing a receipt','chasing one receipt',[1200,20,5,50,50],
      'How many card charges still needed a receipt at close last month?',
      'If that time came back during close, which launch decision could you make sooner?'],
    coding: ['Transactions','Need recoding','correcting one entry',[2000,12,4,55,40],
      'How many charges did you have to move last month?',
      'Has a department total ever changed enough to reverse a budget decision?'],
    sync: ['Entries sent','Fail to sync','resolving one failure',[2500,4,9,60,60],
      'How many entries failed last month?',
      'How long did you rely on a separate forecast while those entries were missing?'],
    cutoff: ['Card charges','Pending at close','adjusting one charge',[1500,4,6,60,50],
      'How many charges needed an estimate last month?',
      'Which launch looked more profitable because its costs landed in a different month?'],
    close: ['Close tasks','Need escalation','managing one escalation',[100,15,24,65,40],
      'How much of that was work, and how much was waiting?',
      'If you had a backup reviewer, would that change overtime, the reporting date, or both?'],
    rules: ['Expense claims','Need extra review','reviewing one exception',[500,18,6,50,50],
      'How many claims did your team check twice last month?',
      'Which exceptions need human judgment even if you could automate the initial check?'],
    overspend: ['Ad charges','Exceed the cap','investigating one overage',[80,10,15,60,50],
      'How many times did spending go past the cap?',
      'Would a cap actually reduce spend or just move it to another campaign?', ['Excess per charge',175]],
    repay: ['Expense claims','Need a status check','tracing one claim',[250,24,5,45,50],
      'How long did the last person wait to be paid back?',
      'Has the wait caused any rep to postpone a customer visit?'],
    commit: ['Purchases','Bypass review','tracing one commitment',[160,15,20,65,50],
      'How many purchases reached you after they were signed?',
      'What was the last day you could’ve changed the price?'],
    approvals: ['Vendor bills','Need a reminder','chasing one approval',[800,15,8,45,25],
      'How many bills needed a reminder last month?',
      'Which supplier might hold a shipment if the next approval slips?', ['Fee per late bill',30,'Incur a late fee',2.5]],
    delivery: ['Supplier bills','Need quantity checks','checking one delivery',[400,10,12,50,50],
      'How often do you have to call the warehouse?',
      'What happens if you pay before the rest arrives?'],
    renewal: ['Renewals due','Miss the notice date','reviewing a missed renewal',[20,15,45,70,50],
      'Which of those would you really have canceled?',
      'If you had the notice date earlier, which tools would you still keep?', ['Cost per term',1200,'Unwanted renewals',10]],
    travel: ['Hotel bookings','Exceed policy','reviewing one exception',[200,15,10,50,40],
      'What else was open that night, and at what price?',
      'How much of that difference was avoidable without disrupting a trip?', ['Extra per booking',85]],
    visibility: ['Budget requests','Need a manual report','preparing one report',[60,75,20,60,60],
      'How often are you rebuilding a report that a budget owner could read directly?',
      'Which budget decision took longer because the team needed a fresh export?'],
    collections: ['Deposits','Need manual matching','matching one deposit',[500,12,9,50,50],
      'How many deposits did you have to look into last month?',
      'How much of the cash you expect from customers is already in the bank?'],
    funding: ['Transfers','Handled manually','initiating and checking one transfer',[40,75,12,65,40],
      'Which transfers are the same every time?',
      'Would scheduling transfers change when suppliers get paid or only reduce manual work?'],
    entry: ['Invoices','Entered manually','entering one invoice',[900,80,5,45,50],
      'How many bills does your team type by hand?',
      'What would your team stop doing if bills doubled?']
  };
  const nf = new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
  const n = v => nf.format(v), usd = v => '$'+n(v);
  let id='', spend=false, quiz=false, run=null;
  const drafts={};
  const def=()=>examples[id], key=()=>id+(spend?'s':'t');
  function defaults(){
    const d=def(), a=[...d[3]];
    if(spend){a[1]=d[6][3]??a[1];a[2]=d[6][1]}
    return a
  }
  const values=()=>drafts[key()] || (drafts[key()]=defaults());
  const label2=()=>spend&&def()[6][2]||def()[1];
  const button=(act,txt,cls='',attrs='')=>`<button type="button" class="${cls}" data-calc="${act}" ${attrs}>${txt}</button>`;
  const toggle=(act,txt,active)=>button(act,txt,active?'selected':'','aria-pressed="'+active+'"');
  const fieldNames=()=>[def()[0]+' per month',label2(),spend?def()[6][0]:'Minutes per case','Labor cost per hour'];
  const maxes=()=>[10000000,100,spend?10000000:50000,100000];
  const goodField=(v,i)=>Number.isFinite(v)&&v>=0&&v<=maxes()[i]&&(i===0?Number.isInteger(v):Math.abs(v*100-Math.round(v*100))<0.0000001);
  function field(i){
    const unit=i===0?'':i===1?'%':i===2&&!spend?'min':'USD';
    return `<label class="clField"><span>${fieldNames()[i]}</span><span class="clInput"><input id="clN${i}" data-n="${i}" type="number" inputmode="${i===0?'numeric':'decimal'}" value="${Number.isFinite(values()[i])?values()[i]:''}" min="0" max="${maxes()[i]}" step="${i===0?1:0.01}" required>${unit?'<span>'+unit+'</span>':''}</span></label>`
  }
  function model([count,rate,each,wage,cut],isSpend){
    const affected=count*rate/100;
    const monthly=isSpend?affected*each:affected*each/60;
    const annual=monthly*12;
    const base=annual*(isSpend?1:wage);
    const released=annual*cut/100;
    return {affected,monthly,annual,base,released,value:base*cut/100,left:annual-released}
  }
  function math(a,isSpend){
    const [count,rate,each,wage,cut]=a, m=model(a,isSpend);
    const steps=[
      ['Affected cases per month',`${n(count)} × ${n(rate)}%`,m.affected,'cases','Multiply the monthly volume by the affected share as a decimal.'],
      isSpend?['Extra spend per month',`${n(m.affected)} × ${usd(each)}`,m.monthly,'USD','Only count the excess amount on each affected purchase.']:
              ['Hours per month',`${n(m.affected)} × ${n(each)} ÷ 60`,m.monthly,'hours','Multiply affected cases by active minutes each. Divide by 60 to turn minutes into hours.'],
      [isSpend?'Extra spend per year':'Hours per year',`${isSpend?usd(m.monthly):n(m.monthly)} × 12`,m.annual,isSpend?'USD':'hours','Assume the same volume each month. Multiply one month by 12.']
    ];
    if(!isSpend)steps.push(['Annual labor value',`${n(m.annual)} × ${usd(wage)}`,m.base,'USD','Multiply annual hours by the hourly cost including benefits.']);
    steps.push([isSpend?'Potential annual spend avoided':'Hours freed per year',`${isSpend?usd(m.annual):n(m.annual)} × ${n(cut)}%`,m.released,isSpend?'USD':'hours','Apply the assumed reduction to the affected annual total.']);
    if(!isSpend)steps.push(['Annual value of time freed',`${n(m.released)} × ${usd(wage)}`,m.value,'USD','Value the hours freed at the hourly cost. Payroll might stay exactly the same.']);
    return steps
  }
  const answerText=step=>step[3]==='USD'?usd(step[2]):n(step[2])+' '+step[3];
  const result=(k,v)=>`<div><dt>${k}</dt><dd>${v}</dd></div>`;
  function totals(a){
    const m=model(a,spend),f=spend?usd:v=>n(v)+' h';
    return `<div class="clHeadline"><span>${spend?'Current annual excess spend':'Current annual labor value'}</span><strong>${usd(m.base)}</strong></div>
      <dl class="clStats">${result('Cases per month',n(m.affected))}${result(spend?'Cost per month':'Hours per month',spend?usd(m.monthly):n(m.monthly))}${result(spend?'Cases per year':'Hours per year',n(spend?m.affected*12:m.annual))}</dl>
      <div class="clBarArea"><div class="clBarTitle"><span>Annual ${spend?'spend':'workload'}</span><b>${f(m.annual)}</b></div>
      <div class="clBar" aria-hidden="true"><span style="width:${m.annual?a[4]:0}%"></span></div>
      <div class="clLegend"><span>Remaining <strong>${f(m.left)}</strong></span><span>${spend?'Avoided':'Freed'} <strong>${f(m.released)}</strong></span></div></div>
      <p class="clBottom">${spend?`<b>${usd(m.value)}</b> in potential avoided costs. Check which expenses could actually change and whether the solution has a cost.`:`<b>${usd(m.value)}</b> in potential capacity. Payroll only falls if the business actually spends less on labor.`}</p>`
  }
  function talk(a){
    const m=model(a,spend);
    if(m.annual===0)return 'That would mean no measurable '+(spend?'extra cost':'time spent')+' in this example. Is anything else getting held up?';
    if(!a[4])return 'If nothing changes here, how much does this affect your next decision?';
    return spend?`If that level of spend repeats, we’re looking at about ${usd(m.annual)} a year in extra costs. Does that sound right? How much of it could you realistically prevent?`:
    `It sounds like your team spends about ${n(m.monthly)} hours each month on this. Does that feel right? If you got ${n(m.released/12)} of those hours back, where would you put them?`
  }
  function setResults(){
    const a=values();
    const bad=a.findIndex((v,i)=>i<4&&(!spend||i!==3)&&!goodField(v,i));
    $('clPct').textContent=a[4]+'%';
    if(bad>=0){
      $('clError').hidden=false;
      $('clError').textContent='Enter '+(bad===0?'a whole number':'a number with up to two decimal places')+' from 0 to '+n(maxes()[bad])+' for '+fieldNames()[bad].toLowerCase()+'.';
      $('clResults').innerHTML='<p class="clBottom">Check the highlighted input to update the comparison.</p>';
      $('clSummary').hidden=true;$('clMath').hidden=true;return
    }
    $('clSummary').hidden=false;$('clMath').hidden=false;
    $('clError').hidden=true;
    $('clResults').innerHTML=totals(a);
    $('clLine').textContent='“'+talk(a)+'”';
    $('clSteps').innerHTML=math(a,spend).map(s=>`<div><span>${s[0]}</span><b>${s[1]} = ${answerText(s)}</b></div>`).join('')+'<p>Figures are rounded for display. Calculations use full precision and assume a consistent month across the year.</p>';
  }
  function dropdown(){
    return `<label class="clPicker">${icon(fcase(id).icon,19)}
      <select id="clCase" aria-label="Practice case">${[...new Set(cases.map(c=>c.group))].map(g=>'<optgroup label="'+g+'">'+cases.filter(c=>c.group===g).map(c=>'<option value="'+c.id+'" '+(c.id===id?'selected':'')+'>'+c.name+'</option>').join('')+'</optgroup>').join('')}</select>${icon('chev',16)}</label>`
  }
  function controls(){
    const t=def();
    return `<div class="clTools">${dropdown()}
       ${t[6]?`<div class="segments">${toggle('time','Staff time',!spend)}${toggle('spend','Extra spend',spend)}</div>`:''}
       ${quiz?button('mix',icon('shuffle',17)+'New case','inline'):button('default',icon('replay',16)+'Reset example','inline')}</div>`
  }
  function calculator(){
    const d=def();
    return `<div class="clGrid"><section class="card clInputs">
      <h2>What happens today?</h2>
      <p>${spend?'Use the extra cost per affected case. Exclude the cost you would pay anyway.':'Count the active time spent '+d[2]+'. Leave out time spent waiting.'}</p>
      <div class="clFields ${spend?'clMoney':''}">${field(0)}${field(1)}${field(2)}${spend?'':field(3)}</div>
      <p id="clError" role="alert" hidden></p>
      <label class="clReduction"><span>What share could you prevent?<output id="clPct" for="clRange"></output></span>
      <input type="range" id="clRange" min="0" max="100" step="1" value="${values()[4]}" aria-label="Assumed percent reduction">
      <span><small>0%</small><small>100%</small></span></label>
      </section><section class="clOutput" id="clResults" aria-label="Impact comparison" aria-live="polite"></section></div>
      <details class="clMath card" id="clMath"><summary>${icon('code',17)}Walk through the math ${icon('chev',18)}</summary><div id="clSteps"></div></details>
      <section class="clConversation"><h2>Put the numbers in context</h2>
      <div class="questions">${['am','vp'].map((r,i)=>`<article class="qcard"><h3>${avatar(r,32)}${roleName(r)}</h3><p>“${d[i+4]}”</p></article>`).join('')}</div>
      <div id="clSummary"><h3>${icon('chat',18)} Try saying it aloud</h3><p id="clLine"></p></div>
      <div class="buttonbar">${btn('case:'+id,'Explore case','outline')}${btn('play:'+id,icon('play',15)+'Practice case','lime')}</div></section>`
  }
  function fresh(a=values().every((v,i)=>i===4||goodField(v,i))?[...values()]:defaults(), order=null){
    const steps=math(a,spend);
    run={a,steps,order:order||steps.map((_,i)=>i),pos:0,misses:[],tried:false,answered:false};
  }
  function exercise(){
    if(!run)fresh();
    const r=run;
    if(r.pos===r.order.length){
      return `<div class="card clDone"><span class="miniicon">${icon('target',24)}</span><h2>Round complete</h2><p>${r.misses.length?'Practice these again. '+r.misses.map(i=>r.steps[i][0]).join(' · '):'You solved every step on the first try.'}</p>
        <p>Now check your interpretation with the VP of Finance.</p><blockquote>“${talk(r.a)}”</blockquote>
        <div class="buttonbar">${r.misses.length?button('retry','Retry missed steps','lime'):''}${button('mix','New case','dark')}${button('inspect','See the model','outline')}</div></div>`
    }
    const a=r.a, s=r.steps[r.order[r.pos]];
    const facts=[n(a[0]),a[1]+'%',spend?usd(a[2]):n(a[2]),usd(a[3])];
    return `<div class="clGrid clQuiz">
      <section class="clOutput"><div class="clClient">${avatar(fcase(id).speaker,42)}<div><h3>${roleName(fcase(id).speaker)}</h3><p>Fictional customer</p></div></div>
      <blockquote>“${fcase(id).quote}”</blockquote>
      <dl class="clFacts">${fieldNames().slice(0,spend?3:4).map((l,i)=>result(l,facts[i])).join('')}${result('Assumed reduction',a[4]+'%')}</dl></section>
      <section class="card clTest"><div class="clRound">Step ${r.pos+1} of ${r.order.length}<progress max="${r.order.length}" value="${r.pos+Number(r.answered)}"></progress></div>
      <h2>${s[0]}</h2><p>Use the customer’s numbers. Round the final answer to two decimal places if needed.</p>
      <form id="clForm"><label class="clInput"><input id="clAnswer" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="${s[0]}" required maxlength="32"><span>${s[3]}</span></label>
      <div class="buttonbar"><button class="lime" id="clCheck">Check answer</button>${button('show','Show answer','inline')}</div></form>
      <div id="clResponse" aria-live="polite"></div></section></div>
      <p class="clHint">${spend?'Count only the additional expense. Ignore implementation costs for this exercise.':'Labor value measures capacity. A team can recover hours without reducing payroll.'} Assume 12 identical months.</p>`
  }
  function paint(){
    main.innerHTML=`<div id="calcLab" class="wrap">
      <div class="pagetop"><div><h1>Impact calculator</h1><p class="intro">${quiz?'Work through a made up case without the calculator.':'These are example numbers. Change them to match what the customer told you.'}</p></div>
      <div class="segments">${toggle('model',icon('chart',17)+'Calculator',!quiz)}${toggle('quiz',icon('target',17)+'Practice math',quiz)}</div></div>
      ${controls()}<div class="lnRail"><b>Learn the reasoning</b>${learnLink('math',id,'See the worked example')}${learnLink('impact',id,'See the decision it affects')}</div>${quiz?exercise():evidence()+calculator()}</div>`;
    if(!quiz)setResults()
  }
  function choose(next){
    id=next;spend=!!def()[6];run=null;
  }
  function check(show=false){
    const r=run;
    if(!r||r.answered)return;
    const input=$('clAnswer'),i=r.order[r.pos],s=r.steps[i],raw=input.value.trim().replace(/^\$\s*/,'');
    const valid=/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$|^\.\d+$/.test(raw);
    const value=Number(raw.replaceAll(',',''));
    if(!show&&!valid){
      $('clResponse').textContent='Enter a number such as 25 or 12.50.';input.focus();return
    }
    const ok=!show&&Math.abs(value-s[2])<=0.0050000001;
    if(!ok&&!r.misses.includes(i))r.misses.push(i);
    if(!ok&&!show){
      $('clResponse').innerHTML=`<strong>Try that step again</strong><p>${s[4]}</p>`;
      input.focus();input.select();return
    }
    r.answered=true;input.disabled=true;
    $('clForm').querySelector('.buttonbar').hidden=true;
    $('calcLab').querySelector('progress').value=r.pos+1;
    $('clResponse').innerHTML=`<h3>${ok?'Correct':'Worked answer'}</h3><strong>${s[1]} = ${answerText(s)}</strong><p>${s[4]}</p>${button('next',r.pos+1===r.order.length?'Review round':'Next step','dark')}`;
    $('clResponse').querySelector('button').focus({preventScroll:true});
    $('clResponse').scrollIntoView({block:'nearest'})
  }
  document.addEventListener('input',e=>{
    const el=e.target;if(!el.closest('#calcLab')||quiz)return;
    const i=el.id==='clRange'?4:Number(el.dataset.n);
    if(!Number.isInteger(i))return;
    run=null;const v=el.valueAsNumber;values()[i]=v;
    if(i<4)el.setAttribute('aria-invalid',String(!goodField(v,i)));
    setResults()
  });
  document.addEventListener('change',e=>{
    if(e.target.id!=='clCase')return;
    menus.pick(e.target,()=>{choose(e.target.value);paint();menus.back($('clCase'))})
  });
  document.addEventListener('submit',e=>{
    if(e.target.id==='clForm'){e.preventDefault();check()}
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('#calcLab [data-calc]');if(!b)return;
    const a=b.dataset.calc;
    if(a==='show'){check(true);return}
    if(a==='model'||a==='quiz')quiz=a==='quiz';
    if(a==='default'){delete drafts[key()];run=null}
    if(a==='time'||a==='spend'){if(spend!==(a==='spend'))run=null;spend=a==='spend'}
    if(a==='mix')choose(random(cases.filter(c=>c.id!==id)).id);
    if(a==='retry')fresh(run.a,run.misses);
    if(a==='next'){run.pos++;run.answered=false}
    if(a==='inspect'){quiz=false;drafts[key()]=[...run.a]}
    paint();
    if(a==='next'&&$('clAnswer'))$('clAnswer').focus({preventScroll:true});
    if(a==='mix'||a==='inspect'||a==='retry'||a==='quiz'||a==='model')main.scrollTop=0;
  });
  return {topic:()=>id,render(next){
    if(examples[next]||!id){choose(examples[next]?next:current.id);quiz=false}
    paint()
  }}
})();
