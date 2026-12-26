// The Library search. Someone who doesn't know the official name should still find the page.
const {load}=require('./harness.cjs');
const run=()=>{
 view='library';render();
 const box=$('clSearch'),out=$('clResults');assert(out.innerHTML.includes('The $8,000 bill')&&out.innerHTML.includes('Six quick lines'),'the Library opens with its groups');
 const look=t=>{box.value=t;box.oninput();clean(out.innerHTML,'search '+t);return out.innerHTML},names=h=>[...h.matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1].replace(/&amp;/g,'&').replace(/&#39;/g,'’'));
 // 1. Everyday words lead somewhere useful. The first few results hold the page a person would want.
 const wants={
  'slow close':['Slow month end close','Missing receipts','Incorrect coding','Sync errors'],'pay a supplier':['The $8,000 bill'],'paying a supplier':['The $8,000 bill'],'late invoice':['Stalled invoices'],'who approves':['Org chart'],
  headcount:['Growth lab','Retail expansion'],hiring:['Growth lab','Retail expansion'],reconcile:['Reconciliation'],'wrong department':['Follow one transaction','Incorrect coding'],'budget wrong':['Campaign budget','Incorrect coding'],stock:['Partial delivery','Run the company'],'missing stock':['Same words, different problems','Partial deliveries'],
  duplicate:['Sync errors'],'customer paid':['Unmatched payments'],'employee paid personally':['Slow reimbursements'],'software subscriptions':['Missed renewals'],'approver away':['Approval coverage','Stalled invoices'],'supplier waiting':['Stalled invoices'],fraud:['Policy exceptions'],hotel:['Travel over budget'],
  Controller:['Controller'],CFO:['CFO'],'bill pay':['Bill Pay'],'invoice 882':['Invoice 882'],accrual:['Accrual'],ap:['AP · Accounts payable'],po:['PO · Purchase order'],ramp:['Product tours'],'month end':['Month end close']
 };
 for(const [q,list] of Object.entries(wants)){const got=names(look(q));for(const n of list)assert(got.includes(n),q+' misses '+n+'. Got '+got.slice(0,8).join(', '));assert(got.length<=40,q+' returns '+got.length)}
 assert.equal(names(look('invoice 882'))[0],'Invoice 882');assert.equal(names(look('Bill Pay'))[0],'Bill Pay');
 // Capitals, spaces, punctuation and endings don't matter.
 for(const [a,b] of [['  SLOW   Close? ','slow close'],['the approvals','approval'],['Invoices','invoice']])assert(names(look(a)).includes(names(look(b))[0]),a);
 // Persian words reach the bilingual tutor.
 assert(names(look('بودجه')).includes('Budget'));
 // 2. Every page the Library lists can be found by its own name, and every result opens something.
 const every=[...look('').matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1].replace(/&amp;/g,'&'));assert(every.length>=25);
 for(const n of every)assert(names(look(n)).includes(n),n+' cannot be found by name');
 for(const n of [...professor.names(),...Object.keys(tools).map(toolName),...Object.keys(roles).map(roleName),...cases.map(c=>c.name)])assert(names(look(n)).some(x=>x.replace('’',"'")===n.replace('’',"'")),n+' cannot be found by name');
 for(const q of Object.keys(wants))for(const m of look(q).matchAll(/<button[^>]*class="clEntry"[^>]*>/g))assert(/data-(?:act|kit)="[^"]+"/.test(m[0]),m[0]);
 // 3. A dead end offers a way on, and typed text is never treated as markup.
 const none=look('zzqx');assert(none.includes('Nothing found')&&none.includes('data-find="slow close"'));
 look('<img src=x onerror=alert(1)>');assert(!out.innerHTML.includes('<img'));assert(look('the').length>0);assert(look('?!').includes('Nothing found'));
 const half=look('purple invoice');assert(half.includes('come closest')&&names(half).includes('Invoice 882'));
 // 4. A suggestion fills the box and runs the search.
 look('zzqx');box.focus=noop;press('find','who approves');assert.equal(box.value,'who approves');assert(names(out.innerHTML).includes('Org chart'));
 console.log('Checked '+Object.keys(wants).length+' everyday searches, '+every.length+' Library pages by name, every term, role, product and problem, and what a dead end offers.');
};
load(run);
