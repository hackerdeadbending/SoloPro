// Original, practical English-language resources. Shared by React and static HTML.
export const templatePath = '/templates/freelance-income-expenses.csv';

export const guides = {
  '/freelance-expense-tracker-template': {
    heading: 'Free freelance income and expense tracker template',
    title: 'Free Freelance Expense Tracker Template (CSV) | SoloPro',
    description: 'Download a free CSV template to record freelance income and business expenses. Includes a worked example and a simple routine for tracking payments.',
    intro: 'Start with one spreadsheet for client payments and business costs. Download the blank CSV, open it in your spreadsheet app, and use one row per transaction. No sign-up is needed.',
    download: true,
    sections: [
      {heading: 'What to record in each row', items: [
        'Date — the date the payment was received or the cost was paid.',
        'Type — Income or Expense. Enter positive amounts and use the Type column to distinguish them.',
        'Client or vendor — who paid you or whom you paid.',
        'Description and category — what the transaction relates to, such as a design project, software or equipment.',
        'Amount and currency — keep the amount separate from the currency code. Calculate totals by currency, rather than adding unlike currencies.',
        'Payment status and reference — mark cleared or pending transactions and keep an optional invoice or receipt reference.'
      ]},
      {heading: 'Example: a freelance designer', text: 'Imagine a cleared client payment of $800, a $25 software subscription and a $75 project cost. Record three rows. Income is $800, expenses are $100 and the simplified profit is $700 before tax or other adjustments. A pending $400 payment can be logged separately, but it does not belong in this cleared-payment total.'},
      {heading: 'A simple weekly tracking routine', items: [
        'Add new payments and costs from your business records.',
        'Review pending payments and mark any that have cleared.',
        'Check for duplicate entries and keep a link or reference to the original document.',
        'At the end of the month, summarize cleared income and expenses separately for each currency.'
      ]},
      {heading: 'When a spreadsheet is no longer enough', text: 'A spreadsheet is a useful starting point. When you manage recurring expenses, several clients and monthly reports, a dedicated workspace can save repetitive organization. SoloPro offers income and expense tracking and tools to review your business finances.'},
      {heading: 'Keep your records private', text: 'Store your file securely. You do not need to include bank account numbers or other sensitive payment details. This template is for business organization, not formal bookkeeping or tax reporting advice.'}
    ]
  },
  '/monthly-freelance-finance-checklist': {
    heading: 'Monthly finance checklist for freelancers',
    title: 'Monthly Freelance Finance Checklist | SoloPro',
    description: 'A practical month-end checklist for freelancers: review paid invoices, expenses, outstanding client payments, profit and next month’s costs.',
    intro: 'Freelance income can change from month to month. A short, repeatable finance review makes it easier to understand what happened, what is still owed and what you need to plan for next.',
    sections: [
      {heading: '1. Check what actually came in', text: 'List the client payments that cleared during the month. Compare them with your payment records and mark outstanding amounts separately. If a transaction was refunded, record the adjustment rather than leaving the original total unchanged.'},
      {heading: '2. Organize business costs', text: 'Gather receipts and check subscriptions, project costs, software and other business payments. Note each transaction once, with its currency and date. Separate recurring expenses from occasional purchases so you can anticipate next month’s commitments.'},
      {heading: '3. Calculate a monthly snapshot', text: 'Subtract the recorded business expenses from recorded income for the same period and currency. For example, $2,400 in cleared income minus $600 in expenses leaves $1,800 in this simplified profit snapshot. This is not necessarily the same as taxable income or the balance in your bank account.'},
      {heading: '4. Review unpaid work and upcoming bills', items: [
        'List unpaid invoices, their due dates and the next follow-up action.',
        'Check the next payment dates for recurring business subscriptions.',
        'Note project expenses you expect to pay before receiving the related client payment.',
        'Identify one avoidable recurring expense to review before renewal.'
      ]},
      {heading: '5. Write down next month’s actions', text: 'Choose a few clear actions: follow up on a pending invoice, update your records, review an upcoming cost and set aside time for your next monthly review. Keep notes with your monthly totals so you can compare changes over time.'},
      {heading: 'Your reusable month-end checklist', items: ['All cleared client payments recorded?', 'All business costs recorded and supported by references?', 'Pending payments reviewed?', 'Income and expenses summarized separately by currency?', 'Recurring costs and next actions noted?']},
      {heading: 'Make the review a habit', text: 'Keep the same method from month to month. Use the free CSV template if you prefer a spreadsheet, or open SoloPro to organize your business records. For accounting and tax decisions, consult a qualified professional familiar with your circumstances.'}
    ]
  },
  '/revenue-vs-profit': {
    heading: 'Revenue vs. profit: a guide for freelancers',
    title: 'Revenue vs Profit for Freelancers: Formula & Example | SoloPro',
    description: 'Understand the difference between revenue and profit with simple freelance examples, a margin formula and a free profit calculator.',
    intro: 'A successful project can bring in a large payment without leaving much money after costs. Knowing the difference between revenue and profit helps you understand your work beyond the invoice total.',
    sections: [
      {heading: 'What is revenue?', text: 'Revenue is the income from your business activity before subtracting expenses. In a simple cash-based personal tracking example, you can count client payments received in the period and review unpaid invoices separately.'},
      {heading: 'What is profit?', text: 'Profit is what remains after subtracting the relevant costs. In a simplified freelance tracker: profit = recorded revenue − recorded business expenses. If costs exceed revenue, the result is negative. Formal accounting profit may include other adjustments.'},
      {heading: 'Worked example: same revenue, different profit', text: 'Two freelancers each receive $3,000 during a month. One records $650 in business expenses and has a simplified profit of $2,350. The other records $1,500 in expenses and has a profit of $1,500. Revenue is identical, but the costs change the result.'},
      {heading: 'How to calculate profit margin', text: 'When revenue is positive, divide profit by revenue and multiply by 100. In the first example, $2,350 ÷ $3,000 × 100 is approximately 78.3%. In the second, the margin is 50%. Calculate these figures over the same period and using the same currency.'},
      {heading: 'Why profit and available cash can differ', text: 'An unpaid invoice is not cash in the bank. Personal withdrawals, savings allocations and transfers can also change your balance without necessarily changing business profit. Keep track of what has been paid and what is pending.'},
      {heading: 'Try the numbers for your own business', text: 'Use the free SoloPro profit calculator to explore a simple income and expense scenario. The optional reserve is a planning estimate rather than a calculation of the taxes you owe. For formal accounting and tax decisions, get professional advice.'}
    ]
  }
};
