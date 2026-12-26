// One practice question for each product. Everything else about a product is in productnotes.js.
const productStudy={
 expenses:{
  probe:"What was missing on the last charge you chased?",
  test:"The company paid for a booth on its card. Finance has the right department, but the itemized confirmation is still in the rep’s inbox. Where would you start?",
  distractors:["repay","coding"],
  why:"Match the proof to the charge. The rep paid nothing personally, and changing a department label would leave the receipt missing.",
  caseId:"receipts"
 },
 coding:{
  probe:"Where did you first see the wrong department on that charge?",
  test:"Every charge on a dedicated events card needs the same department correction before export. The charges follow policy and transfer successfully. What should you inspect first?",
  distractors:["sync","policy"],
  why:"Fix the label at its source. The systems exchange records successfully, and checking a spending rule would answer a different question.",
  caseId:"coding"
 },
 sync:{
  probe:"Can you show me what that same charge looks like on each side?",
  test:"Charges have the correct labels in Ramp. Since the accounting system replaced an account, those records fail to post every day. What do you check first?",
  distractors:["coding","accrual"],
  why:"Inspect the connection and destination mapping. A new category rule would change good data. A temporary month end entry would leave the recurring failure unresolved.",
  caseId:"sync"
 },
 accrual:{
  probe:"Which costs did you know were coming when you closed December?",
  test:"A December charge is correctly labeled. There is no connection error, but final review will finish in January. Which option should the controller examine for December reporting?",
  distractors:["sync","coding"],
  why:"The issue is which period carries the expense. Neither changing the labels nor repairing a working connection addresses that timing decision.",
  caseId:"cutoff"
 },
 policy:{
  probe:"What did each manager look at?",
  test:"Every meal has a receipt and the correct category, but reviewers keep missing a per guest limit. Which capability fits the review step?",
  distractors:["cards","coding"],
  why:"The rule depends on the guest count. A fixed card cap cannot distinguish two people from ten, and the ledger category is already right.",
  caseId:"rules"
 },
 cards:{
  probe:"What was supposed to stop the vendor from charging more than you agreed?",
  test:"The campaign owner sees spending clearly but wants a separate ceiling on one ad vendor while other purchases continue. What would you investigate?",
  distractors:["budget","policy"],
  why:"A dedicated payment limit targets the charge itself. A budget report shows progress and a policy review checks a submitted expense.",
  caseId:"overspend"
 },
 repay:{
  probe:"Where did the last claim get stuck?",
  test:"A rep bought samples with personal funds. The merchant has already been paid, but the rep is still waiting after emailing a receipt. Where would you start?",
  distractors:["expenses","bill"],
  why:"The employee is owed money. Attaching a receipt to a company card charge or paying the merchant again would address the wrong transaction.",
  caseId:"repay"
 },
 buy:{
  probe:"What was the last day you could’ve changed your mind?",
  test:"An agency starts work after a department head signs. Finance wants a chance to challenge the scope before signature. Where should the change happen?",
  distractors:["bill","cards"],
  why:"Move review before commitment. Bill approval happens later, and a card limit cannot govern a contract signed without a card.",
  caseId:"commit"
 },
 bill:{
  probe:"Where did the last overdue bill spend the most time?",
  test:"The order was authorized, delivery confirmed and cash available. The invoice waited because no one knew who could release it. What would you inspect?",
  distractors:["buy","bank"],
  why:"The delay is in invoice review. Another purchase request would duplicate an earlier decision and moving cash would leave the bill unapproved.",
  caseId:"approvals"
 },
 renew:{
  probe:"When was the last day you could have changed that renewal?",
  test:"Finance sees every subscription charge but keeps discovering cancellation deadlines too late. The missing pieces are the notice date and an owner. Where would you start?",
  distractors:["buy","cards"],
  why:"Track the contract before the deadline. A new purchase request alone may never be triggered, and locking a card does not end a contractual obligation.",
  caseId:"renewal"
 },
 travel:{
  probe:"When did the traveler first see the hotel limit on the last trip?",
  test:"Hotel exceptions are obvious after a trip. The business wants employees to see suitable options while comparing rooms. Where would you intervene?",
  distractors:["policy","repay"],
  why:"The decision is still open during booking. Reviewing the submitted expense or changing how the employee gets paid back comes too late to change that room.",
  caseId:"travel"
 },
 budget:{
  probe:"What do you need to know before you can say yes to the next campaign?",
  test:"Department totals are accurate. Managers want to compare actual costs with the approved plan without waiting for Finance to send a report. What should you investigate?",
  distractors:["cards","coding"],
  why:"Give owners a view of spend against plan. Changing card limits would affect purchases and changing correct labels would create unnecessary work.",
  caseId:"visibility"
 },
 ar:{
  probe:"Where was the money when you checked the bank?",
  test:"A retailer paid for stock and the deposit is visible. The sales team still sees an unpaid customer invoice and is about to chase it. What should they check?",
  distractors:["bill","bank"],
  why:"Connect the incoming money to the sale. There is no supplier bill to pay and transferring funds between accounts would not identify which invoice was settled.",
  caseId:"collections"
 },
 bank:{
  probe:"What has to happen before there’s enough cash in the account that pays them?",
  test:"All invoices are approved. The same fixed amount has to move between company accounts every week, and the team sometimes forgets. What should you review first?",
  distractors:["bill","ar"],
  why:"The bottleneck is moving existing cash. The bills are approved and the company is not waiting on customers to pay.",
  caseId:"funding"
 },
 ai:{
  probe:"What changed right before the AI bill went up?",
  test:"One team’s AI bill doubles in a month. Finance sees one total on the card statement and nothing else. What would you look at first?",
  distractors:["cards","budget"],
  why:"Find out which team and which tool it came from. The card shows one total, and a budget can’t split it until you know whose it is.",
  caseId:"visibility"
 },
 current:{
  probe:"Who can say yes when the usual person’s away?",
  test:"All evidence is complete, categories are correct and reviewers agree on policy. Work stopped only because the sole authorized reviewer was away. What should you try first?",
  distractors:["policy","coding"],
  why:"Confirm approved backup coverage in the existing process. More policy checks or coding rules do not supply the missing authorization.",
  caseId:"close"
 }
};
