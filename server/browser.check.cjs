// Optional checks in a real browser. Layout, keyboard, history and storage can't be proved with a stand in page.
// Run `node server/browser.check.cjs` from the project root. It needs Playwright and Chrome or Chromium, and it skips itself without them.
// Set PLAYWRIGHT to a module path and CHROME to a browser path when they live somewhere unusual. `node verify.cjs` never runs this file.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dist=path.join(__dirname,'..','dist'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const find=()=>{for(const n of [process.env.PLAYWRIGHT,'playwright','playwright-core'].filter(Boolean))try{return require(n).chromium}catch{}};
const chromium=find();if(!chromium){console.log('Skipped. Playwright is not installed.');process.exit(0)}
const serve=()=>new Promise(done=>{const s=http.createServer((q,r)=>{const f=path.join(dist,decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/,'/index.html'));if(!f.startsWith(dist)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});r.end(fs.readFileSync(f))}).listen(0,'127.0.0.1',()=>done({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const picks=Array.from('011110110101001110001001000010',Number),key='customerlab.progress.v1';
const pages='home game/shoot game/ai game/boxes game/bill game/jars game/event game/books lab cases questions ask/approvals ask/fine lines funnel words words/accrual words/three-way-match words/profit words/ach words/entity words/chart-of-accounts words/approval-routing words/cash-flow products products/cards products/bill products/current challenge invoice samewords case/media/1 case/media/3 case/media/4 case/supply/2 training library learn explore org tours calls observe company workplace levers calc investigate variations compare sim practice review reviews'.split(' ');
(async()=>{
 const site=await serve();let browser;
 try{browser=await chromium.launch({executablePath:process.env.CHROME||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f=>fs.existsSync(f)),args:['--no-sandbox','--no-proxy-server']})}catch(e){console.log('Skipped. No browser could be started. '+e.message.split('\n')[0]);site.close();return}
 const open=async(size,{saved=null,block=false,text=16,motion='no-preference'}={})=>{
  const c=await browser.newContext({viewport:size,reducedMotion:motion}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await c.addInitScript(([k,saved,block,text])=>{if(block)Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}});else try{if(saved&&!sessionStorage.getItem('set')){localStorage.setItem(k,saved);sessionStorage.setItem('set','1')}}catch{}if(text!==16)addEventListener('DOMContentLoaded',()=>{document.documentElement.style.fontSize=text+'px'})},[key,saved&&JSON.stringify(saved),block,text]);
  return {p,errors,close:()=>c.close()}
 };

 // 1. Every page fits, at four widths, at 200 percent zoom and with large text. Every control has a name.
 let seen=0;
 for(const [name,w,h,text] of [['320',320,640,16],['390',390,844,16],['768',768,1024,16],['1280',1280,900,16],['200 percent zoom',640,450,16],['large text on a phone',390,844,32]]){
  const x=await open({width:w,height:h},{text,saved:{april:{choices:picks.slice(0,18),pending:false},games:{skip:true}}});
  for(const r of pages)for(const sheet of ['',...(['challenge','company','invoice'].includes(r)?['map','product','money','explain','menu']:[])]){
   await x.p.goto('about:blank');await x.p.goto(site.url+(r==='home'?'':'#'+r));if(sheet)await x.p.evaluate(k=>learningPath.tool(k),sheet);await x.p.evaluate(()=>document.querySelectorAll('details').forEach(d=>{d.open=true}));await x.p.waitForTimeout(40);
   const bad=await x.p.evaluate(()=>{const out=[],kit=document.querySelector('.clKitBody'),named=e=>(e.getAttribute('aria-label')||[...(e.labels||[])].map(l=>l.textContent).join(' ')||e.textContent||e.placeholder||e.title||'').trim();
    const over=Math.max(document.documentElement.scrollWidth-innerWidth,kit?kit.scrollWidth-kit.clientWidth:0);if(over>1)out.push('wider than the screen by '+over);
    for(const e of document.querySelectorAll('button,a,input,select,textarea'))if(e.offsetParent&&!named(e))out.push('no name '+e.outerHTML.slice(0,90));return out});
   assert.deepEqual(bad,[],name+' '+r+' '+sheet);seen++
  }
  assert.deepEqual(x.errors,[],name);await x.close()
 }
 // Every game, on the windows phones really have once the browser's bars are up. The way on is always on the screen, and nothing sticks out.
 // `plan` picks the next thing to press. Messy play asks someone who doesn't know, asks a weak question and names the wrong problem along the way.
 const plan=(p,key,first,messy)=>p.evaluate(([key,first,messy])=>{const g=gameRoom.all[key],r=gameRoom.state(key),s=gameRoom.follow(g,r.log),open=c=>!s.found.includes(c.id)&&(c.needs||[]).every(n=>s.found.includes(n)),c=g.clues.find(open);
  if(r.at==='decide')return 'pick:'+Object.keys(g.routes)[first];if(r.at==='end')return '';if(r.at==='solve')return 'name:'+g.solve.findIndex(o=>messy&&!s.missed.length?o[1]:!o[1]);
  if(r.at==='deep'){const n=s.deep.length,d=g.deep[n];return !d||s.rest?'next':'more:'+n+'.'+d.asks.findIndex(a=>messy&&!s.tried.length?!a.clue:a.clue)}
  if(r.at==='bring')return s.brought?'next':'bring:'+g.bring.findIndex(o=>messy&&!s.bad.length?o.no:!o.no);
  if(r.at!=='talk'||s.all||s.rest)return 'next';
  if(!s.who){const other=g.people.find(x=>document.querySelector('[data-game="who:'+x.r+'"]')&&!g.clues.some(c=>c.who===x.r&&open(c)));return 'who:'+(messy&&other&&!s.wrong.length?other.r:c.who)}
  return 'ask:'+s.cur.id+'.'+s.cur.asks.findIndex(a=>messy&&!s.asked.length?!a.clue:a.clue)},[key,first,messy]);
 const names=['shoot','ai','boxes','bill','jars','event','books'];let rooms=0;
 for(const [w,h,text] of [[320,568,16],[360,560,16],[375,553,16],[390,664,16],[430,740,16],[390,844,32],[768,1024,16],[844,390,16],[1280,640,16],[1280,900,16]])for(const [n,key] of names.entries()){
  const messy=(n+w)%2===0,x=await open({width:w,height:h},{text,motion:'reduce',saved:n?{games:{skip:true}}:null}),p=x.p;await p.goto(site.url+(n?'#game/'+key:''));
  const look=async label=>{const bad=await p.evaluate(big=>{const out=[],m=document.querySelector('#main'),W=document.documentElement.clientWidth;if(document.documentElement.scrollWidth>W+1||m.scrollWidth>m.clientWidth+1)out.push('wider than the screen');
    for(const e of m.querySelectorAll('h1,h2,p,b,dt,dd,li,button,small')){const r=e.getBoundingClientRect();if(r.width>1&&(r.right>W+1||r.left<-1))out.push('sticks out '+e.textContent.slice(0,40));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&r.width>1)out.push('spills '+e.textContent.slice(0,40))}
    for(const e of m.querySelectorAll('button'))if(!(e.getAttribute('aria-label')||e.textContent).trim())out.push('no name');
    const go=[...m.querySelectorAll('.fgGo,.isPick .fgPick')];if(!big)for(const e of go){const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+1)out.push('off the screen '+e.textContent.slice(0,30))}
    for(const e of m.querySelectorAll('button')){const r=e.getBoundingClientRect();if(r.width&&r.height<40)out.push('small target '+e.textContent.slice(0,30))}
    return out},text!==16);assert.deepEqual(bad,[],w+'x'+h+' '+text+' '+key+' '+label);rooms++};
  if(!n){await look('front door');await p.click('[data-act="game:shoot"]')}await look('decide');
  for(let i=0;i<90;i++){const k=await plan(p,key,(n+h)%2,messy);if(!k)break;if(k==='next')await p.waitForTimeout(310);await p.click('[data-game="'+k+'"]');await look(k)}
  assert((await p.innerText('#main h1')).includes('Nice work'),key);assert.deepEqual(x.errors,[]);await x.close()
 }
 // On the windows people really have, a story screen shows all of itself. The numbers never hide behind the choices.
 for(const [w,h] of [[360,640],[375,553],[390,664],[430,740],[768,1024],[1280,720],[1366,650],[1440,789]]){
  const x=await open({width:w,height:h},{motion:'reduce',saved:{games:{skip:true}}});await x.p.goto(site.url);
  const hidden=await x.p.evaluate(()=>{const out=[];for(const g of gameStories)for(const [pick,list] of Object.entries(g.routes))for(const at of ['decide',...list,'switch']){gameRoom.recall({key:g.key,run:at==='decide'?{}:{at,pick}});gameRoom.open(g.key);const gap=document.querySelector('.fgDock').getBoundingClientRect().top-[...document.querySelector('.fgStage').children].at(-1).getBoundingClientRect().bottom;if(gap<-6)out.push(g.key+' '+at+' '+Math.round(gap))}return out});
  assert.deepEqual(hidden,[],w+'x'+h+' hides part of a screen behind the button');assert.deepEqual(x.errors,[]);await x.close()
 }
 console.log('Passed the games. '+rooms+' screens at ten sizes. The next button is always in sight, and nothing hides behind it.');
 // Typing your own question, on the smallest phones.
 for(const w of [320,360,390]){const x=await open({width:w,height:740}),fits=q=>x.p.$$eval(q,(l,w)=>l.filter(e=>e.offsetParent&&e.getBoundingClientRect().right>w-8).map(e=>e.className),w);
  await x.p.goto(site.url+'#ask/approvals');await x.p.click('[data-ask="mode:1"]');await x.p.fill('#ezAskText','Hi there');await x.p.press('#ezAskText','Enter');assert((await x.p.innerText('#main')).includes('Now ask about what they just said'));assert.deepEqual(await fits('.ezRung,.ezBox,.ezNudge'),[],'typed question at '+w);
  await x.p.goto(site.url+'#investigate');await x.p.click('button:has-text("Call with a coach")');for(const q of ['Hi, how are you?','What happened last time?','Why?']){await x.p.click('[data-fd="role:am"]');await x.p.fill('#fdQuestion',q);await x.p.press('#fdQuestion','Enter')}
  const said=await x.p.innerText('#fdFeed');assert(said.includes('Busy, but good')&&said.includes('Field Media')&&said.includes('fills in Sales'),said);assert.deepEqual(await fits('.fdPanel,.fdOwn,.fdWrite'),[],'typed call at '+w);assert.deepEqual(x.errors,[]);await x.close()}
 console.log('Passed layout. '+seen+' views at six sizes with nothing cut off and every control named.');

 // 2. All three short stories, start to finish, without a mouse and with reduced motion.
 let stops=0;
 for(const width of [1280,390]){
  const x=await open({width,height:844},{motion:'reduce'}),p=x.p;
  const tab=async q=>{for(let i=0;i<70;i++){await p.keyboard.press('Tab');if(await p.evaluate(q=>!!document.activeElement?.matches(q),q)){const f=await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e),r=e.getBoundingClientRect();return {ring:s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0||s.boxShadow!=='none',seen:r.bottom>0&&r.top<innerHeight}});assert(f.ring&&f.seen,q+' has no visible focus');stops++;return}}throw Error('Tab cannot reach '+q)};
  const press=async(q,k='Enter')=>{await tab(q);await p.keyboard.press(k);await p.waitForTimeout(60)},title=()=>p.$eval('#main h1',e=>e.innerText.replace(/\s+/g,' '));
  await p.goto(site.url);await press('[data-act="game:shoot"]');for(const key of ['shoot','ai','boxes','bill','jars','event','books']){if(key!=='shoot')await press('[data-act="game:'+key+'"]');for(let i=0;i<90;i++){const k=await plan(p,key,1,key==='boxes'||key==='event');if(!k)break;if(k==='next')await p.waitForTimeout(310);await press('[data-game="'+k+'"]')}assert((await title()).includes('Nice work'),key)}
  await p.evaluate(()=>learningPath.go('challenge'));await press('[data-demo="shoot"]');assert((await title()).includes('$600 over'));
  await press('[data-demo="call"]','Space');await press('[data-demo="write"]');await p.keyboard.type('What number were you looking at?');await press('#cdForm .cdGo');await press('[data-demo="follow:am"]');await press('[data-demo="f.fixed"]');await press('[data-demo="both"]');await press('[data-demo="pair:saw"]');await press('.cdButtons [data-demo="back"]');await press('[data-demo="debrief"]');
  await p.evaluate(()=>learningPath.go('invoice'));assert((await title()).includes('$8,000'));for(const k of ['check','hold','when:late','trail','stop:5','call','who:buyer','q.where','next','advise','idea:split','change','cause:other'])await press('[data-inv="'+k+'"]');
  const chart='.ezTrailOrg';await p.focus(chart);await p.keyboard.press('Enter');await p.waitForTimeout(80);assert(await p.$eval('#kit',e=>e.open));await p.keyboard.press('Escape');await p.waitForTimeout(120);assert(await p.evaluate(q=>!document.querySelector('#kit').open&&document.activeElement.matches(q),chart),'the chart gives focus back');
  await p.evaluate(()=>questionRoom.start('approvals'));assert((await title()).includes('keeps calling'));await press('[data-ask="mode:1"]');await press('[data-ask="show"]');await p.evaluate(()=>learningPath.go('samewords'));for(const k of ['meet:0','who:wh','q.where','advise','idea:setting','meet:1','who:wh','q.where','advise','idea:process','side'])await press('[data-same="'+k+'"]');assert((await title()).includes('One line split them'));
  assert.equal(await p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&(a.effect.getTiming().duration||0)>50).length),0);assert.deepEqual(x.errors,[]);await x.close()
 }
 console.log('Passed keyboard. Three stories finished twice, '+stops+' focus stops, all visible, nothing moving with reduced motion.');

 // 3. Back, Forward and refresh keep the learner's place. Back closes a sheet before it leaves the page.
 {const x=await open({width:390,height:844}),p=x.p,h=()=>p.$eval('#main h1',e=>e.innerText.replace(/\s+/g,' '));
  // Tapping the main button twice in a row moves one screen, not two.
  await p.goto(site.url+'#game/shoot');await p.click('[data-game="pick:yes"]');await p.waitForTimeout(350);await p.dblclick('[data-game="next"]');assert((await h()).includes('wrong team'),'a double tap skipped a screen');await p.evaluate(()=>localStorage.clear());await p.goto('about:blank');
  // A game keeps its place. Refresh stays put, and Back takes away one move at a time, right out to the start.
  await p.goto(site.url);await p.click('[data-act="game:shoot"]');for(const k of ['pick:yes','next','next','next','ask:saw.0','ask:saw.1']){if(k==='next')await p.waitForTimeout(310);await p.click('[data-game="'+k+'"]')}const asked=()=>p.$$eval('.fgTurn',l=>l.length);assert.equal(await asked(),2);await p.reload();assert.equal(await asked(),2);
  await p.goBack();assert.equal(await asked(),1);await p.goForward();assert.equal(await asked(),2);for(let i=0;i<3;i++)await p.goBack();assert((await h()).includes('salesperson'));await p.goBack();assert((await h()).includes('wrong team'));for(let i=0;i<3;i++)await p.goBack();assert((await h()).includes('Run a tea company'));
  // Two games, one Back button. It walks back through the second one and into the first.
  await p.goto(site.url+'#game/event');for(const k of ['pick:use','next','next','next','who:it','who:am','ask:back.0']){if(k==='next')await p.waitForTimeout(310);await p.click('[data-game="'+k+'"]')}const sees=t=>p.getByText(t).first().waitFor({timeout:5000});await p.reload();await sees('Clue 1 found');await p.goBack();await p.goBack();await sees('What are you seeing?');await p.goBack();await sees('Who do you talk to first?');
  await p.goto(site.url+'#challenge');await p.click('[data-demo="shoot"]');await p.click('[data-demo="call"]');const call=await h();await p.reload();assert.equal(await h(),call);await p.goBack();assert((await h()).includes('$600 over'));await p.goForward();assert.equal(await h(),call);
  await p.click('.ezTrailOrg');assert(await p.$eval('#kit',e=>e.open));await p.goBack();await p.waitForTimeout(120);assert(!(await p.$eval('#kit',e=>e.open)));assert.equal(await h(),call);
  // A customer keeps its place too. Back walks out one step at a time.
  await p.goto(site.url+'#training');await p.click('.clHero [data-act="twins:count"]');for(const k of ['meet:0','who:wh','q.where'])await p.click('[data-same="'+k+'"]');const said=await p.innerText('#main');await p.reload();await p.waitForTimeout(60);assert.equal(await p.innerText('#main'),said);for(let i=0;i<6&&await h()!=='Practice';i++){await p.goBack();await p.waitForTimeout(60)}assert.equal(await h(),'Practice');
  await p.goto(site.url+'#library');await p.fill('#clSearch','slow close');await p.click('#clResults .clEntry');await p.waitForTimeout(80);await p.goBack();await p.waitForTimeout(80);assert.equal(await p.inputValue('#clSearch'),'slow close');
  // A long list keeps its place. Open the last one, go back, and it's still on screen.
  for(const [at,first,row] of [['#words','[data-word="group:close"]','[data-word="open:overtime"]'],['#products','','[data-product="open:bank"]']]){await p.goto('about:blank');await p.goto(site.url+at);if(first)await p.click(first);await p.click(row);await p.waitForTimeout(80);await p.goBack();await p.waitForTimeout(200);assert(await p.evaluate(q=>{const r=document.querySelector(q).getBoundingClientRect();return r.top>0&&r.bottom<innerHeight},row),at+' loses your place')}
  assert.deepEqual(x.errors,[]);await x.close()}
 console.log('Passed history. Refresh, Back, Forward, sheets and a returning search.');

 // 4. Blocked storage and damaged progress never stop the first decision.
 for(const o of [{block:true},{saved:{april:{choices:'x'},quick:7,invoice:[],samewords:'?',course:{runs:3},amStudio:{log:9}}}]){const x=await open({width:390,height:844},o);for(const r of ['','#lab','#questions','#ask/five','#ask/approvals','#meet/old','#ramp','#company','#training','#invoice','#reviews']){await x.p.goto('about:blank');await x.p.goto(site.url+r);assert((await x.p.innerText('#main')).length>80,r)}await x.p.goto(site.url+'#challenge');await x.p.click('[data-demo="shoot"]');assert((await x.p.innerText('#main h1')).includes('$600'));await x.p.goto('about:blank');await x.p.goto(site.url+'#game/books');for(let i=0;i<90;i++){const k=await plan(x.p,'books',0,false);if(!k)break;if(k==='next')await x.p.waitForTimeout(310);await x.p.click('[data-game="'+k+'"]')}assert((await x.p.innerText('#main h1')).includes('Nice work'));assert.deepEqual(x.errors,[]);await x.close()}
 console.log('Passed storage. Blocked storage and damaged progress both open and play.');
 // 5. Picking from a dropdown closes it. An iPhone opens the list of any dropdown that gets focus, so there nothing may put focus on one. On a computer, focus comes back for the keyboard.
 {const lists=[['#org','#om-case'],['#observe','#fdLesson'],['#compare','#fdCompare0'],['#compare','#fdCompare1'],['#tours','#gtTour'],['#calc','#clCase'],['#learn','#lessonPick','[data-learn="topic:people"]'],['#learn','#lessonPick','[data-learn="topic:impact"]'],['#learn','#fnCase','[data-learn="topic:math"]'],['#company','#gtCompare'],['#cases','[data-cmfilter="lens"]','.ezTrailOrg'],['#org','[data-cmfilter="value"]','.ezTrailOrg','role'],['#org','[data-cmfilter="sub"]','.ezTrailOrg','role']];let tried=0;
  for(const phone of [true,false]){const c=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1280,height:900},...(phone?{hasTouch:true,isMobile:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1'}:{})}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
   await c.addInitScript(([k,saved])=>{try{localStorage.setItem(k,saved)}catch{}window.opened=0;const f=HTMLElement.prototype.focus;HTMLSelectElement.prototype.focus=function(o){window.opened++;return f.call(this,o)}},[key,JSON.stringify({april:{choices:picks,pending:false}})]);
   for(const [page,list,first,lens] of lists){await p.goto('about:blank');await p.goto(site.url+page);if(first)await p.click(first+' >> visible=true');await p.waitForTimeout(60);if(lens){await p.$eval('[data-cmfilter="lens"]',(e,l)=>{e.value=[...e.options].map(o=>o.value).includes(l)?l:e.options[2].value;e.dispatchEvent(new Event('change',{bubbles:true}))},lens);await p.waitForTimeout(160)}await p.focus(list);await p.evaluate(()=>{window.opened=0});
    const to=await p.$eval(list,e=>[...e.options].map(o=>o.value).find(v=>v!==e.value));await p.selectOption(list,to);await p.waitForTimeout(160);
    const now=await p.evaluate(q=>({value:document.querySelector(q)?.value,on:document.activeElement?.tagName==='SELECT',opened:window.opened}),list);
    assert.equal(now.value,to,list+' did not keep the pick');if(phone){assert.equal(now.opened,0,list+' opens again on an iPhone');assert(!now.on,list+' still holds focus on an iPhone')}else assert(now.on,list+' loses the keyboard');tried++}
   assert.deepEqual(errors,[]);await c.close()}
  console.log('Passed dropdowns. '+tried+' picks, and none of them opens its list again.')}
 // 6. The voices. The page talks only after a tap, only the newest line plays, Back is quiet, and off stays off.
 {const talk=async(saved,route)=>{const x=await open({width:390,height:844},{saved}),p=x.p;if(route)await p.route('**/soundshoot.js',route);
   await p.addInitScript(()=>{window.lines=0;const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.speaker=this;if(!this.src.startsWith('data:audio/wav'))window.lines++;return play.call(this)}});
   await p.goto(site.url);return {...x,tap:async q=>{await p.waitForTimeout(320);await p.click(q)},wait:n=>p.waitForTimeout(n),lines:()=>p.evaluate(()=>window.lines),on:()=>p.evaluate(()=>!!window.speaker&&!window.speaker.paused&&!!document.querySelector('.speaking')),off:()=>p.getAttribute('[data-game="sound"]','aria-pressed')}};
  let x=await talk(null);await x.tap('[data-act="game:shoot"]');await x.tap('[data-game="pick:yes"]');await x.tap('[data-game="next"]');await x.wait(900);assert(await x.on(),'the first person to talk is heard');
  await x.tap('[data-game="next"]');await x.wait(150);assert(!await x.on(),'moving on stops the voice');await x.tap('[data-game="next"]');await x.tap('.fgAsk');await x.wait(1200);assert(await x.on());let n=await x.lines();
  await x.tap('[data-game="back"]');await x.wait(1200);assert.equal(await x.lines(),n,'Back is quiet');await x.tap('.fgFace');await x.wait(200);assert.equal(await x.lines(),n+1,'a face says it again');
  await x.tap('[data-game="sound"]');await x.tap('.fgAsk');await x.wait(1200);assert.equal(await x.lines(),n+1,'off is off');await x.p.reload();await x.p.evaluate(()=>gameRoom.open('shoot'));assert.equal(await x.off(),'false','off is remembered');assert.deepEqual(x.errors,[]);await x.close();
  x=await talk({games:{skip:true}},r=>r.abort());await x.p.evaluate(()=>gameRoom.open('shoot'));await x.tap('[data-game="pick:yes"]');await x.tap('[data-game="next"]');await x.wait(900);assert(!await x.on());assert((await x.p.innerText('#main')).includes('The ads got paid with a Sales card'),'the words are there without the sound');await x.close();
  console.log('Passed the voices. They start after a tap, stop when you move on, and stay off when you turn them off.')}
 await browser.close();site.close();console.log('All browser checks passed.')
})().catch(e=>{console.error(e.message||e);process.exit(1)});
