// Two things people mix up, next to the same record. Each side answers a different question.
const mixups=(()=>{
 const all={
  coding:{a:'Coding',b:'Matching',one:'Which team pays, and for what kind of cost?',two:'Do the order, the delivery and the bill agree?',
   first:'April 11. The $3,200 ad charge says Sales. That’s a coding question.',second:'April 10. The bill says 1,600 cases and the count says 600. That’s a matching question.',
   ask:'Is the label wrong, or do the records disagree?',fa:'کدگذاری می‌گوید هزینه مال کدام تیم و از چه نوعی است. تطبیق بررسی می‌کند که سفارش، تحویل و فاکتور با هم بخوانند.'},
  matching:{a:'Matching',b:'Approval',one:'Do the records agree?',two:'Is someone allowed to say yes, and did they?',
   first:'April 18. The order, the count and the bill all say 1,600.',second:'April 23. Someone with authority says the bill can be paid.',
   ask:'Who said this could be paid, and when?',fa:'تطبیق یعنی اسناد با هم بخوانند. تأیید یعنی فردی که اختیار دارد اجازهٔ پرداخت بدهد.'},
  reconcile:{a:'Reconciling',b:'Approving',one:'Is anything missing or counted twice?',two:'Should this go ahead?',
   first:'April 28. The card shows a $900 charge that the books don’t.',second:'The same charge still needs a manager to approve it.',
   ask:'Are we looking for a missing record or waiting for a yes?',fa:'مغایرت‌گیری دو سند را مقایسه می‌کند تا چیزی جا نمانده یا دو بار ثبت نشده باشد. تأیید یعنی کسی اجازه بدهد کار جلو برود.'},
  accrual:{a:'Recording a cost',b:'Paying it',one:'Which month does the cost belong to?',two:'When does the money leave the bank?',
   first:'April 29. $900 of photos counts as an April cost.',second:'May. The card bill gets paid.',
   ask:'Has the work happened, or has the money moved?',fa:'ثبت تعهدی هزینه را در ماه درست می‌نشاند. پرداخت زمانی است که پول واقعاً از بانک خارج می‌شود.'},
  stock:{a:'Inventory',b:'Cost of goods sold',one:'What do we still own?',two:'What did the things we sold cost us?',
   first:'April 9. 600 cases arrive. $3,000 sits on the shelf.',second:'April 14. Those 600 cases sell. The $3,000 becomes a cost.',
   ask:'Has it been sold yet?',fa:'موجودی انبار کالایی است که هنوز داری. وقتی فروخته شد، هزینهٔ آن به بهای تمام‌شدهٔ کالای فروش‌رفته تبدیل می‌شود.'},
  revenue:{a:'Revenue',b:'Cash collected',one:'What have we earned by delivering?',two:'What has the customer actually paid?',
   first:'April 14. The first retailer takes 600 cases. That’s $7,200 of sales.',second:'April 21. $3,600 of it reaches the bank.',
   ask:'Did they take delivery, or did they pay?',fa:'درآمد با تحویل کالا ثبت می‌شود. وصول نقدی وقتی است که مشتری پول را می‌پردازد.'},
  time:{a:'Hours of work',b:'Days of waiting',one:'How long was someone busy?',two:'How long was it stuck?',
   first:'April 23. Finding an approver took 90 minutes of someone’s time.',second:'April 10 to 18. The bill waited eight days for a truck. Nobody was working on it.',
   ask:'Was someone working on it, or was it sitting there?',fa:'ساعت کار یعنی زمانی که کسی واقعاً صرف کرده است. زمان انتظار یعنی روزهایی که کار متوقف مانده است.'},
  exposure:{a:'Money at risk',b:'Money saved',one:'What could go wrong if we pay now?',two:'What did we end up not spending?',
   first:'April 10. $5,000 of the bill has no delivery behind it.',second:'April 25. The company pays all $8,000. Nothing was saved.',
   ask:'What actually left the budget, or stayed in it?',fa:'مبلغ در معرض خطر یعنی پولی که ممکن است مشکل داشته باشد. صرفه‌جویی یعنی پولی که در نهایت خرج نشده است.'},
  budget:{a:'A budget',b:'A card limit',one:'What did we plan to spend?',two:'What can actually go through?',
   first:'The ad plan is $2,600.',second:'The card lets the agency charge $3,200.',
   ask:'Would anything have stopped the next charge?',fa:'بودجه برنامهٔ خرج است. سقف کارت تعیین می‌کند چه خریدی واقعاً انجام شود.'}
 };
 // The pair that fits each problem or case.
 const fits={media:'coding',coding:'coding',overspend:'budget',visibility:'budget',supply:'exposure',delivery:'matching',approvals:'time',close:'time',people:'time',receipts:'matching',sync:'reconcile',period:'accrual',cutoff:'accrual',growth:'stock',physical:'reconcile',adoption:'time',entry:'time',repay:'accrual',commit:'accrual',renewal:'accrual',travel:'budget',rules:'budget',collections:'revenue',funding:'exposure'};
 const title=k=>all[k].a+' or '+all[k].b[0].toLowerCase()+all[k].b.slice(1);
 const body=k=>{const p=all[k];return '<div class="skMix"><div><b>'+p.a+'</b><p>'+p.one+'</p><small>'+p.first+'</small></div><div><b>'+p.b+'</b><p>'+p.two+'</p><small>'+p.second+'</small></div></div><p class="skMixAsk">To tell them apart, ask “'+p.ask+'”</p>'};
 const fold=k=>all[k]?'<details class="skFold"><summary>Easy to mix up: '+title(k).toLowerCase()+'?</summary>'+body(k)+'<p lang="fa" dir="rtl">'+all[k].fa+'</p></details>':'';
 return {all,fits,title,body,fold,keys:Object.keys(all)}
})();
