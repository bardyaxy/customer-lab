/* Reverse drills. Every clue uses a fictional case from the shared Explorer. */
const renderReverse = (() => {
  const modes = [
    ['tools','Tool','Problem','Work backward from a capability.'],
    ['people','Problem','Stakeholder','Find the person closest to the work.'],
    ['target','Stakeholder','Metric','Choose a measure they can own.'],
    ['chart','Metric','Impact','Trace a number to a business decision.'],
    ['chat','Impact','Question','Test a consequence without leading.'],
    ['search','Customer clue','Cause','Separate evidence from assumptions.']
  ];
  // Each scenario pairs its operational owner and measure with a plausible consequence.
  // Neighbors supply deliberately close alternatives. Discovery questions have their own distractors.
  const cards = {
    receipts: [
      'emp','Find the proof of purchase in the inbox used at checkout.',
      'Time a cardholder spends looking for missing receipts',
      'Reps lose selling time while Accounting waits for evidence.',
      'What did the rep have to put aside the last time you needed a receipt?',
      'Would a stricter receipt policy save your team time?',
      'What limits have you set on the rep’s card?',
      'The receipt stayed in the purchaser’s inbox.',
      'repay rules coding entry'
    ],
    coding: [
      'am','Reassign event charges that landed in the wrong department before posting.',
      'Department corrections per close',
      'The wrong campaign could lose funding when department totals shift.',
      'When you corrected those department totals, what budget decisions changed, if any?',
      'Which campaign should we remove from the budget?',
      'Are all receipts coming in on time?',
      'The department on the original transaction was wrong.',
      'sync cutoff visibility receipts'
    ],
    sync: [
      'it','Check what changed in the connection when a department code was retired.',
      'Failed postings after system changes and time to restore the connection',
      'Finance may have to maintain a second report until the ledger is complete.',
      'What did you have to do differently to produce the last report?',
      'Would switching systems eliminate all of your rework?',
      'Do you approve new departments before creating them?',
      'The connection still sent a value the destination no longer accepted.',
      'coding cutoff visibility entry'
    ],
    cutoff: [
      'ctrl','Sign off that last month’s costs are recorded in the correct period.',
      'Expenses corrected after the wrong accounting period was reported',
      'A launch can appear more profitable because its costs landed a month late.',
      'What changed in your read of the launch once the costs came through?',
      'How much profit did the late posting destroy?',
      'Do you approve all events in advance?',
      'The cost was incurred before close but had yet to reach the books.',
      'coding sync receipts approvals'
    ],
    close: [
      'am','Manage the team working through the weekend while awaiting final review.',
      'Overtime hours during close while staff await signoff',
      'The team can meet its deadline while losing capacity for other work.',
      'What did the team have to set aside to hit the deadline?',
      'How many people are you going to hire to avoid this?',
      'Did you authorize the expense categories before close?',
      'One unavailable approver had no authorized backup.',
      'receipts coding sync approvals'
    ],
    rules: [
      'sales','Apply the per person rule when reviewing a field rep’s client dinner.',
      'Meal approvals returned for a second policy review',
      'Managers may spend more time defending routine expenses.',
      'What happens on your team when Accounting sends back a meal approval?',
      'Should we reject every dinner above the usual amount?',
      'Which ledger account holds client meals?',
      'Reviewers applied the written meal limit inconsistently.',
      'receipts overspend repay travel'
    ],
    overspend: [
      'mkt','Decide which campaign to scale back after an ad vendor exceeds its cap.',
      'Advertising spend above the approved campaign budget',
      'A planned launch may need to give up budget to cover an earlier overage.',
      'What did you have to reconsider when that charge went through?',
      'Will you cut the next launch to pay for this?',
      'How do you submit a receipt for a digital ad?',
      'The campaign had a budget, but the shared card allowed a larger charge.',
      'commit visibility coding renewal'
    ],
    repay: [
      'rep','Explain what it was like to carry sample costs on a personal card.',
      'Days a rep waits for repayment after a personal purchase',
      'Employees may delay field visits rather than cover another expense.',
      'What happens to the next sample run while the last claim is open?',
      'Should we raise your company card limit?',
      'Would a daily reminder make everyone submit receipts faster?',
      'The claim sat in an inbox before it reached the manager.',
      'receipts rules approvals travel'
    ],
    commit: [
      'buyer','Coordinate the purchase request while the agency’s terms are still negotiable.',
      'Share of purchases reviewed before signature',
      'Teams may lose leverage over price and scope by waiting until a bill arrives.',
      'What was the last day you could’ve changed that project?',
      'How fast did the agency get paid after sending the bill?',
      'Would adding a second payment approver fix that?',
      'Marketing signed the proposal before Finance could review it.',
      'approvals overspend renewal visibility'
    ],
    approvals: [
      'ap','Find the reviewer who can release a supplier bill after delivery is confirmed.',
      'Time between receiving a supplier bill and approving it',
      'A supplier may hold back the next shipment until the overdue bill is paid.',
      'How did the timing of that payment affect the next delivery?',
      'Should we offer every vendor shorter terms?',
      'Did the buyer negotiate a volume discount?',
      'The bill lacked a clear approver despite an authorized purchase.',
      'delivery entry funding commit collections repay sync'
    ],
    delivery: [
      'wh','Verify the quantity that arrived on the warehouse floor.',
      'Time to confirm a partial delivery against the original order',
      'The company could pay for missing stock or hold up a valid payment.',
      'How did you decide what was safe to pay while the quantities differed?',
      'Could we switch to a faster payment method?',
      'Should we just pay every invoice with a valid order number?',
      'The bill covered the whole order, but only part had arrived.',
      'approvals entry funding collections'
    ],
    renewal: [
      'legal','Interpret the notice clause in the signed software agreement.',
      'Contracts reviewed for cancellation terms before the notice deadline',
      'The company may be obligated to pay for a tool it intended to cancel.',
      'What options did you still have when you discovered the renewal?',
      'Can we just block the next card payment?',
      'Which department paid the last software invoice?',
      'Nobody tracked the notice date separately from the billing date.',
      'commit overspend approvals visibility'
    ],
    travel: [
      'sales','Review a field rep’s hotel exception and authorize the team’s next trip.',
      'Trips requiring an exception after the traveler returns',
      'More of the travel budget may be consumed before managers can intervene.',
      'When the room was already paid for, what could you still change?',
      'Can we require another receipt at checkout?',
      'How much money would you save by banning hotels over the cap?',
      'The booking happened outside the channel showing the limit.',
      'rules overspend repay receipts'
    ],
    visibility: [
      'vp','Decide whether to shift funds between departments when leaders request updated totals.',
      'Time budget owners wait for Finance to confirm available funds',
      'A time sensitive campaign could wait for a report even with accurate data.',
      'What happened to the last campaign while Marketing waited for that number?',
      'Would you like a new spreadsheet every morning?',
      'Who approved the original card limit?',
      'Department leads couldn’t access the view Finance already used.',
      'coding sync overspend commit'
    ],
    collections: [
      'ar','Link a customer deposit to the invoices it covers before sending reminders.',
      'Customer payments still unmatched to open invoices',
      'Finance may count cash already received as future collections.',
      'How does the forecast change when that deposit gets matched?',
      'Would more reminders make customers pay on time?',
      'Should we change the supplier approval chain?',
      'The customer paid, but one deposit had not been allocated to its invoices.',
      'approvals funding sync entry'
    ],
    funding: [
      'treas','Confirm that cash reaches the payment account before the bill run.',
      'Payment runs delayed while the funding transfer is pending',
      'Approved bills may need rescheduling even when the company has enough cash overall.',
      'What did AP have to reschedule the last time funds arrived late?',
      'Would approving invoices earlier solve the cash timing problem?',
      'What payment terms do you offer wholesale customers?',
      'A predictable transfer depended on someone manually initiating it.',
      'approvals collections entry delivery'
    ],
    entry: [
      'ap','Enter the line items on an incoming supplier invoice.',
      'Minutes of data entry per supplier bill as volume grows',
      'The team may have to choose between extra staff and less time for margin analysis.',
      'If invoice volume grows again, which work gets squeezed first?',
      'How many more people should we budget for next quarter?',
      'What bank do you use when paying suppliers?',
      'AP retyped the invoice before the fast approval step.',
      'approvals delivery sync funding collections repay'
    ]
  };
  const cb = (id, label, cls='', other='') =>
    `<button type="button" data-reverse="${id}" class="${cls}" ${other}>${label}</button>`;
  const mix = a => {
    const b = [...a];
    for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
    return b;
  };
  const bank = cases.filter(c=>cards[c.id]);
  const key = (m,c) => m+':'+c.id;
  const title = m => modes[m][1]+' to '+modes[m][2].toLowerCase();
  const weakItems = () => Object.entries(memory.reverse?.records || {}).filter(([k,r])=>r.miss && cards[k.split(':')[1]] && modes[k.split(':')[0]]).sort((a,b)=>b[1].miss-a[1].miss);
  const data = k => memory.reverse?.records?.[k];
  function roundFor(mode) {
    if (mode==='weak') return mix(weakItems().slice(0,6)).map(([k])=>k);
    const order = mode==='mix'?mix(modes.map((_,i)=>i)):Array(6).fill(Number(mode));
    const used = new Set();
    return order.map(m=>{
      const priorities = mix(bank.filter(c=>!used.has(c.id)));
      const weight = c => {
        const r = data(key(m,c));
        return r?.miss ? -r.miss : (r?.seen || 0);
      };
      priorities.sort((a,b)=>weight(a)-weight(b));
      const c = priorities[0];
      used.add(c.id);
      return key(m,c);
    });
  }
  function make(k){
    const [idx,id]=k.split(':'),m=Number(idx),c=fcase(id);
    const [r,task,kpi,effect,ask,wrong1,wrong2,cause,near]=cards[id];
    const others=mix(near.split(' ').map(fcase));
    let label,clue,askFor,opts,reason,face;
    const speaker = x => avatar(x,44);
    const badge = i => '<span class="rvIcon">'+icon(i,24)+'</span>';
    function fromOtherCases(text,explain,valid=()=>true){
      return [c,...others.filter(valid).slice(0,2)].map((x,i)=>({text:text(x),wrong:i?explain(x):'',correct:i===0}));
    }
    switch (m) {
      case 0:
        label=c.tool==='current'?'Process review':'Ramp capability';
        face=badge(tools[c.tool][1]);clue=toolName(c.tool);
        askFor=c.tool==='current'?'Which situation calls for a backup reviewer before adding software?':'Which issue best fits this tool as a first step?';
        opts=fromOtherCases(x=>x.desc,x=>x.tool==='current'?x.action:('For that issue, investigate '+toolName(x.tool)+' first.'),x=>!allTools(x).includes(c.tool)&&!allTools(c).includes(x.tool));
        reason=c.action+' '+c.why;
        break;
      case 1:
        label=c.name;face=badge(c.icon);clue=task;
        askFor='Who is closest to this specific task?';
        opts=mix(allRoles(c).filter(x=>x!==r)).slice(0,2).concat(r).map(x=>({text:roleName(x),correct:x===r,wrong:roleName(x)+' · '+allImp(c)[x],person:x}));
        reason=roleName(r)+' · '+roles[r][1]+'. '+roles[r][2]+' '+allImp(c)[r];
        break;
      case 2:
        label=roleName(r);face=speaker(r);clue=task;
        askFor='Which metric would best show this person’s progress here?';
        opts=fromOtherCases(x=>cards[x.id][2],x=>'That metric tracks '+x.name.toLowerCase()+'.');
        reason='Measure this work directly. '+allImp(c)[r]+' '+effect;
        break;
      case 3:
        label='A metric worth investigating';face=badge('chart');clue=kpi;
        askFor='What business consequence should you test first?';
        opts=fromOtherCases(x=>cards[x.id][3],x=>'That risk is more directly linked to '+x.name.toLowerCase()+'.');
        reason=c.desc+' Ask the customer to confirm the link. “'+ask+'”';
        break;
      case 4:
        label='Possible business impact';face=badge('chat');clue=effect;
        askFor='Which question tests this impact without leading the customer?';
        opts=[ask,wrong1,wrong2].map((s,i)=>({text:s,correct:!i}));
        reason='Trace the decision or work at risk before offering a fix. A useful measure is '+kpi.charAt(0).toLowerCase()+kpi.slice(1)+'.';
        break;
      case 5:
        label=roleName(c.speaker);face=speaker(c.speaker);
        clue='“'+(id==='visibility'?c.answer:id==='close'?c.answer:c.reply)+'”';
        askFor='Which cause does the evidence support?';
        opts=fromOtherCases(x=>cards[x.id][7],x=>'That would point to '+x.name.toLowerCase()+'.');
        reason=c.why;
        break;
    }
    return {k,m,c,label,face,clue,askFor,choices:mix(opts),reason,answer:opts.find(o=>o.correct).text,chosen:null,revealed:false};
  }

  let game=null;
  function choose(mode,items){
    const keys=items || roundFor(mode);
    if(!keys.length)return;
    game={mode,deck:keys.map(make),pos:0};
  }
  function launcher(){
    const n=weakItems().length;
    return `<section class="rvStart">
      <div class="rvHero">
        <div class="rvTitle"><span class="rvMark">${icon('shuffle',24)}</span><h2>Mix all six directions</h2></div>
        <p>Start with a tool, a person or a clue. Work out what comes next. Each round favors links you missed or haven’t tried.</p>
        <div class="rvActions">${cb('go:mix',icon('play',14)+'Play 6 questions','lime')}
          ${n?cb('go:weak',icon('replay',17)+'Retry misses ('+n+')','rvGhost'):''}
        </div>
      </div>
      <h3 class="rvLine">Focus on one direction</h3>
      <div class="rvGrid">${modes.map(([ic,left,right,desc],i)=>{
        const records=bank.map(c=>data(key(i,c))).filter(Boolean);
        const missed=records.filter(r=>r.miss).length;
        return cb('go:'+i,`<span class="rvTileTitle"><span class="rvIcon">${icon(ic,20)}</span>${left} to ${right.toLowerCase()}</span><span class="rvDesc">${desc}</span>
         <span class="rvStats"><span>${records.length} of ${bank.length} tried</span>${missed?'<strong>'+missed+' to revisit</strong>':''}</span>
         <span class="rvMeter" aria-hidden="true"><i style="width:${(records.length-missed)/bank.length*100}%"></i><b style="width:${missed/bank.length*100}%"></b></span>`,'rvTile')
      }).join('')}</div>
      <p class="caption">Six questions a round. The ones you miss come back until you get them.</p>
    </section>`;
  }
  function header(round){
    const {deck,pos}=round,answered=deck.filter(q=>q.chosen!==null);
    return `<div class="rvBar">${cb('menu',icon('panel',17)+'Directions','inline')}<span>${pos+1} of ${deck.length}</span>
       ${cb('recall','<span class="switch"></span>Think first','recall','role="switch" aria-checked="'+!!memory.recall+'" title="Hide options until you answer aloud"')}
     </div><div class="rvTrack" aria-label="${answered.length} of ${deck.length} answered">${deck.map((q,i)=>'<span class="'+(q.chosen!==null?q.choices[q.chosen].correct?'ok':'oops':i===pos?'here':'')+'"></span>').join('')}</div>`;
  }
  function question(round){
    const {deck,pos}=round,q=deck[pos],choice=q.choices[q.chosen],hide=memory.recall&&!q.revealed&&!choice;
    return header(round)+`<section class="card rvQuiz">
      <div class="rvClue"><div class="rvTitle">${q.face}<div><span class="eyebrow">${title(q.m)}</span><h3>${q.label}</h3></div></div><p>${q.clue}</p></div>
      <div class="rvBody"><h2 tabindex="-1">${q.askFor}</h2>
      ${hide?'<p>Say your answer aloud, then compare it with the choices.</p>'+cb('reveal','Show choices','dark'):'<div class="rvChoices">'+q.choices.map((o,i)=>{
        const picked=i===q.chosen,flag=choice?(o.correct?'ok':picked?'oops':''):'';
        return cb('answer:'+i,'<span class="rvKey">'+String.fromCharCode(i+65)+'</span>'+(o.person?avatar(o.person,32):'')+'<span>'+o.text+'</span>'+(flag?icon(flag==='ok'?'check':'close',18):''),'rvChoice '+flag,choice?'disabled':'');
      }).join('')+'</div>'}
      </div>
      ${choice?`<div class="rvFeedback ${choice.correct?'':'rvMiss'}" role="status"><h3>${choice.correct?'That’s the connection':'Best fit · '+q.answer}</h3>
        <p>${!choice.correct&&choice.wrong?choice.wrong+' ':''}${q.reason}</p>
        <div class="rvActions">${cb('next',pos+1===deck.length?'See recap':'Next question','lime')}${btn('case:'+q.c.id,'Explore case','inline')}</div></div>`:''}
     </section>`;
  }
  function recap(round){
    const {deck}=round,misses=deck.filter(q=>!q.choices[q.chosen].correct);
    return `<section class="rvRecap card"><div class="rvTitle"><span class="rvIcon">${icon(misses.length?'target':'check',24)}</span><h2>${deck.length-misses.length} of ${deck.length} correct</h2></div>
      <p>${misses.length?'Retry the connections you missed. A correct answer removes that item from your retry list.':'Next, say how you would test one of these connections on a call.'}</p>
      <div class="rvActions">${misses.length?cb('retry',icon('replay',17)+'Retry '+misses.length+' missed','lime'):cb('go:mix','New mixed round','lime')}${cb('menu','All directions','outline')}</div>
      <h3 class="rvLine">Round recap</h3>
      ${[...misses,...deck.filter(q=>q.choices[q.chosen].correct)].map(q=>`<details><summary><span class="rvStatus ${q.choices[q.chosen].correct?'ok':'oops'}">${q.choices[q.chosen].correct?'Correct':'Revisit'}</span><span>${q.c.name}<small>${title(q.m)}</small></span>${icon('chev',16)}</summary>
        <p>${q.clue}</p>${!q.choices[q.chosen].correct?'<p><strong>Your pick</strong> · '+q.choices[q.chosen].text+'</p>':''}
        <p><strong>Best fit</strong> · ${q.answer}</p><p>${q.reason}</p>${btn('case:'+q.c.id,'Explore case','inline')}</details>`).join('')}
    </section>`;
  }
  function render(){
    const box=document.getElementById('reverse');
    if(!box)return;
    if(game&&game.records!==memory.reverse?.records)game=null;
    box.innerHTML=!game?launcher():game.pos===game.deck.length?recap(game):question(game);
  }
  function handle(action){
    const [a,k]=action.split(':'),q=game?.deck[game.pos];
    if(a==='go')choose(k);
    else if(a==='menu')game=null;
    else if(a==='retry'&&game)choose(game.mode,mix(game.deck.filter(w=>!w.choices[w.chosen].correct).map(w=>w.k)));
    else if(a==='recall'&&q){memory.recall=!memory.recall;q.revealed=false;persist()}
    else if(a==='reveal'&&q)q.revealed=true;
    else if(a==='answer'&&q&&q.chosen===null&&q.choices[Number(k)]){
      q.chosen=Number(k);
      const good=q.choices[q.chosen].correct;
      memory.total++;if(good)memory.correct++;
      memory.reverse??={};memory.reverse.records??={};
      const row=memory.reverse.records[q.k]??={seen:0,miss:0};
      row.seen++;row.miss=good?0:row.miss+1;persist();
    }else if(a==='next'&&q&&q.chosen!==null)game.pos++;
    else return;
    if(game)game.records=memory.reverse?.records;
    render();
    const box=document.getElementById('reverse');
    if(a==='answer'){
      const f=box.querySelector('.rvFeedback');
      f?.querySelector('button')?.focus({preventScroll:true});
      f?.scrollIntoView({block:'nearest',behavior:'instant'});
    }else if(a==='reveal'){
      box.querySelector('.rvChoice')?.focus({preventScroll:true});
      box.querySelector('.rvChoices')?.scrollIntoView({block:'nearest',behavior:'instant'});
    }else if(a!=='recall'){
      jump();
      box.querySelector('h2[tabindex]')?.focus({preventScroll:true});
    }
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('#reverse [data-reverse]');
    if(el&&!el.disabled)handle(el.dataset.reverse);
  });
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.defaultPrevented||document.querySelector('dialog[open]')||!document.getElementById('reverse')||e.target.closest('input,textarea,[contenteditable]'))return;
    const q=game?.deck[game.pos];
    if(!q)return;
    const index='abc'.indexOf(e.key.toLowerCase());
    if(index>=0&&e.key.length===1&&q.chosen===null&&(!memory.recall||q.revealed)){
      e.preventDefault();handle('answer:'+index)
    }
  });
  return render;
})();
