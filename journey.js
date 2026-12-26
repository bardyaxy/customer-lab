// The handoff shown after each day uses only that day's facts, never subsequent choices.
function groveJourney(s){
 const a=s.a,h=s.history.at(-1),{count:q,money:d}=aprilModel;
 const bill=()=>d(s.order*5);
 const mark=()=>s.scoped?'Marketing':'Sales';
 const supplier=()=>q(s.order)+' cases · '+bill();
 const ordered=()=>q(s.order-600)+' cases · '+d((s.order-600)*5);
 const cleared=()=>d(a.card)+' posted to the company card';
 const outside='Outside Ramp in this company';
 switch(s.day){
  case 1:return [s.people+' field '+(s.people===1?'rep':'reps')+' hired','No card access granted yet',d(s.people*2400)+' payroll due April 26','No payroll entry until the pay run'];
  case 2:return [s.people+' '+(s.people===1?'buyer gets':'buyers get')+' purchasing access',s.scoped?'Launch funds · Marketing default':'Shared field card · Sales default','Check the department on the first charge','A spending permission creates no expense'];
  case 3:return ['PO 104 · '+supplier(),'Imported order for later bill matching','Track '+bill()+' as committed','Purchase Order · No ledger impact'];
  case 4:return ['PO 104 · Approval coverage',s.backup?'Authorized backup in the approval route':'One approver on the bill route','Review the match before approving any bill','No vendor bill received yet'];
  case 5:return [s.training?'Rep practices sending proof':'Rep reads the weekly reminder','Receipt required for launch supplies','Check for an itemized receipt and purpose','No purchase has happened yet'];
  case 6:return ['Display Works · 12 displays × $30',s.training?'$360 · Receipt attached':'$360 · Receipt missing','Marketing · '+(s.training?'Evidence checked':'Exception approved, proof requested'),'Credit Card Transaction · $360'];
  case 7:return [d(s.adPlan)+' media plan','Review available funds for this campaign','Keep the plan separate from actual spend','The plan creates no journal entry'];
  case 8:return ['Agency may request $600 extra','Card capacity · '+d(s.adPlan+(s.limit?0:600)),'Compare cleared charges with '+d(s.adPlan),'A spending limit creates no liability'];
  case 9:return ['Truck 1 · 600 cases counted','600 of '+q(s.order)+' received against PO 104','Verify a $3,000 inventory increase','Item Receipt · '+ordered()+' still to arrive'];
  case 10:return ['Bill 882 · '+supplier(),'Three way match · '+d((s.order-600)*5)+' not verified','Hold the full bill pending receipt','Inventory $3,000 · No Vendor Bill yet'];
  case 11:return ['Field Media · '+d(s.adCost),mark()+' · '+(s.limit?'At limit':'$600 over plan'),'Marketing report shows '+d(a.ads),'Credit Card Transaction · '+d(s.adCost)+' in '+mark()];
  case 12:return [s.split?'600 now and 200 later':'One delivery of up to 800 cases',outside,'Wait for the retailer to accept the goods','No sales invoice yet'];
  case 13:return [s.rush?'Truck 2 · '+ordered():'Supplier confirms April 18',s.rush?'Full quantity verified · $400 service charge':'Bill 882 still waiting for '+ordered(),s.rush?'Review the separate service cost':'Keep the bill on hold',s.rush?'Item Receipt and Credit Card Transaction':'Inventory still $3,000'];
  case 14:return [q(s.first)+' cases accepted by the retailer',outside,'Invoice '+d(s.first*12)+' · Release '+d(s.first*5)+' of stock','Customer invoice and inventory fulfillment'];
  case 15:return ['West Hotel · $180 paid '+(s.personal?'personally':'by company card'),s.personal?'Manual Pay claim · Approved':'Cleared card transaction','Field travel · '+(s.personal?'Rep is owed $180':'No employee claim'),s.personal?'Vendor Bill · Employee as vendor':'Credit Card Transaction · $180'];
  case 16:return [d(s.adCost)+' campaign reviewed',mark()+' was used on the original charge',a.wrong?'Department review deferred':s.scoped?'Marketing report verified':'Correct Sales to Marketing in the ledger',d(a.ads)+' in Marketing · '+d(a.wrong)+' in Sales'];
  case 17:return [s.personal?s.wait?'Rep will wait until April 26':'Rep receives $180':'Rep confirms no claim',s.personal?'Manual Pay · Settlement outside Ramp':'Trip already on the company card',a.employee?'Employee still owed $180':'No employee balance remaining',s.personal&&!s.wait?'Bill Payment · $180':'No additional posting'];
  case 18:return ['Both trucks accounted for · '+supplier(),'Full quantity matched to 882','Verify both receipts against PO 104',d(a.stock)+' left in inventory · '+d(a.ar)+' due from buyers'];
  case 19:return ['Creative work reserved · '+d(s.creative),'No card charge for the shoot yet','Actual media plus creative · '+d(s.adCost+s.creative),'Wait for delivery before recognizing cost'];
  case 20:return [q(s.second)+' of '+q(s.demand)+' cases delivered',outside,'Sales '+d(s.second*12)+' · Cost '+d(s.second*5),'Customer balance now '+d(a.ar)];
  case 21:return ['Buyer sends '+d(s.first*6),'Collections handled in NetSuite here',a.deposit?'Find remittance before sending a reminder':'Apply payment to the April 14 invoice',a.deposit?'Temporary liability · '+d(a.deposit):'Customer payment · '+d(s.first*6)];
  case 22:return [s.credit?'Buyer takes a $120 payment credit':'Buyer keeps normal terms','Collections handled in NetSuite here','Unapplied cash $0 · Confirm open invoices',d(a.ar)+' due across all customers'];
  case 23:return ['Bill 882 · '+bill(),s.backup?'Backup approves matched bill':'Substitute approves after escalation','Replace the temporary liability with a vendor balance','Vendor Bill · '+d(a.ap)+' outstanding'];
  case 24:return ['Supplier expects '+bill(),a.ap?'Payment scheduled · April 25':'Payment complete · April 24',a.ap?'Wait for settlement':'Verify the bank movement',a.ap?'Bill remains open · '+bill():'Bill Payment · '+bill()];
  case 25:return ['Supplier confirms settlement','Bill 882 · Paid','Match the bank debit to the payment','Open vendor balance $0 · No new expense'];
  case 26:return ['Field team receives '+d(a.wages)+' in payroll',s.wait?'Manual Pay claim settled outside Ramp':'Payroll runs outside Ramp','Separate wages from any employee repayment','Payroll entry'+(s.wait?' and $180 employee payment':'')];
  case 27:return ['$360 display receipt located','Evidence attached to the original purchase',s.training?'Confirm the earlier match':'Close the outstanding proof request','Original $360 expense unchanged'];
  case 28:return ['Creative work received · '+d(s.creative),d(a.card+s.late)+' cleared card activity','Investigate '+d(s.late)+' awaiting approval',cleared()];
  case 29:return ['Creative service belongs to April',s.accrued?'Accrual review · Eligible unsynced charge':'Approval complete · Actual charge synced',s.accrued?'Schedule the reversal before final posting':'Verify one expense in the correct period',(s.accrued?'Journal Entry':'Credit Card Transaction')+' · '+d(a.creative)];
  case 30:return ['Close checklist signed','Card activity reconciled to posted spend'+(s.accrued?' and accrual':' '),h.entries.length?'Correct department before locking April':'Check cash, departments and cutoff','April closed · '+d(h.after.profit)+' net income'];
 }
}
