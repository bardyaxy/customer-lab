const fs=require('node:fs'),assert=require('node:assert/strict');
const index=fs.readFileSync('dist/index.html','utf8');
const src=Array.from(index.matchAll(/script defer src="([a-z]+\.js)"/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n');
const mock=`const location={hash:''},noop=()=>{},listeners={},els={},el=()=>({style:{},innerText:'',dataset:{},addEventListener:noop,querySelectorAll:()=>[],querySelector:q=>q==='.dbody'?{}:null,focus:noop,classList:{contains:noop,add:noop,remove:noop,toggle:noop},scrollIntoView:noop,showModal:noop,close:noop});
const document={body:el(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>['fdFeed','simMic','fdMic','svFeed','simText'].includes(id)?null:els[id]??=el(),querySelectorAll:()=>[]};
const window={addEventListener:noop,scrollTo:noop},localStorage={getItem:noop,setItem:noop},setInterval=noop,ResizeObserver=class {observe(){}};`;
const run=()=>{
   const click=guide=>{
    const button={dataset:{guide},closest:q=>q==='[data-guide]'?button:null};
    for(const f of listeners.click)f({target:button})
   };
   const G=guidedCourse,D=discoveryRoom;
   G.start('media',2);
   const f=G.context().c,turns=[];
   for(const k of D.order.slice(0,6)){const [role,prompt]=D.line(f,k);turns.push(D.answer(f,turns,prompt,role,k))}
   const sets=[
    ['good',[
     'Had you only seen $300 left would you have still approved that shoot?',
     'If the report had been accurate, would you still have approved the $900 photo shoot?',
     'Would you still have approved the shoot with only $300 remaining?',
     'With only $300 left, would you still approve the shoot?',
     'If only $300 remained, would you have cut the scope or pushed it back?',
     'If the ad spend had been visible, how would it have affected the shoot?',
     'How did that $3,500 number influence the shoot?',
     'Did the bad numbers change your decision?',
     'If you knew there was only $300 left, would the $900 approval have gone ahead?',
     'What would Marketing have done with the right balance?',
     'Would a $300 edit have met your needs?',
     'Would you have chosen the cheaper edit?',
     'What would you have spent if the report had shown the correct amount?',
     'Would the shoot have gone ahead anyway?',
     'If finance saw $300, what would you have approved?',
     'What would you do with only $300 of headroom?',
     'Did that error impact which work you chose to move forward?',
    ]],
    ['bad',[
      'What happened?',
      'Tell me more.',
      'What if it was different?',
      'What would you have done differently?',
      'If you had seen more alerts would you still have approved the shoot?',
      'How did the failed sync impact the budget?',
      'If NetSuite rejected the charge, what would you have done differently?',
      'What impact did the $3200 loss have on the business?',
      'What did that $3,200 in lost profit mean for next quarter?',
      'What decision would you have made if you had invested in crypto?',
      'What would you have done differently if you had a pet dog?',
      'If you had seen the $3,500 remaining, would you have approved the shoot?',
      'If you had seen the $3000 left, what would you have done differently?',
      'What if you had used Ramp instead?',
      'What would have changed if you turned on approval alerts?',
      'How did the Netsuite sync failure change your plans?',
      'So we can save you $3200, right?',
      'Why not just buy more Ramp?',
      'What was your decision?',
      'What did this mean for payroll?',
      'If $3,200 in profit was lost, what would you have done differently?',
    ]]
   ];
   for (let [label,arr]of sets){

    for(let q of arr){
     click('own');$('clCustom').value=q;click('send');
     let free=G.state().free,t=D.answer(f,turns,q,'vp');
     assert.equal(free.good,label==='good',q+' in guided practice');assert.equal(t.gained==='impact',label==='good',q+' in longer conversation');click('retry')
    }
   }
   const notes=[
    'Can we have Finance meet Tuesday and review the travel budget?',
    'How about Marketing and Accounting meet on Tuesday to review the original report and compare it with the April 11 transaction?',
    'Can we meet Tuesday with Accounting to review the campaign budget report?',
    'Tuesday finance try ad',
    'Can Marketing review the $3,200 ad charge posted on April 11?',
    'Can Finance and Marketing compare the April 11 charge against what was visible on April 19?',
    'Could we confirm the April 19 approval with Finance?',
    'Can we meet with Marketing next Tuesday to compare what you saw on April 19 to the original charge?',
    'Can Accounting and Marketing compare the ad charge and the budget report this Friday?',
    'Can Accounting and Marketing review your campaign data Friday to confirm the lost $3,200?'
   ];
   notes.forEach((q,i)=>assert.equal(D.closing(f,q).ok,[1,2,7,8].includes(i),q));
   console.log('Verified campaign coaching on 38 custom questions in both practice formats and 10 closing proposals.')
};
new Function('assert',mock+src+'\n('+run.toString()+')()')(assert)
