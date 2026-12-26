// Ramp products. Every product says how it helps, who it helps and why they care, and every link goes to Ramp's own pages.
const {load}=require('./harness.cjs');
const run=()=>{
 const {groups,all,stories}=productNotes,keys=groups.flatMap(g=>g[3]),parts=['Uses it','Does the work','Signs off','Feels it'];
 // 1. Every product in the lab has a full page and sits in one group.
 assert.deepEqual([...keys].sort(),Object.keys(tools).sort());assert.equal(new Set(keys).size,keys.length);assert.deepEqual(Object.keys(all).sort(),[...keys].sort());
 const questions=[],cares={};
 for(const [k,p] of Object.entries(all)){
  for(const f of ['line','pain'])assert(p[f].length>20,k+' '+f);
  assert(p.before.length===3&&p.after.length===3,k);for(const s of [...p.before,...p.after])assert((roles[s[0]]||paths[s[0]])&&s[1].length>5,k+' '+s);
  assert(p.how.length>=4&&p.who.length>=3&&p.hear.length>=3&&p.ask.length===3&&p.cant.length>=2&&p.need.length>=2&&p.goes.length===2&&p.links.length>=1,k+' is thin');
  assert.equal(new Set(p.who.map(w=>w[0])).size,p.who.length,k+' repeats a person');assert(p.who.some(w=>w[1]==='Signs off'),k+' has nobody who decides');
  for(const [r,t,now,better,care] of p.who){assert(roles[r]&&parts.includes(t)&&now&&better&&care,k+' '+r);(cares[r]||=[]).push(k)}
  for(const [r,q] of p.ask){assert(roles[r]&&q.endsWith('?'),k+' '+q);assert(!/\bramp\b/i.test(q),k+' asks a customer about Ramp');questions.push(q)}
  for(const t of p.hear)assert(!/\bramp\b/i.test(t),k+' '+t);
  for(const [x,t] of p.goes)assert(all[x]&&x!==k&&t.length>15,k+' goes with '+x);
  for(const [t,u] of p.links)assert(t&&/^https:\/\/(?:support\.)?ramp\.com\//.test(u),k+' '+u);
 }
 assert.equal(new Set(questions).size,questions.length,'the same question twice');
 for(const r of Object.keys(roles))assert(cares[r],roleName(r)+' cares about nothing');
 for(const [name,what,steps] of stories){assert(name&&what&&steps.length>=4,name);for(const [k,t] of steps)assert(all[k]&&t.length>15,name+' '+k)}
 const text=JSON.stringify(productNotes);assert(!/\w\s?—\s?\w/.test(text));for(const bad of [/\bguarantee/i,/\bsave[sd]? (?:you )?\$|\bsaves? \d/i,/\bnot just\b/i,/\bleverage\b/i,/\bstreamline/i,/\bseamless/i,/\bempower/i,/\bdoes not\b/,/\bcannot\b/])assert(!bad.test(text),'a promise or stiff wording '+bad);
 // 2. The front, three ways, and every person.
 learningPath.go('products');for(const k of keys)assert(html().includes('data-product="open:'+k+'"'),k);
 press('product','by:person');for(const r of Object.keys(roles)){press('product','who:'+r);for(const k of cares[r])assert(html().includes('data-product="open:'+k+'"'),r+' '+k);assert(words().includes(roles[r][3]))}
 press('product','by:order');for(const s of stories)assert(html().includes(safe(s[0])));press('product','by:product');
 // 3. Every page, its optional check, and the pager from first to last.
 press('product','open:'+keys[0]);
 for(const [i,k] of keys.entries()){
  assert.equal(productGuide.at(),k);const p=all[k],seen=words();for(const h of ['Who it helps','How big is it','On a call','If they push back'])assert(seen.includes(h),k+' '+h);
  for(const [r,,,,care] of p.who)assert(html().includes(safe(care)),k+' '+r);
  if(html().includes('data-product="guess:')){press('product','guess:'+productStudy[k].distractors[0]);assert(html().includes(safe(productStudy[k].why)),k)}
  const next=keys[i+1];if(next){assert(html().includes('data-product="open:'+next+'"'));press('product','open:'+next)}
 }
 press('product','front');assert.equal(productGuide.at(),'');
 // 4. Addresses, and every older way in.
 for(const [hash,k] of [['#products/bill','bill'],['#products',''],['#products/nothing','']]){location.hash=hash;learningPath.init();assert.equal(view,'products');assert.equal(productGuide.at(),k,hash)}
 location.hash='';
 press('act','product:budget');assert.equal(productGuide.at(),'budget');press('act','learn:products:sync');assert(view==='products'&&productGuide.at()==='sync');studyGuide.open('products');assert(view==='products'&&!productGuide.at());
 memory.studyPlace={topic:'products',focus:'cards'};learningPath.go('learn');assert(view==='products'&&productGuide.at()==='cards','an older saved place opens');
 press('act','words:invoice');assert(view==='words'&&professor.at()==='invoice');
 console.log('Checked '+keys.length+' products, '+Object.keys(cares).length+' people, '+questions.length+' questions, '+stories.length+' stories and every older way in.');
};
load(run);
