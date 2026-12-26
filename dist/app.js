const $=id=>document.getElementById(id), main=$('main'), side=$('sidebar'), dlg=$('dialog');
const dataKey='customerlab.progress.v1';
let localOK=true;
// Saved progress is input like any other. Keep every part that fits and drop only the part that doesn't.
// Unknown keys pass through untouched. Each module checks the details it owns when it loads.
const isBag=v=>!!v&&typeof v==='object'&&!Array.isArray(v),isList=Array.isArray,isCount=v=>Number.isInteger(v)&&v>=0;
function mend(raw){
 if(!isBag(raw))return {};
 const out={...raw},known=id=>typeof id==='string'&&cases.some(c=>c.id===id),drop=(k,ok)=>{if(k in out&&!ok(out[k]))delete out[k]};
 for(const k of ['saved','misses','done','played'])if(k in out)out[k]=isList(out[k])?[...new Set(out[k].filter(known))]:[];
 for(const k of ['correct','total'])drop(k,isCount);
 for(const k of ['recall','guide','sound'])drop(k,v=>typeof v==='boolean');
 for(const k of ['autoVoice','speed','voices'])delete out[k];
 drop('lastCallLesson',known);drop('learningChecks',isBag);
 drop('studyPlace',v=>isBag(v)&&typeof v.topic==='string'&&typeof v.focus==='string');
 for(const k of ['course','amStudio','workplace','quick','invoice','samewords','asks','words','products','first','games'])drop(k,isBag);
 if('history' in out)out.history=isList(out.history)?out.history.filter(h=>isBag(h)&&known(h.id)&&isList(h.gaps)).map(h=>({...h,gaps:h.gaps.filter(g=>typeof g==='string'),steps:isCount(h.steps)?h.steps:0})):[];
 if('april' in out){const a=out.april,c=isBag(a)&&isList(a.choices)?a.choices:[],end=c.findIndex(v=>v!==0&&v!==1),choices=(end<0?c:c.slice(0,end)).slice(0,30);if(choices.length)out.april={...a,choices,pending:a.pending===true&&choices.length===c.length};else delete out.april}
 if('pastAprils' in out){const list=(isList(out.pastAprils)?out.pastAprils:[]).filter(r=>isList(r)&&r.length===30&&r.every(v=>v===0||v===1));if(list.length)out.pastAprils=list.slice(0,6);else delete out.pastAprils}
 return out
}
function restore(){try{return mend(JSON.parse(localStorage.getItem(dataKey))||{})}catch{localOK=false;return {}}}
let memory={saved:[],misses:[],done:[],correct:0,total:0,...restore()};
function persist(){try{localStorage.setItem(dataKey,JSON.stringify(memory))}catch{localOK=false}}
let calcTarget=null,reverseMode=false;
let view='learn',mode='Problems',current=cases[0],directory=null,query='',drill=null,reviewPane='saved';
const modes=['Problems','Roles','Teams','Tools'];
const groupNames=['Accounting','Employee spend','Purchasing','Planning and cash'];
const fcase=id=>cases.find(c=>c.id===id), allImp=c=>({...c.impact,...Object.fromEntries(c.extra)}), allRoles=c=>Object.keys(allImp(c)),uniq=a=>[...new Set(a)],allTools=c=>[c.tool,...c.related];
const toolName=k=>tools[k][0],roleName=k=>roles[k][0];
const subset=(kind,k)=>cases.filter(c=>kind==='Tools'?allTools(c).includes(k):kind==='Teams'?allRoles(c).some(r=>roles[r][1]===k):allRoles(c).includes(k));
const random=a=>a[Math.floor(Math.random()*a.length)];
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const btn=(act,label,cls='',extra='')=>`<button type="button" class="${cls}" data-act="${act}" ${extra}>${label}</button>`;
const ib=(act,ico,label,cls='')=>btn(act,icon(ico,20),'ib '+cls,`aria-label="${label}" title="${label}"`);
const checkSaved=c=>memory.saved.includes(c.id);
const bookmark=c=>ib('save:'+c.id,'save',checkSaved(c)?'Remove bookmark':'Bookmark case',checkSaved(c)?'marked':'');
// Dropdowns. On an iPhone or iPad, a dropdown that gets focus opens its list. So a page that redraws after a pick
// lets the list close first there, and never puts focus back on the dropdown. Everywhere else, focus returns for the keyboard.
const menus={
 apple:()=>typeof navigator!=='undefined'&&(/iP(?:hone|ad|od)/.test(navigator.userAgent||'')||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),
 pick(el,redraw){
  if(!this.apple())return redraw();
  const was=view;el.blur?.();setTimeout(()=>{if(view===was)redraw()},90)
 },
 back(el){if(el&&!(this.apple()&&el.tagName==='SELECT'))el.focus?.({preventScroll:true})}
};
let timer;
function toast(s){clearTimeout(timer);$('toast').textContent=s;$('toast').classList.add('show');timer=setTimeout(()=>$('toast').classList.remove('show'),2000)}
function head(){ $('header').innerHTML=learningPath.nav() }
const searchBox=(id,placeholder)=>`<label class="searchbox">${icon('search',18)}<input id="${id}" type="search" autocomplete="off" aria-label="${placeholder}" placeholder="${placeholder}" value="${id==='query'?safe(query):''}"></label>`;
function shelf(){
 side.innerHTML=`<div class="shelfhead"><div class="row spread"><h2>Explore by</h2>${ib('hideside','close','Close menu','closemenu')}</div>
 <div class="segments">${modes.map(m=>btn('mode:'+m,m,mode===m?'selected':'',`aria-pressed="${mode===m}"`)).join('')}</div>
 ${searchBox('query','Search '+mode.toLowerCase()+'…')}</div><div id="items"></div>`;
 $('query').oninput=e=>{query=e.target.value;items()};items();
}
const modeTitle=(m,k)=>m==='Problems'?fcase(k).name:m==='Roles'?roleName(k):m==='Teams'?k:toolName(k);
function items(){
 const gs=mode==='Problems'?groupNames.map(g=>[g,cases.filter(c=>c.group===g).map(c=>c.id)]):
 mode==='Roles'?[['Meeting participants',['am','vp']],['Other people involved',Object.keys(roles).slice(2)]]:
 mode==='Teams'?[['Business teams',Object.keys(teams)]]:[['Ramp tools',Object.keys(tools).filter(k=>k!=='current')],['Other options',['current']]];
 let html='';
 gs.forEach(([g,keys])=>{
 const filtered=keys.filter(k=>{let n=modeTitle(mode,k);const extra=mode==='Problems'?[fcase(k).desc,fcase(k).quote,toolName(fcase(k).tool),g,...allRoles(fcase(k)).map(roleName)].join(' '):mode==='Roles'?roles[k][1]:mode==='Tools'?tools[k][2]:teams[k];return (n+' '+extra).toLowerCase().includes(query.trim().toLowerCase())});
 if(filtered.length)html+=`<section><h3 class="eyebrow">${g}</h3>${filtered.map(k=>{
 let on=mode==='Problems'?current.id===k:directory===k;
 return btn('choose:'+k,(mode==='Roles'?avatar(k,26):icon(mode==='Problems'?fcase(k).icon:mode==='Teams'?'people':tools[k][1],19))+`<span>${modeTitle(mode,k)}</span>`+(mode!=='Problems'?`<small>${subset(mode,k).length}</small>`:'') , 'sitem '+(on?'on':''),on?'aria-current="true"':'')}).join('')}</section>`
 });
 $('items').innerHTML=html||`<div class="noresults">No matches in ${mode.toLowerCase()}.${btn('clear','Clear search','inline')}</div>`;
}
function showSide(){document.body.classList.add('browsing');side.querySelector('.closemenu').focus()}
function hideSide(){document.body.classList.remove('browsing')}
function jump(){main.scrollTop=0;window.scrollTo(0,0)}
function render(){
 // Whoever was talking on the last page stops.
 voicePlayer.hush();
 if(view!=='sim')simulator.exit();
 else if(document.body.dataset.view!=='sim')simulator.stopMic();

 head();hideSide();document.body.dataset.view=view;learningPath.sync();
 if(view==='game')gameRoom.draw();
 if(view==='challenge')decisionDemo.draw();
 if(view==='invoice')invoiceStory.draw();
 if(view==='samewords')sameWords.draw();
 if(view==='words')professor.draw();
 if(view==='products')productGuide.draw();
 if(['home','lab','cases','course','training','library'].includes(view)) learningPath.page();
 if(['questions','ask','lines','funnel'].includes(view))questionRoom.draw();
 if(['investigate','observe','compare','reviews','variations'].includes(view))accountStudio.draw();
 if(view==='levers')levers.draw();
 if(view==='workplace')workplace.draw();
 if(view==='company')companyLab.draw();
 if(view==='learn')studyGuide.draw();
 if(view==='explore'){shelf();if(directory)catalog();else problem()}
 if(view==='sim')simulator.draw();
 if(view==='org')renderOrg();
 if(view==='calc'){renderCalc(calcTarget);calcTarget=null}
 if(view==='review')review();
 if(view==='practice')practice();
 jump();
}
function setMode(m,k){
 mode=m;query='';directory=m==='Problems'?null:k||({Roles:'am',Teams:'Accounting',Tools:'expenses'})[m];
 if(m==='Problems'&&k)current=fcase(k);
 view='explore';render();
}
function openCase(id){
 current=fcase(id);view='explore';directory=null;mode='Problems';query='';
 render();const el=side.querySelector('.on');if(el&&el.offsetTop>$('items').clientHeight)el.scrollIntoView({block:'nearest'});
}
const browsebtn=()=>btn('showside',icon('panel',18)+'Browse '+mode.toLowerCase(),'outline browse');
const playbtn=(act='play:'+current.id,l='Practice case')=>btn(act,icon('play',15)+l,'lime');
function problem(){
 const c=current,t=tools[c.tool];
 main.innerHTML=`<div class="wrap explorer">
 <div class="mobilebar">${browsebtn()}${ib('random','shuffle','Random problem')}</div>
 <div class="pagetop"><div><div class="titleline"><h1>${c.name}</h1>${bookmark(c)}</div><p class="intro">${c.desc}</p></div>
 <div class="actions">${ib('random','shuffle','Random problem','outline')}${playbtn()}</div></div>
 <section class="canvas" aria-label="Impact map">
 <svg class="connections" id="connections" aria-hidden="true"></svg>
 <div class="column from"><h2 class="eyebrow">Customer signal</h2><div class="holder">
 <div class="card quoteNode" id="origin">${art(c.icon)}<blockquote>“${c.quote}”</blockquote><div class="source">${roleName(c.speaker)}</div></div></div></div>
 <div class="column middle"><h2 class="eyebrow">Who feels it</h2><div class="holder nodes">${Object.entries(c.impact).map(([k,impact])=>
 btn('role:'+k,avatar(k,46)+`<div><h3>${roleName(k)}</h3><p>${impact}</p></div>`,'card personnode','aria-label="Explore '+roleName(k)+'. '+impact+'"')).join('')}</div></div>
 <div class="column last"><h2 class="eyebrow">${c.tool==='current'?'First move':'Ramp fit'}</h2><div class="holder">
 ${btn('tool:'+c.tool,`<span class="toolicon">${icon(t[1],24)}</span><h3>${t[0]}</h3><p>${c.tool==='current'?c.action:c.id==='delivery'?'Compare the order, delivery record and bill before paying.':t[2]}</p><span class="more">${c.tool==='current'?'See why':'Explore tool'}${icon('plus',17)}</span>`,'toolnode','id="target"')}</div></div>
 </section>
 <div class="under">${btn('rehearse:'+c.id,icon('sim',17)+'Simulate this case','inline')}<div class="svLinkBar">${btn('org:'+c.id,icon('people',17)+'Team impact','inline')}${btn('calc:'+c.id,icon('chart',17)+'Run the numbers','inline')}${btn('impact','All '+allRoles(c).length+' roles','inline')}</div></div>
 <div class="lnRail"><b>Learn this case</b>${learnLink('products',c.tool,'How it works')}${learnLink('impact',c.id,'Why it matters')}${learnLink('math',c.id,'Explain the math')}${learnLink('discovery',c.id,'Walk through the call')}</div><section class="discovery"><div class="row spread"><h2>Discovery questions</h2>${btn('reveal',icon('chat',17)+'Show replies','inline','id="toggleReplies" aria-expanded="false"')}</div>
 <div class="questions">${[[c.speaker,c.ask,c.reply],[c.other,c.bridge,c.answer]].map(([r,q,a])=>`<article class="qcard"><h3>${avatar(r,29)} Ask the ${roleName(r)}</h3><p>“${q}”</p><div class="reply" hidden>${a}</div></article>`).join('')}</div>
 ${btn('nextstep',icon('target')+'<strong>What to measure and how to close</strong>'+icon('chev',17),'expand','aria-expanded="false"')}<div id="next" hidden>${lesson(c)}</div></section>
 </div>`;
 requestAnimationFrame(connect);
}
function connect(){
 const svg=$('connections');if(!svg||view!=='explore')return;
 const box=svg.getBoundingClientRect();if(!box.width)return;
 const rect=n=>{const r=n.getBoundingClientRect();return {x:r.x-box.x,y:r.y-box.y,cx:r.x-box.x+r.width/2,cy:r.y-box.y+r.height/2,r:r.right-box.x,b:r.bottom-box.y}};
 const a=rect($('origin')),b=rect($('target')),nodes=[...main.querySelectorAll('.personnode')].map(rect);
 let paths='',points='';
 function link(x,y,u,v){let d=(u-x)*.58;paths+=`<path d="M${x} ${y} C${x+d} ${y} ${u-d} ${v} ${u} ${v}"/>`;points+=`<circle cx="${x}" cy="${y}" r="3.7"/><circle cx="${u}" cy="${v}" r="3.7"/>`}
 nodes.forEach(n=>{link(a.r,a.cy,n.x,n.cy);link(n.r,n.cy,b.x,b.cy)});
 svg.innerHTML=`<g fill="none" stroke="#8d998a" stroke-width="1.6">${paths}</g><g stroke="#52634a" stroke-width="1.35" fill="#c3f46c">${points}</g>`
}
const obs=new ResizeObserver(()=>requestAnimationFrame(connect));obs.observe(main);
const lesson=c=>`<div class="lesson"><h3>What to measure</h3><p>${c.measure}</p><h3>Best first move</h3><p>${c.action} ${c.why}</p><h3>Close with a specific test</h3><p>“${c.close}”</p></div>`;
const chip=(m,k)=>btn('dir:'+m+':'+k,(m==='Roles'?avatar(k,24):icon(m==='Teams'?'people':tools[k][1],16))+modeTitle(m,k),'chip');
function catalog(){
 const k=directory,m=mode,cs=subset(m,k),isR=m==='Roles',isT=m==='Tools';
 const rs=uniq(cs.flatMap(allRoles)).filter(r=>isT||roles[r][1]===k);
 const links=isT||!isR?rs:uniq(cs.flatMap(allTools));
 const direct=links.filter(x=>isT?operators[k].includes(x):isR?operators[x].includes(k):true);
 const indirect=links.filter(x=>!direct.includes(x));
 const chipsFor=items=>'<div class="chips">'+items.map(x=>chip(isR?'Tools':'Roles',x)).join('')+'</div>';
 const sub=isR?roles[k][2]:isT?tools[k][2]:teams[k];
 const desc=isR?roles[k][3]:isT?tools[k][3]:null;
 main.innerHTML=`<div class="wrap catalog">${browsebtn()}<div class="pagetop"><div class="entity row">${isR?avatar(k,70):'<span class="toolicon">'+icon(isT?tools[k][1]:'people',30)+'</span>'}<div><div class="eyebrow">${isR?roles[k][1]:isT?k==='current'?'Account management':'Ramp capability':'Team'}</div><h1>${modeTitle(m,k)}</h1></div></div>${playbtn('practiceSubset','Practice these')}</div>
 <p class="intro">${sub}</p>${isR||isT?learnLink(isR?'people':'products',k,icon('book',16)+(isR?'A day in this role':'See a worked example'),'dark lnJump'):''}
 ${desc?`<div class="note">${icon(isR?'target':'light')}<div><h3>${isR?'What they care about':'Check before recommending'}</h3><p>${desc}</p>${isT?reference(k):''}</div></div>`:''}
 ${direct.length?'<h2>'+(isT?'Who runs this workflow':isR?'Tools and actions they may use':'Roles on this team')+'</h2>'+chipsFor(direct):''}
 ${indirect.length?'<h2>'+(isT?'Who else feels the impact':'Other workflows that affect them')+'</h2>'+chipsFor(indirect):''}
 ${isT?'<h2>Teams involved</h2><div class="chips">'+uniq(rs.map(r=>roles[r][1])).map(r=>chip('Teams',r)).join('')+'</div>':''}
 ${!isT&&!isR?'<h2>Relevant tools and actions</h2><div class="chips">'+uniq(cs.flatMap(allTools)).map(t=>chip('Tools',t)).join('')+'</div>':''}
 <h2>Related problems <span class="count">${cs.length}</span></h2><div class="casegrid">${cs.map(c=>caseTile(c,isR?allImp(c)[k]:isT?(c.tool===k?c.action:'Related step. '+c.desc):rs.filter(r=>allImp(c)[r]).map(r=>roleName(r)+' · '+allImp(c)[r]).join(' '),isT?Object.keys(c.impact).map(roleName).join(' · '):toolName(c.tool))).join('')}</div></div>`
}
function caseTile(c,desc,foot){return btn('case:'+c.id,`<h3>${icon(c.icon,20)}${c.name}</h3><p>${desc||c.desc}</p><span>${foot||toolName(c.tool)}</span>`,'caseTile')}
function reference(k){const [name,url]=productNotes.all[k].links[0];return `<a class="inline" href="${url}" target="_blank" rel="noopener noreferrer">${name} on ramp.com ${icon('open',15)}</a>`}
function show(title,content,artwork=''){
 dlg.innerHTML=`<div class="dtop">${artwork}<h2 id="dialogtitle">${title}</h2>${ib('dismiss','close','Close dialog')}</div><div class="dbody">${content}</div>`;
 if(!dlg.open){dlg.showModal();if(typeof learningPath!=='undefined')learningPath.sheet()}dlg.querySelector('.dbody').scrollTop=0;
}
function roleDetail(r){
 const c=current,rr=roles[r];
 show(rr[0],`<div class="eyebrow">${rr[1]}</div><p>${rr[2]}</p><h3>What they care about</h3><p>${rr[3]}</p><div class="note"><div><h3>${c.name}</h3><p>${allImp(c)[r]}</p></div></div><h3>Ask them</h3><p>“${r===c.speaker?c.ask:r===c.other?c.bridge:extraQuestions[r]}”</p>
 <div class="buttonbar">${learnLink('people',r,'Learn this role','dark')}${btn('dir:Roles:'+r,'All problems for this role','outline')}${btn('dir:Teams:'+rr[1],rr[1]+' team','outline')}</div>`,avatar(r,44));
}
const extraQuestions={emp:'What did you have to do after your last purchase?',ctrl:'What still had to be checked before you could sign off?',ap:'Where did the last late bill spend its time?',ar:'How do you work out which invoices a deposit covers?',mkt:'What information did you have when you committed the budget?',buyer:'At what point could you still have changed the terms?',it:'What changed in the system the last time this happened?',wh:'Where did you record what actually arrived?',sales:'Where does your team usually get stuck?',treas:'What do you check before you move the cash?',cfo:'What would you decide differently if this was fixed?',rep:'What did you have to do the last time this happened?',legal:'What could still change when you first saw the agreement?'};
function toolDetail(k){
 const c=current,t=tools[k];
 show(t[0],`<p>${t[2]}</p><h3>Who runs this workflow</h3><div class="chips">${operators[k].map(r=>chip("Roles",r)).join("")}</div><h3>What to check</h3><p>${t[3]}</p><div class="note"><div><h3>${c.action}</h3><p>${c.why}</p></div></div>
 <h3>Test it with the customer</h3><p>“${c.close}”</p>
 ${c.related.length?'<h3>Related workflow</h3><div class="chips">'+c.related.map(t=>chip('Tools',t)).join('')+'</div>':''}
 <div class="buttonbar">${learnLink('products',k,'Walk through this tool','dark')}${btn('dir:Tools:'+k,'See related roles and cases','outline')}${c.id==='delivery'?'<a class="inline" href="'+help+'3-way-match-with-ramp-procurement/" target="_blank" rel="noopener noreferrer">Ramp reference '+icon('open',15)+'</a>':reference(k)}</div>`,'<span class="miniicon">'+icon(t[1])+'</span>')
}
function impactDetails(){
 show('Who feels it',`<p>Possible effects of ${current.name.toLowerCase()}. Select a role to see what they care about and how to ask them.</p><div class="impactlist">${Object.entries(allImp(current)).map(([r,p])=>btn('role:'+r,avatar(r,42)+`<div><strong>${roleName(r)}</strong><small>${roles[r][1]}</small><p>${p}</p></div>`,'row')).join('')}</div>`)
}
function progress(){
 const steps=learningPath.stops.filter(x=>x.done()).length,row=(n,of,t)=>`<div><strong>${n} / ${of}</strong>${t}</div>`;
 show('My progress',`<div class="stats ezStats">${row(steps,learningPath.stops.length,'Games finished')}${row(questionRoom.count(),discoveryAsks.order.length,'Conversations read')}${row(memory.course?.finished?.length||0,6,'Short cases finished')}${row(Math.min(30,memory.april?.choices?.length||0),30,'Days run at the tea brand')}${row(memory.done.length,cases.length,'Drills finished')}</div>
 <p>${localOK?'Your progress stays in this browser, on this device.':'This preview can’t save. Your progress lasts until you close it.'}</p>
 <p>Every company and number in the practice calls is made up. Check a customer’s own plan and setup before you suggest a change.</p>
 <div class="buttonbar">${btn('nav:review','Study history','dark')}${btn('reset','Clear practice history','outline')}</div>`,'<span class="initials">Me</span>')
}
