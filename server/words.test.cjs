// Finance words. Every word is complete, every number in every picture adds up, and every button leads somewhere.
const {load}=require('./harness.cjs');
const run=()=>{
 const {groups,words:list}=financeWords,persian=/[\u0600-\u06ff]/;
 // 1. Nothing is missing, and every link points at something real.
 assert.equal(groups.length,9);assert(list.length>=66);
 assert.equal(new Set(list.map(w=>w.id)).size,list.length,'two words share an address');
 for(const g of groups){assert(g[1]&&g[2].endsWith('?')&&paths[g[3]]&&g[5],g[0]);assert(list.filter(w=>w.g===g[0]).length>=4,g[0]+' is nearly empty')}
 const names=new Set(list.map(w=>w.name)),spoken=[];
 for(const w of list){
  for(const k of ['line','simple','like','here','hear','am','vp'])assert(typeof w[k]==='string'&&w[k].length>8,w.name+' '+k);
  assert(groups.some(g=>g[0]===w.g),w.name+' has no group');assert(persian.test(w.fa),w.name+' has no Persian');
  assert(names.has(w.mix[0])&&w.mix[0]!==w.name&&w.mix[1].length>12,w.name+' mixes with nothing');
  assert.equal(w.who.length,2,w.name);for(const [r,why] of w.who)assert(roles[r]&&why.length>10,w.name+' '+r);
  assert(productNotes.all[w.ramp[0]]&&w.ramp[1].length>20,w.name+' leads to no product');
  for(const q of [w.am,w.vp]){assert(q.endsWith('?'),w.name+' asks nothing: '+q);assert(!/\bramp\b/i.test(q),w.name+' asks a customer about Ramp');spoken.push(q)}
  assert(!/\bramp\b/i.test(w.hear),w.name+' hears about Ramp');assert(w.hear.length<90,w.name+' says too much at once');
 }
 // The same question under two words teaches less than two questions.
 for(const q of spoken)assert.equal(spoken.filter(x=>x===q).length,1,'asked twice: '+q);
 // 2. Every picture draws, and its numbers agree with each other.
 const num=t=>Number((String(t).match(/-?\d[\d,]*(?:\.\d+)?/)||['NaN'])[0].replace(/,/g,'')),money=t=>[...String(t).matchAll(/\$(\d[\d,]*)/g)].map(m=>Number(m[1].replace(/,/g,'')));let sums=0;
 function add(p,at){
  const html=pictures.draw(p);clean(html,at);assert(html.length>60,at);const [type,...x]=p;
  if(type==='stack'){const [,total,parts]=x,n=parts.reduce((s,q)=>s+q[1],0);assert(n===total||n>total&&parts.some(q=>q[3]==='bad'),at+' parts make '+n+' of '+total);for(const q of parts)assert(num(q[2])===q[1],at+' says '+q[2]+' for '+q[1]);const said=num(x[0].replace(/^One case.*\$/,'$'));assert(said===total,at+' is labeled '+x[0]);sums++}
  if(type==='bars')for(const q of x[0]){assert.equal(num(q[2]),q[1],at);sums++}
  if(type==='fall'){const rows=x[0],end=rows[rows.length-1];assert(end[2],at);assert.equal(rows.slice(0,-1).reduce((s,q)=>s+q[1],0),end[1],at+' doesn’t add up');sums++}
  if(type==='books')for(const [name,rows] of x[0]){if(rows.some(r=>r[3]==='bad'))continue;const side=i=>rows.reduce((s,r)=>s+(r[i]?num(r[i]):0),0);assert.equal(side(1),side(2),at+' '+name+' doesn’t balance');sums++}
  if(type==='sides'&&x[2]&&/^(?:Still )?\$[\d,]+(?: of things| minus| in all)/.test(x[2]))assert.equal(money(x[2])[0],x[0][1].reduce((s,r)=>s+num(r[1]),0),at+' '+x[2]);
  if(type==='sides'&&/leaves/.test(x[2]||'')){const [a,b,c]=money(x[2]);assert.equal(a-b,c,at)}
  if(type==='sum'){
   const parts=x[0].map(t=>t.split('|')),out=parts[parts.length-1][0];if(!/\d/.test(out))return;
   let v=0,minutes=false;for(const [t] of parts.slice(0,-1)){const n=num(t.replace('−','-').replace(/^- /,'-'));if(/minute/.test(t))minutes=true;v=/^[×÷]/.test(t)?t[0]==='×'?v*n:v/n:/^at /.test(t)?v*n:v+(/^−/.test(t)?-Math.abs(n):n)}
   if(minutes&&!/minute/.test(out))v/=60;if(/%/.test(out))v*=100;
   assert.equal(Math.round(v*10)/10,num(out),at+': '+x[0].join(' ')+' makes '+v);sums++}
 }
 for(const g of groups)add(g[4],g[0]);
 for(const w of list){add(w.pic,w.name);if(w.flip){assert(w.flip[2].length>20,w.name);add(w.flip[1],w.name+' after');assert.notDeepEqual(w.flip[1],w.pic,w.name+' changes nothing')}if(w.books)add(['books',w.books[0]],w.name+' books')}
 for(const [k,p] of Object.entries(productNotes.all))add(p.size[0],k);
 assert(list.filter(w=>w.flip).length>=50,'too few words let you change a fact');
 // 3. The page: every group, every word, every flip, in both languages, and the pager walks through all of them.
 learningPath.go('words');assert(html().includes('Finance words'));$('wdBody').querySelector=()=>null;
 for(const g of groups){press('word','group:'+g[0]);const seen=$('wdBody').innerHTML;clean(seen,g[0]);for(const w of list.filter(w=>w.g===g[0]))assert(seen.includes('data-word="open:'+w.id+'"'),w.name+' isn’t in its group')}
 press('word','open:'+list[0].id);
 for(const [i,w] of list.entries()){
  assert.equal(professor.at(),w.id);assert(words().includes(w.simple.slice(0,30)),w.name);assert(html().includes(safe(w.am))&&html().includes(safe(w.vp)),w.name);assert(!html().includes('wdPersian'));
  press('word','fa');assert(html().includes(w.fa),w.name);press('word','fa');
  if(w.flip){press('word','flip');assert(html().includes(safe(w.flip[2])),w.name);press('word','flip')}
  const next=list[i+1];if(next){assert(html().includes('data-word="open:'+next.id+'"'),w.name+' has no next');press('word','open:'+next.id)}
 }
 press('word','front');assert.equal(professor.at(),'');
 // 4. Its address opens it, and an address that doesn't exist opens the front.
 for(const [hash,id] of [['#words/accrual','accrual'],['#words/accounts-payable','accounts-payable'],['#words','']  ,['#words/nothing','']]){location.hash=hash;learningPath.init();assert.equal(view,'words');assert.equal(professor.at(),id,hash)}
 location.hash='';
 // 5. The sheet: a word from the middle of something else opens on top, and the page underneath stays put.
 learningPath.go('challenge');press('act','professor:Accrual');assert.equal(view,'challenge');assert(dlg.innerHTML.includes('Accrual')&&dlg.innerHTML.includes('isSheet'));clean(dlg.innerHTML,'sheet');
 press('act','professor');assert(dlg.innerHTML.includes('wdIndex'),'the sheet has no front');dlg.close();
 for(const n of names){professor.open(n);assert(dlg.innerHTML.includes(safe(professor.term(n).line)),n);dlg.open=false}
 // 6. Finding a word: by its short name, by what it means, by what people say, and in Persian.
 learningPath.go('words');
 const find=q=>{for(const f of listeners.input)f({target:{id:'wdSearch',value:q,closest:()=>null}});return [...$('wdBody').innerHTML.matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1])};
 for(const [q,want] of [['AP','AP · Accounts payable'],['accounts receivable','AR · Accounts receivable'],['PO','PO · Purchase order'],['net 30','Payment terms'],['wire','ACH'],['opex','Operating expense'],['amortization','Prepaid expense'],['working capital','Working capital'],['late bill','Approval routing'],['بودجه','Budget'],['journal','Journal entry'],['subsidiary','Entity'],['three way match','Three way match']])assert(find(q).includes(want),q+' misses '+want+'. Got '+find(q).join(', '));
 assert.equal(find('AP')[0],'AP · Accounts payable');find('zzqx');assert($('wdBody').innerHTML.includes('Nothing by that name'));find('<b>x</b>');assert(!$('wdBody').innerHTML.includes('<b>x'));find('');
 // 7. Plain copy.
 const all=JSON.stringify(financeWords);assert(!/\w\s?—\s?\w/.test(all),'a long dash');for(const bad of [/\bnot just\b/i,/\bleverage\b/i,/\bstreamline/i,/\bstakeholder/i,/\bseamless/i,/\brobust\b/i,/\bempower/i,/\butiliz/i,/\bdoes not\b/,/\bcannot\b/,/\bdo not\b/])assert(!bad.test(all),'stiff wording '+bad);
 console.log('Checked '+list.length+' words in '+groups.length+' groups, '+sums+' sums in the pictures, both languages, the sheet, the addresses and the search.');
};
load(run);
