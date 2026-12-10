# How an invoice looks and reads

These rules cover the printed invoice: its layout and its words. They do not cover the amounts. The amounts follow `docs/pricing-rules.md`.

## Layout

1. An invoice is plain text. It uses no colour and no table lines.
2. A line is 60 characters wide at most.
3. The first line is the title. The customer and the month follow, one on each line.
4. The lines are in sections. A section has a heading, then one row for each line.
5. A section with no rows is not printed.
6. A row starts with two spaces, then `Case` and the case number, then the label.
7. Amounts are in one column on the right, so the decimal points line up.
8. The total is the last line.

## Words

1. Use plain words that a customer knows. Do not use the program's own names, such as `caseId`.
2. A heading is a short noun phrase with a capital first letter and no full stop.
3. Use the same word for the same thing everywhere on the invoice.
4. Write a verdict in capitals, exactly as the court writes it: `WORKS AS DESIGNED`.
5. Say why an amount is $0.00 on the same row: `(first trial, free)`.

## Amounts

1. Every amount has a dollar sign and two decimals: `$5.00`, `$0.00`.
2. A free line shows `$0.00`. It is never left empty.
3. The total has the label `Total:`.

## A change to the look or the words

A report that prefers another word or another layout is not a broken price rule. A person decides whether to accept it. A change to the words never changes an amount.
