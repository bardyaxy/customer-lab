// Everyday words in, the right page out. A few plain rules run in the browser. Nothing is sent or saved.
const finder=(()=>{
 const skip=new Set('a an and any are as at be been but by can could did do does for from get gets getting go goes got had has have how i if in into is it its me my need needs of on or our should so still than that the their them then there they this to too us want was we were what when where which who whose why will with would you your not no don t s re ve keep keeps kept about always happen happens happened happening problem problems issue issues help thing things something'.split(' '));
 // Words people use for the same idea. The first spelling a learner tries should work.
 const same=['pay paid payment payable settl unpaid','supplier vendor','late slow delay overdue wait behind stuck','hir headcount staff recruit capacity','stock inventor warehous shipment truck goods deliver','wrong incorrect error mistake mislabel miscod','duplicat double twice','customer buyer retailer client','away absent absenc holiday vacation backup sick','approv signoff permission authoriz','subscription software licens renew contract','spend spent cost expens charg purchas','overspend overage exceed','report spreadsheet dashboard export','reconcil match','cash money bank','fraud polic abuse','trip travel hotel flight','proof receipt evidenc','profit margin','meal dinner lunch','ledger netsuite books erp','ad ads advertis campaign','reimburs repay','employee rep cardholder','bill invoic','person people team','boss manager','learn study lesson','save saving'].map(x=>x.split(' '));
 const norm=t=>String(t??'').toLowerCase().replace(/(\d),(?=\d)/g,'$1').replace(/[’']/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک');
 const words=t=>norm(t).match(/[a-z0-9]+|[\u0600-\u06ff]+/g)||[];
 // Take off common endings, so "paying", "approver" and "reconcile" meet "payment", "approval" and "reconciliation".
 function stem(w){
  if(/[^a-z]/.test(w)||w.length<4)return w;
  let s=w.replace(/([^s])s$/,'$1');
  for(const end of ['ations','ation','ments','ment','ings','ing','ies','ed','er','or','al','ly','y','e'])if(s.endsWith(end)&&s.length-end.length>=(end==='ing'?3:4)){s=s.slice(0,-end.length);break}
  return s
 }
 const near=t=>[...new Set(same.filter(g=>g.some(x=>t.length>2&&(x===t||x.startsWith(t)&&t.length>3||t.startsWith(x)&&x.length>3))).flat())];
 const hits=(list,t)=>list.some(w=>t.length<3?w===t:/[\u0600-\u06ff]/.test(t)?w.includes(t):w.startsWith(t));
 function parse(query){
  const all=words(query),kept=all.filter(w=>!skip.has(w)),list=kept.length?kept:all;
  return [...new Set(list.map(stem))].map(t=>({t,also:near(t).filter(x=>x!==t)}))
 }
 // Rows are [action, name, note, more]. "More" holds plain words a person might type that the page doesn't show.
 function score(tokens,q,[,name,note,more='']){
  const n=words(name),d=words(note),m=words(more);let total=0,met=0;
  for(const {t,also} of tokens){
   const best=Math.max(hits(n,t)?6:0,hits(m,t)?4:0,hits(d,t)?3:0,also.some(x=>hits(n,x))?3:0,also.some(x=>hits(m,x))?2:0,also.some(x=>hits(d,x))?1.5:0);
   if(best){met++;total+=best}
  }
  const whole=norm(q).trim();if(whole.length>2){if(norm(name).includes(whole))total+=8;else if(norm(more+' | '+note).includes(whole))total+=5}
  return {met,total}
 }
 function pick(query,groups){
  const tokens=parse(query);if(!tokens.length)return {groups:[],close:false};
  const rated=groups.map(([icon,label,rows])=>({icon,label,rows:rows.map(row=>({row,...score(tokens,query,row)}))}));
  const most=Math.max(0,...rated.flatMap(g=>g.rows.map(r=>r.met)));if(!most||most<tokens.length/2)return {groups:[],close:false};
  const top=Math.max(...rated.flatMap(g=>g.rows.filter(r=>r.met===most).map(r=>r.total)));
  const kept=rated.map(g=>({...g,rows:g.rows.filter(r=>r.met===most&&r.total>=top*.3).sort((a,b)=>b.total-a.total).slice(0,7)})).filter(g=>g.rows.length).sort((a,b)=>b.rows[0].total-a.rows[0].total);
  return {groups:kept.map(g=>[g.icon,g.label,g.rows.map(r=>r.row)]),close:most<tokens.length}
 }
 // Plain words for pages whose own title uses the finance name.
 const plain={
 'game:shoot':'easy, first game, over budget, wrong report, wrong department','game:ai':'easy, ai bill, chatgpt, claude, tokens, software cost went up','product:ai':'ai bill, tokens, chatgpt, claude, openai, anthropic, gemini','game:boxes':'easy, overdue bill, late payment, supplier waiting, someone left','game:bill':'medium, pay a supplier, paying a vendor, short delivery, late truck','game:jars':'medium, missing stock, wrong count, typo, wrong order','game:event':'hard, missing charge, sync error, report is wrong','game:books':'hard, slow close, month end, weekend, approver away',
  'nav:invoice':'pay a supplier, paying a vendor, late invoice, missing stock, short delivery, bill is wrong, accounts payable, purchase order, 882','learn:basics:0':'how accounting works, where money goes, new to finance','nav:company':'simulation, month, hire a rep, order stock, cash, budget, headcount','nav:workplace':'what each person sees','nav:levers':'headcount, hiring, do we need another person, slow close, overtime, capacity','nav:calc':'hours saved, cost of the problem, savings, return',
  'nav:variations':'slow close, hidden cause, find the cause','nav:compare':'slow close, two causes','nav:samewords':'missing stock, late reports, spreadsheet, two customers','map':'who approves, who decides, who owns, stakeholders, departments, reporting lines','map:ads':'wrong department, who knew, when did they know','nav:tours':'demo, screens, how it works','nav:sim':'roleplay, live call','nav:observe':'example call, demo call',
  'case:receipts':'slow close, chasing people, lost receipt, no proof, photo of receipt','case:coding':'slow close, wrong department, wrong category, mislabeled, budget is wrong','case:sync':'slow close, rejected, not in netsuite, missing from the books, duplicate, posted twice','case:cutoff':'slow close, wrong month, late cost, pending charges','case:close':'slow close, late close, weekend work, headcount, reviewer away','case:rules':'fraud, policy abuse, dinner, meals over the limit','case:overspend':'over budget, spent too much, no limit, fraud','case:repay':'employee paid personally, own money, out of pocket, pay back an employee, slow repayment','case:commit':'signed without approval, surprise invoice, agency contract, purchase order','case:approvals':'pay a supplier, late invoice, late payment, supplier waiting, approver away, unpaid bill','case:delivery':'missing stock, short shipment, pay a supplier, wrong quantity, inventory, bill is wrong','case:renewal':'software subscriptions, too many tools, cancel, auto renew','case:travel':'hotel, flights, booking, trip','case:visibility':'how much budget is left, asking for reports, export, dashboard','case:collections':'customer already paid, customer paid, unmatched payment, reminder sent by mistake, duplicate, counted twice','case:funding':'move cash between accounts, not enough in the account','case:entry':'headcount, hiring, typing bills, retyping, duplicate payment, double payment',
  'guide:media':'wrong department, budget is wrong, over budget, wrong report','guide:receipts':'lost receipt, chasing people, slow close, proof','guide:supply':'missing stock, pay a supplier, short shipment, late delivery','guide:people':'approver away, late payment, headcount, backup','guide:period':'slow close, wrong month, late cost, accrual','guide:growth':'headcount, hiring, another rep, capacity, stock'
 };
 return {pick,parse,stem,plain}
})();
