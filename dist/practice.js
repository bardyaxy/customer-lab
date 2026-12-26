function shuffle(a){let x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
const ids=cases.map(c=>c.id);
const remaining=()=>ids.filter(x=>!memory.done.includes(x));
function start(id=null,selection=ids,kind='call',scope='All cases'){
 reverseMode=false;
 const pool=selection.filter(x=>fcase(x));if(!pool.length)return;
 const order=shuffle(pool.filter(x=>x!==id));
 if(id)order.unshift(id);
 drill={pool,order,kind,scope,pos:0,step:0,missed:false,errors:[],revealed:false,picked:null,options:null,match:Math.floor(Math.random()*3)};
 view='practice';render()
}
function nextCase(){
 const d=drill;
 if(d.pos+1>=d.order.length){d.finished=true;practice();jump();return}
 d.pos++;d.step=0;d.missed=false;d.errors=[];d.revealed=false;d.picked=null;d.options=null;d.match=(d.match+1)%3;practice();jump()
}
const caseFor=d=>fcase(d.order[d.pos]);
function createQuestion(d,c){
 if(d.kind==='quick'){
 const r=random(Object.keys(c.impact)),rel=cases.filter(a=>a.id!==c.id&&a.tool!==c.tool&&!c.related.includes(a.tool)&&!a.related.includes(c.tool));
 const z=shuffle(rel).slice(0,2);
 if(d.match===0)return {top:c.name,clue:c.impact[r],prompt:'Whose perspective is this?',right:roleName(r),wrong:Object.keys(c.impact).filter(x=>x!==r).map(roleName),why:roleName(r)+' · '+roles[r][1]+'. '+roles[r][2],hint:'Match the impact to a role.'};
 if(d.match===1)return {top:c.name,clue:c.action,prompt:'Which area fits this action best?',right:toolName(c.tool),wrong:uniq(shuffle(rel.map(x=>toolName(x.tool)))).slice(0,2),why:c.why,hint:'Pick a tool or keep the current workflow.'};
 return {top:roleName(c.speaker),clue:'“'+c.reply+'”',prompt:'Which problem is this a clue for?',right:c.name,wrong:z.map(x=>x.name),why:c.desc+' '+c.action,hint:'Identify what is going wrong.'};
 }
 if(d.step===0)return {prompt:'What would you ask next?',right:c.ask,wrong:c.wrongQ,why:coaching[c.id][0],hint:'Say your question aloud, then choose the closest option.'};
 if(d.step===1){
 return {prompt:'How would you bring in the '+roleName(c.other)+'?',right:c.bridge,wrong:coaching[c.id].slice(1,3),why:coaching[c.id][3],hint:'Stay with the same problem and change perspective.'}
 }
 return {prompt:'What would you test first?',right:c.action,wrong:c.wrongA,why:c.why,hint:'Use what both people told you. A new product is optional.'}
}
function getOptions(d,c){
 if(d.options)return d.options;
 const q=createQuestion(d,c);q.choices=shuffle([q.right,...q.wrong]);d.options=q;return q;
}
function bubble(r,s){return `<article class="bubble">${avatar(r,46)}<div><h3>${roleName(r)}</h3><p>“${s}”</p></div></article>`}
function practice(){
 const switches=(currentMode)=>`<div class="segments modes">${[['call','chat','Practice call'],['quick','game','Quick match'],['reverse','shuffle','Reverse drills']].map(([v,i,l])=>btn('kind:'+v,icon(i,17)+l,v===currentMode?'selected':'')).join('')}</div>`;
 if(reverseMode){main.innerHTML=`<div class="wrap practice"><div class="pagetop"><h1>Drills</h1>${switches('reverse')}</div><div id="reverse"></div></div>`;renderReverse();return}
 if(!drill){start(null,remaining().length?remaining():ids,'call',remaining().length===ids.length||!remaining().length?'All cases':'Unfinished calls');return}
 const d=drill,c=caseFor(d),quick=d.kind==='quick',s=d.step,answered=d.picked!==null;
 let html=`<div class="wrap practice"><div class="pagetop"><h1>Drills</h1>${switches(d.kind)}</div><div class="practicebar row spread"><span>${d.scope} · ${d.pos+1} of ${d.order.length}</span><div class="row">${!d.finished&&s<3?btn('recall','<span class="switch"></span>Think first','recall','role="switch" aria-checked="'+!!memory.recall+'" title="Hide choices until you answer aloud"'):''}${bookmark(c)}${!d.finished&&s<3?btn('skip','Skip','inline'):''}</div></div>`;
 if(d.finished){
 html+=`<div class="finish card">${icon('check',36)}<h2>End of this set</h2><p>${d.order.filter(x=>memory.misses.includes(x)).length} cases in this set still need review. ${d.order.filter(x=>d.skips?.includes(x)).length} skipped.</p><div class="buttonbar">${btn('retry','Play this set again','dark')}${btn('new','Mix all cases','outline')}${btn('nav:review','Review','outline')}</div></div>`
 } else if(s===3){
 html+=`<article class="card recap"><div class="row">${icon('target',24)}<h2>${c.name}</h2></div>
 <p class="feedbackText">${d.missed?'Added to review. Replay this call to clear it.':'You followed the issue from cause to impact.'}</p>${d.errors.length?'<div class="corrections">'+d.errors.map(n=>'<h3>'+['Follow up','Switch roles','Choose a move'][n]+'</h3><p>'+[coaching[c.id][0],coaching[c.id][3],c.action][n]+'</p>').join('')+'</div>':''}<div class="note"><div><h3>Try closing out loud</h3><p>Propose one test, name the owner and agree on a time.</p><details><summary>Show an example</summary><p>“${c.close}”</p></details></div></div>
 <h3>Measure the change</h3><p>${c.measure}</p><h3>${toolName(c.tool)}</h3><p>${c.why}</p>
 <div class="buttonbar">${btn('nextcase',d.pos===d.order.length-1?'Finish set':'Next case','lime')}${btn('case:'+c.id,'Explore case','outline')}</div></article>`
 }else{
 const q=getOptions(d,c);
 const good=q.choices[d.picked]===q.right;
 html+=`<div class="practiceCard card">${quick?`<div class="clue"><h3>${q.top}</h3><p>${q.clue}</p></div>`:`<div class="steps">${['Follow up','Switch roles','Choose a move'].map((l,i)=>`<span class="${s>=i?'current':''}">${l}</span>`).join('')}</div>
 <div class="situation">${s===0?bubble(c.speaker,c.quote):s===1?'<div class="earlier">Follow up • “'+c.ask+'”</div>'+bubble(c.speaker,c.reply):bubble(c.speaker,c.reply)+bubble(c.other,c.answer)}</div>`}
 <div class="quiz"><h2>${q.prompt}</h2><p class="hint">${memory.recall&&!answered&&!d.revealed?'Answer aloud before revealing your options.':q.hint}</p>
 ${memory.recall&&!answered&&!d.revealed?btn('revealOptions','Show choices','dark revealOptions'):''}
 <div class="answers" ${memory.recall&&!d.revealed&&!answered?'hidden':''}>${q.choices.map((a,i)=>btn('pick:'+i,'<span>'+String.fromCharCode(i+65)+'</span><div>'+a+'</div>'+(answered&&a===q.right?icon('check'):answered&&d.picked===i?icon('close'):''),'answer '+(answered?(a===q.right?'right':i===d.picked?'wrong':''):''),answered?'disabled':'')).join('')}</div></div>
 ${answered?`<div class="feedback" id="feedback" role="status"><h3>${good?'Good choice':quick?'Check the highlighted answer':'A stronger choice is highlighted'}</h3><p>${q.why}</p>${!quick&&s<2?bubble(s===0?c.speaker:c.other,s===0?c.reply:c.answer):''}
 <div class="buttonbar">${btn(quick?'nextcase':'step',quick?d.pos===d.order.length-1?'Finish set':'Next question':s===0?'Bring in the other role':s===1?'Choose a move':'Practice the close','lime')}${quick?btn('case:'+c.id,'Explore case','outline'):''}</div></div>`:''}
 </div><p class="caption">${quick?'One question per case':'Made up customers and numbers'}</p>`
 }
 main.innerHTML=html+'</div>'
}
function pick(i){
 const d=drill,c=caseFor(d);if(d.picked!==null)return;
 d.picked=i;const q=d.options,good=q.choices[i]===q.right;
 memory.total++;
 if(good)memory.correct++;
 else{d.missed=true;d.errors.push(d.step);memory.misses=uniq([c.id,...memory.misses])}
 if(d.kind==='call'&&d.step===2){
 memory.done=uniq([...memory.done,c.id]);
 if(!d.missed)memory.misses=memory.misses.filter(k=>k!==c.id)
 }
 persist();head();practice();
 const fb=$('feedback');if(fb&&fb.getBoundingClientRect().bottom>window.innerHeight)fb.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function review(){
 const saved=reviewPane==='saved',history=reviewPane==='history',pool=memory[reviewPane]||[];
 const historyHtml=(memory.history||[]).length?`<p class="hint">Recent simulations in this browser. Only the outcome and practice topics are saved.</p><div class="casegrid">${memory.history.map(h=>`<article class="card hist"><h3>${fcase(h.id).name}</h3><p>${h.steps} turns · ${h.cause?'Cause matched':'Retry diagnosis'} · ${h.fit?'Action matched':'Retry action'}</p><p>${h.gaps.length?'Practice '+h.gaps.join(', ').toLowerCase()+'.':'All checkpoints covered.'}</p><div>${btn('svretry:'+h.id,icon('replay',16)+'Retry','dark')}${btn('org:'+h.id,'Team impact','inline')}</div></article>`).join('')}</div>`:`<div class="empty"><h2>No simulations yet</h2><p>Finish a case in the Discovery room to see its debrief topics here.</p>${btn('nav:sim','Open simulator','dark')}</div>`;
 main.innerHTML=`<div class="wrap review"><div class="pagetop"><h1>Study history</h1>${!history&&pool.length?playbtn('reviewplay','Practice this set'):''}</div>
 <div class="segments">${btn('reviewtab:saved','Bookmarks ('+memory.saved.length+')',saved?'selected':'')}${btn('reviewtab:misses','Missed cases ('+memory.misses.length+')',reviewPane==='misses'?'selected':'')}${btn('reviewtab:history','Simulations',history?'selected':'')}</div>
 ${history?historyHtml:pool.length?`<p class="hint">${saved?'Cases you bookmarked for another look.':'Complete a practice call with all three answers correct to clear the case.'}</p><div class="casegrid">${pool.map(id=>{const c=fcase(id);return `<div class="reviewItem">${caseTile(c)}${bookmark(c)}</div>`}).join('')}</div>`:`<div class="empty"><div class="miniicon">${icon(saved?'save':'target',30)}</div><h2>${saved?'No bookmarks yet':'No cases to retry'}</h2><p>${saved?'Tap the bookmark beside a problem to keep it here.':'Missed questions will appear here for another attempt.'}</p>${btn(saved?'nav:explore':'nav:practice',saved?'Explore problems':'Start practicing','dark')}</div>`}
 <p class="caption">${localOK?'Your progress is saved in this browser.':'Browser storage is off. Progress lasts for this session.'}</p></div>`
}
document.addEventListener('click',e=>{
 if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();return}
 if(document.body.classList.contains('browsing')&&!side.contains(e.target)){hideSide();return}
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [a,k,v]=b.dataset.act.split(':');
 if(dlg.open&&!['role','reset','progress'].includes(a))dlg.close();
 switch(a){
 case 'home':learningPath.go('home');break;
 case 'professor':voicePlayer.hush();professor.open(k);break;
 case 'words':professor.page(k);break;
 case 'product':productGuide.page(k);break;
 // Open the conversation this April needs most.
 case 'owncase':accountStudio.mine(evidence.threads(memory.april?.choices||[])[0]?.key);break;
 case 'mixups':show('Easy to mix up',`<div class="mxList">${(k?[k,...mixups.keys.filter(x=>x!==k)]:mixups.keys).map((x,i)=>'<details '+(i||!k?'':'open')+'><summary>'+mixups.title(x)+'?</summary>'+mixups.body(x)+'<p lang="fa" dir="rtl">'+mixups.all[x].fa+'</p></details>').join('')}</div>`,icon('book',22));break;
 case 'tour':companyLab.openTour(k);break;
 case 'learn':studyGuide.open(k,v);break;
 case 'voices':{const on=voicePlayer.flip();b.innerHTML=(b.querySelector('svg')?icon(on?'sound':'mute',19):'')+'Voices are '+(on?'on':'off');toast(on?'Voices are on':'Voices are off');break}
 case 'guide':guidedCourse.start(k);break;
 case 'nav':learningPath.go(k);break;
 case 'game':gameRoom.open(k);break;
 case 'ask':questionRoom.start(k);break;
 case 'twins':sameWords.open(k);view='samewords';render();break;
 case 'mode':{const mobile=document.body.classList.contains('browsing');setMode(k);if(mobile)showSide();break}
 case 'choose':{
 if(mode==='Problems')current=fcase(k);else directory=k;items();if(directory)catalog();else problem();jump();hideSide();break}
 case 'clear':query='';$('query').value='';items();$('query').focus();break;
 case 'case':openCase(k);break;
 case 'dir':setMode(k,v);break;
 case 'random':openCase(random(cases.filter(c=>c!==current)).id);break;
 case 'save':{
 const has=memory.saved.includes(k);memory.saved=has?memory.saved.filter(x=>x!==k):[k,...memory.saved];persist();
 if(view==='review')review();else b.outerHTML=bookmark(fcase(k));toast(has?'Bookmark removed':'Saved to review');break}
 case 'progress':progress();break;
 case 'role':roleDetail(k);break;
 case 'tool':toolDetail(k);break;
 case 'impact':impactDetails();break;
 case 'reveal':{const opened=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',opened);b.innerHTML=icon('chat',17)+(opened?'Hide replies':'Show replies');main.querySelectorAll('.reply').forEach(r=>r.hidden=!opened);if(opened)b.closest('section').scrollIntoView({block:'nearest',behavior:'smooth'});break}
 case 'nextstep':$('next').hidden=!$('next').hidden;b.setAttribute('aria-expanded',!$('next').hidden);if(!$('next').hidden)$('next').scrollIntoView({block:'nearest',behavior:'smooth'});break;
 case 'showside':showSide();break;case 'hideside':hideSide();break;
 case 'play':start(k,ids,'call','All cases');break;
 case 'practiceSubset':start(null,subset(mode,directory).map(c=>c.id),'call',modeTitle(mode,directory));break;
 case 'reviewplay':start(null,[...memory[reviewPane]],'call',reviewPane==='saved'?'Bookmarks':'Missed cases');break;
 case 'reviewtab':reviewPane=k;review();break;
 case 'kind':reverseMode=k==='reverse';if(!reverseMode&&drill?.kind!==k)start(null,ids,k);else{practice();jump()}break;
 case 'calc':calcTarget=k;view='calc';render();break;
 case 'org':current=fcase(k);mode='Problems';directory=null;query='';view='org';render();break;
 case 'rehearse':show('Practice this case?',`<p>You’ll start a new conversation about ${fcase(k).name.toLowerCase()}. Any call in progress will be cleared.</p><div class="buttonbar">${btn('svretry:'+k,'Start call','lime')}${btn('dismiss','Cancel','outline')}</div>`);break;
 case 'svretry':simulator.resume(k);break;
 case 'retry':start(null,drill.pool,drill.kind,drill.scope);break;
 case 'new':start(null,ids,drill.kind);break;
 case 'recall':memory.recall=!memory.recall;drill.revealed=false;persist();practice();break;
 case 'revealOptions':drill.revealed=true;practice();break;
 case 'pick':pick(Number(k));break;
 case 'step':drill.step++;drill.revealed=false;drill.options=null;drill.picked=null;practice();jump();break;
 case 'skip':drill.skips=[...(drill.skips||[]),caseFor(drill).id];nextCase();break;
 case 'nextcase':nextCase();break;
 case 'reset':show('Clear practice history?',`<p>This clears practice history, call debriefs, past calls, reverse drills and any active call on this device. The stories, short cases, questions you’ve read, typed answers, notes, month progress and bookmarks stay saved.</p><div class="buttonbar">${btn('confirmReset','Clear history','dark')}${btn('dismiss','Cancel','outline')}</div>`);break;
 case 'confirmReset':accountStudio.clear();sameWords.recall(null);memory={asks:memory.asks,quick:memory.quick,invoice:memory.invoice,course:memory.course,workplace:memory.workplace,levers:memory.levers,words:memory.words,products:memory.products,april:memory.april,pastAprils:memory.pastAprils,saved:memory.saved,recall:memory.recall,misses:[],done:[],correct:0,total:0,games:memory.games,sound:memory.sound};drill=null;reverseMode=false;simulator.reset();persist();render();toast('Practice history cleared');break;
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideSide();if($('kit')?.open)return;if(!dlg.open&&view==='practice'&&!reverseMode&&drill&&(!memory.recall||drill.revealed)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&['a','b','c'].includes(e.key.toLowerCase()))main.querySelectorAll('.answer')['abc'.indexOf(e.key.toLowerCase())]?.click()});
learningPath.init();
