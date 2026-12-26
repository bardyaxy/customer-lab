// A word that has its own page gets a dotted line, once on each page.
const wordHelp=(()=>{
 // These turn up in ordinary sentences with an everyday meaning, so they stay plain.
 const plain=new Set(['Budget','Credit','Debit','Asset']),aliases={};let rx=null;
 function ready(){
   for(const w of financeWords.words)if(!plain.has(w.name))for(const part of w.name.split(' · '))aliases[part.toLowerCase()]=w.name;
   Object.assign(aliases,{ledger:'GL · General ledger',reconcile:'Reconciliation',reconciling:'Reconciliation',accrue:'Accrual',accruals:'Accrual',posted:'Posting',posts:'Posting',syncs:'Sync',synced:'Sync',syncing:'Sync',receipts:'Receipt',invoices:'Invoice',exceptions:'Exception',commitments:'Commitment',vendors:'Vendor',reimbursements:'Reimbursement',coded:'Coding','month end':'Month end close'});
   rx=new RegExp('\\b('+Object.keys(aliases).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-term]');if(!el)return;
   const k=el.dataset.term;
   professor.open(k);
 });
 function explain(){
   if(!document.createTreeWalker)return;
   if(!rx)ready();
   const found=new Set();
   for(const para of main.querySelectorAll('.lnExplain>p,.lnCard>p,.lnCard li,.lnPanel>p,.lnTalk blockquote,#fnLab .fnIntro p,#fnLab .fnIntro blockquote,.lnPortrait blockquote')){
     const walker=document.createTreeWalker(para,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
     for(const text of nodes){
       if(text.parentElement.closest('button,a'))continue;
       const pieces=[];let last=0;
       for(const hit of text.nodeValue.matchAll(rx)){
         const k=aliases[hit[0].toLowerCase()];
         if(found.has(k))continue;
         found.add(k);
         const b=document.createElement('button');b.type='button';b.className='lnTerm';b.textContent=hit[0];b.dataset.term=k;
         b.title='Explain '+k;b.setAttribute('aria-label','Explain '+hit[0]);
         pieces.push(text.nodeValue.slice(last,hit.index),b);last=hit.index+hit[0].length;
       }
       if(last)text.replaceWith(...pieces,text.nodeValue.slice(last));
     }
   }
 }
 return {explain}
})();
function explainTerms(){wordHelp.explain()}
