# The price rules

These six rules say what a customer pays. They are what the makers of the program intended. When the code and a rule disagree, the code is wrong.

Only a person changes a rule, in a pull request of its own. A fix never changes a rule.

## Words

| Word | Meaning |
|---|---|
| Trial | The court tries one bug report and gives one verdict. |
| Verdict | The result of a trial. It is one of: BUG, FEATURE REQUEST, LOOK OR WORDING, WORKS AS DESIGNED, NEEDS A REPRO. |
| Appeal | The customer asks the court to try a case again with new evidence. |
| Free trial | A customer's first trial ever. Each customer has one. |
| Paid verdict | A verdict that the customer is charged for. The free trial is not a paid verdict. |
| Month | A calendar month. Every count in these rules starts again at zero each month, except the free trial. |

## The rules

### Rule 1: the first trial is free

A customer's first trial is free. It appears on the invoice with the amount $0.00.

Example: a new customer has one trial in March. The invoice total is $0.00.

### Rule 2: a verdict costs $5.00

Each verdict after the free trial costs $5.00.

Example: a new customer has three trials in March. The first is free and the other two cost $5.00 each. The total is $10.00.

### Rule 3: an appeal costs $2.00

Each appeal costs $2.00. An appeal of the free trial costs $2.00 too: the trial was free, and the appeal is new work for the court.

An appeal is not a verdict. It never counts as a paid verdict.

Example: a new customer has one trial and appeals it. The trial is free and the appeal costs $2.00. The total is $2.00.

### Rule 4: NEEDS A REPRO is not charged

A trial that ends in NEEDS A REPRO is not charged. The court could not decide, so the customer does not pay. It appears on the invoice with the amount $0.00.

Such a trial does not use the free trial. It is not a paid verdict.

Example: a customer who had the free trial last year has two trials in March. One ends in BUG and one ends in NEEDS A REPRO. The total is $5.00.

### Rule 5: from the 10th paid verdict, a verdict costs $4.00

From the 10th paid verdict in a month, each verdict costs $4.00. The 10th paid verdict itself costs $4.00.

The free trial does not count toward the ten. A trial that ends in NEEDS A REPRO does not count. An appeal does not count.

Example: a customer has 10 paid verdicts in March. Nine cost $5.00 and the 10th costs $4.00. The total is $49.00.

Example: a customer has 12 paid verdicts in March. Nine cost $5.00 and three cost $4.00. The total is $57.00.

### Rule 6: the total is the sum of the lines

An invoice's total is the sum of its lines. Every amount is a whole number of cents. The program never rounds an amount.

Example: lines of $0.00, $5.00 and $2.00 give a total of $7.00.

## What the rules do not cover

When a customer asks for something that no rule covers, the program does not do it yet. That is a request for something new. It is not a broken rule.
