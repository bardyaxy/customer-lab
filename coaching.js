// Fictional teaching examples. Each fork tests a different possible explanation of the same evidence.
const discoveryLessons = {
  receipts: {
    clue: "I had the amount on day one",
    meaning: "The card feed gave Accounting a number. They still needed something from the rep. It could be proof of purchase, a business purpose or a detail about who used the samples.",
    weak: "Would stricter receipt deadlines help the reps get those in on time?",
    trap: "You’ve decided the rep ignored a known deadline. A stricter rule could penalize someone who never learned how to submit the item.",
    better: "What were you still asking the rep for on day four?",
    bridge: "She couldn’t confirm those sample costs yet. What were you holding off on?",
    alternative: "We had the receipt right away. We needed the rep to tell us which customer received the samples.",
    pivot: "When would it be easiest for the rep to tell you who the samples were for?",
    reason: "The evidence is already there. Try capturing the customer or purpose with the purchase and measure how often Accounting still has to ask."
  },
  coding: {
    clue: "already wrong in Ramp",
    meaning: "The error existed before the transfer to the ledger. A default, a rule or a person could have selected Sales. Find out which one set the department.",
    weak: "Could we just code all charges from that vendor to Marketing?",
    trap: "You’ve treated one booth as proof that every purchase from the vendor belongs to Marketing. A blanket change could quietly misstate Sales costs instead.",
    better: "How did that booth end up under Sales?",
    bridge: "Those event costs were sitting under Sales. What did you do with the two budgets?",
    alternative: "The card starts with the right department. Someone changes it to Sales during review because that team used to own the event.",
    pivot: "What does the reviewer see when they pick the team?",
    reason: "A person is overriding a correct starting value. Make current ownership visible to reviewers and check a few exceptions before touching any coding rules."
  },
  sync: {
    clue: "got the same error",
    meaning: "A repeat rejection points to a condition that persisted across attempts. It could be a retired value, a restriction on the department or a problem with access.",
    weak: "Should we rerun everything overnight when the system is quieter?",
    trap: "That assumes a temporary outage even though the error names a field. Replaying an entire batch can put already posted entries back in play.",
    better: "What does NetSuite say about that department?",
    bridge: "Those entries never reached the books. What did you build the forecast from?",
    alternative: "The department is active. It works for our main company, but the ledger won’t accept it for the new subsidiary.",
    pivot: "What’s different about the one the new company rejected?",
    reason: "The same code works elsewhere. Ask the system owner to check which departments the subsidiary can use, then test a single rejected entry."
  },
  cutoff: {
    clue: "still pending when we closed the month",
    meaning: "The timing of the charge is clear. You still don’t know whether Accounting already included the cost through a temporary entry. A pending charge alone doesn’t prove the report is wrong.",
    weak: "Would it help if we accrued all those pending charges automatically?",
    trap: "You’re treating every pending item as a missing March expense. Some may belong to a different month or already be in the books.",
    better: "What did you do about those charges in March?",
    bridge: "The March report was missing some of that launch. What did you plan off it?",
    alternative: "We included those costs through a temporary entry. Our problem came later when the final charges posted and the temporary entry was still there.",
    pivot: "What was supposed to take the estimate back out?",
    reason: "Another accrual could compound the duplicate. Walk through one temporary entry and the final posting with the controller to verify how the reversal is checked."
  },
  close: {
    clue: "with all the work done",
    meaning: "The work reached the last review. A missing approver, a scheduled review window or a final control could explain the wait. Friday to Monday also spans a weekend.",
    weak: "Would shortening the approval chain get the reports out faster?",
    trap: "You’ve assumed there are too many reviewers and that reporting missed its deadline. The team could be meeting every deadline at a steep personal cost.",
    better: "What was that batch waiting for on Friday?",
    bridge: "The controller was out, and nobody covers for her. What did that do to your team?",
    alternative: "Our reviewer was available. The final bank statement only arrives on Monday, and the team finished its other work on Friday as planned.",
    pivot: "What couldn’t you do while you waited for the statement?",
    reason: "A planned wait can be harmless. Check the effect on workload and deadlines before changing anything. If nothing is displaced, leave this control alone."
  },
  rules: {
    clue: "cost the same per guest",
    meaning: "The meals share one feature. They could still have different business purposes, valid exceptions or reviewers using different criteria. Find out what each manager checked.",
    weak: "Should we start rejecting every meal above the limit?",
    trap: "That assumes the two meals deserved the same result and the right answer was rejection. You could block legitimate client spending without finding the inconsistency.",
    better: "What did each manager look at?",
    bridge: "Accounting checks every meal again now. What happens when they send one back?",
    alternative: "Both managers applied the rule correctly. One group had a documented exception, but the person checking the report couldn’t see it.",
    pivot: "Where was that exception written down?",
    reason: "The decision was sound. Test whether attaching the exception and its approval to the expense prevents a second investigation."
  },
  overspend: {
    clue: "Other teams still needed the card",
    meaning: "The campaign budget and the card’s spending permission may cover different things. Lowering the card limit could interrupt unrelated purchases.",
    weak: "Can we bring that card limit down to the campaign budget?",
    trap: "You’ve treated one campaign’s cap as the limit for every team using the card. A valid purchase for another launch could be declined.",
    better: "Where was that cap set?",
    bridge: "The cap only lived in a spreadsheet. Where did the extra money come from?",
    alternative: "The ad account had a hard cap. We paused the ads on time, but the platform billed us later for activity that had already happened.",
    pivot: "What do you do about ads that ran but haven’t been billed?",
    reason: "The charge date made the spend look late. Compare the platform’s usage dates with billing dates and test including incurred costs in the budget view."
  },
  repay: {
    clue: "before a manager saw it",
    meaning: "The wait began before the manager could act. Someone might need to route the claim, check its evidence or identify the right approver.",
    weak: "Would it help to remind managers to approve claims more quickly?",
    trap: "You’re holding a manager responsible for time when the claim wasn’t in their queue. More reminders may never reach the person who can move it.",
    better: "Who’s supposed to send it on from that inbox?",
    bridge: "That claim sat in an inbox. What did the rep do about the next sample run?",
    alternative: "Someone checks the inbox every morning. This claim was missing a receipt, so we held it until the rep sent one.",
    pivot: "How did the rep find out the receipt was missing?",
    reason: "There is an owner already. Check whether the rep can see missing information at submission and measure completed claims reaching review on the first try."
  },
  commit: {
    clue: "a signed proposal from the week before",
    meaning: "The invoice came after a signature. That date tells you when to look for a decision. It still leaves open whether anyone had reviewed the purchase elsewhere.",
    weak: "Should we add Finance to the approval chain for agency invoices?",
    trap: "That assumes invoice approval is still early enough to change the deal. If the proposal is binding, stopping payment won’t reopen its scope.",
    better: "Who saw that proposal before Marketing signed it?",
    bridge: "The price was already agreed when you saw it. What could you still change?",
    alternative: "We approved the original proposal before signature. The invoice included extra creative work that was added later.",
    pivot: "Who said yes to the extra work?",
    reason: "The original purchase review worked. Test a simple review for changes in scope or price so extra work is visible before it begins."
  },
  approvals: {
    clue: "forwarded it from one manager to another",
    meaning: "The bill is already entered. People may be unsure who owns the budget, handling a dispute or sending it to an outdated reviewer.",
    weak: "Would a shorter approval deadline keep managers from sitting on invoices?",
    trap: "You’re assuming the correct person had the bill and chose to wait. A deadline on an abandoned inbox only makes the item overdue sooner.",
    better: "Where did that invoice go first?",
    bridge: "That bill went to an old inbox. What was the supplier saying?",
    alternative: "It reached the right manager. They forwarded it because the carton price was higher than what Procurement had agreed.",
    pivot: "What did the manager need before they could say yes?",
    reason: "A faster routing rule would preserve the price dispute. Put the agreed price and any approved changes next to the bill, then measure how long exceptions take."
  },
  delivery: {
    clue: "could only confirm six hundred",
    meaning: "The quantity AP can verify differs from the quantity billed. The rest could be on the road, at another location or already delivered but missing from the record.",
    weak: "Can we just pay for the six hundred and hold the balance?",
    trap: "You’ve treated a partial record as proof of a partial delivery and assumed the contract permits a split payment. Either assumption could create a supplier dispute.",
    better: "Where were the rest of the cartons?",
    bridge: "Part of that order’s still on a truck. What are you doing about the bill?",
    alternative: "All the cartons arrived. The second receiving team logged their delivery against a different order number.",
    pivot: "How did they pick the order number?",
    reason: "The goods are on site. Correct the order link and test how Receiving verifies the reference before changing payment terms or promising partial matching."
  },
  renewal: {
    clue: "when the new bill showed up",
    meaning: "The invoice triggered action. Find out whether the customer missed the notice window, gave notice incorrectly or had already made a decision that wasn’t carried out.",
    weak: "Would an alert before the next invoice keep that from happening?",
    trap: "You’re assuming the invoice date is the deadline and someone will act on the alert. A timely reminder for the wrong date can still be too late.",
    better: "Who was watching the last day to cancel?",
    bridge: "It was too late to cancel. What did that do to your plans?",
    alternative: "We had an owner and gave notice on time. The supplier said our email went to the wrong address under the contract.",
    pivot: "How did they know the notice had arrived?",
    reason: "The calendar worked. Ask Legal to verify the notice instructions and test retaining evidence that the supplier received the cancellation."
  },
  travel: {
    clue: "only saw our city limit when they filed",
    meaning: "The traveler saw the rule after booking. They may have booked outside the usual process by choice, necessity or with prior permission. Check what happened at the decision point.",
    weak: "Should we decline every hotel booking outside the travel tool?",
    trap: "That assumes employees have a workable alternative for every trip. A required hotel or a legitimate exception might leave a rep unable to book.",
    better: "Who saw that booking before the trip?",
    bridge: "You found out after they’d checked out. What did it do to the rest of the travel budget?",
    alternative: "Their manager approved the hotel before the trip. The conference required that property, but we couldn’t see the approval when the claim came in.",
    pivot: "Where did the manager write down that yes?",
    reason: "The review happened in time. Connect the original exception to the expense and check whether it prevents managers from repeating an approval."
  },
  visibility: {
    clue: "emailed it to her again",
    meaning: "A repeat request may mean the manager can’t see the data, can’t interpret it or can’t rely on it without additional adjustments. The export alone doesn’t tell you which.",
    weak: "Could we schedule that spreadsheet to go out every Monday?",
    trap: "You’ve assumed a weekly copy is current enough for a spending decision and that Finance needs to keep distributing it.",
    better: "What can she see on her own?",
    bridge: "Only your team can see that budget. What do people do while they wait?",
    alternative: "She has access and knows the report well. It leaves out signed agency commitments, so we add them to the spreadsheet before we send it.",
    pivot: "Where do those signed commitments show up first?",
    reason: "More access would expose the same incomplete total. Trace committed spend through the purchase process and verify coverage before recommending a budget view."
  },
  collections: {
    clue: "reminded them about all three the next day",
    meaning: "A single payment and three reminders suggest two records may be out of step. The buyer sending money, the bank receiving it and the invoices being marked paid are separate events.",
    weak: "Should we give every customer a longer grace period before sending reminders?",
    trap: "You’ve blamed the reminder schedule without checking whether the payment reached the bank or was matched to the invoices. A blanket delay could also slow legitimate collections.",
    better: "Where was the payment when the reminders went out?",
    bridge: "That cash was in the bank, but the invoices still looked open. What were you expecting?",
    alternative: "We had already matched all three. The reminder system used yesterday’s export of open balances.",
    pivot: "When does that list get updated?",
    reason: "Cash was applied correctly. Test a fresh balance check just before sending and track reminders that reach customers who have already paid."
  },
  funding: {
    clue: "enough cash overall but AP had to wait",
    meaning: "Total cash was sufficient. The issue may be timing, transfer ownership or a required approval. First find out why the money stayed in the other account.",
    weak: "Could we automate all the transfers so nobody has to remember?",
    trap: "You’ve assumed every transfer is predictable and can proceed without fresh authorization. The amount, timing or approval may depend on that day’s obligations.",
    better: "Who normally moves the money on Fridays?",
    bridge: "Nobody was there to move the money. What happened to the supplier payments?",
    alternative: "We initially thought someone forgot. Treasury had actually held the transfer because the payment amount changed and required another authorization.",
    pivot: "Who had to say yes to the new amount?",
    reason: "A planned control stopped the transfer. Trace changed amounts and the escalation path with Treasury. A backup approver may help without weakening the control."
  },
  entry: {
    clue: "Once entered, it was approved the same day",
    meaning: "The approval was quick for this bill. One example can’t tell you how much typing is routine or whether a few unusual invoices create most of the work.",
    weak: "How many people could you avoid hiring if we automated invoice entry?",
    trap: "You’ve jumped from one PDF to a staffing claim. If most invoices already flow through, the recoverable workload could be small.",
    better: "How many of your bills look like that one?",
    bridge: "They’re retyping even the repeat bills. What happens when you double?",
    alternative: "Most invoices come through cleanly. We only retype bills when one line has to be split across several departments.",
    pivot: "Who knows how that line should be split?",
    reason: "The missing input is the allocation. Test capturing the split with the original request or applying a verified coding rule before investing in broader invoice capture."
  }
};
