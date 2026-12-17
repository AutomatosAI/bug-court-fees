# bug-court-fees

This program works out a Bug Court customer's invoice for one month.

Bug Court is a small service. A customer sends it a bug report. The court holds a trial and gives a verdict: is the report a real bug or not? The customer pays for each verdict and each appeal. This program turns a month of trials and appeals into one invoice.

It is a demo project. The customers and the cases are invented.

## Run it

You need Node.js 20 or later. The program has no dependencies, so there is nothing to install.

```bash
node src/cli.js examples/2026-11-harbour-lane.json
```

It prints:

```
Bug Court invoice
Customer: Harbour Lane Bakery
Month: 2026-11

Verdicts rendered
  Case 101  BUG (first trial, free)                    $0.00
  Case 102  WORKS AS DESIGNED                          $5.00
  Case 103  FEATURE REQUEST                            $5.00

Appeals
  Case 102  Appeal                                     $2.00

Total: $12.00
```

## Test it

```bash
npm test
```

The tests use the test runner that comes with Node.js. The same command runs on every pull request.

## What is where

| Path | What it holds |
|---|---|
| `docs/pricing-rules.md` | The six price rules. They say what the program must do. |
| `docs/how-it-works.md` | The input, the three functions and the output. |
| `docs/invoice-style.md` | How a printed invoice must look and read. |
| `CONTRIBUTING.md` | How to report a problem and how to send a fix. |
| `src/fees.js` | The calculator. |
| `src/cli.js` | The command that reads a file and prints the invoice. |
| `test/fees.test.js` | The tests. |
| `examples/` | Input files that you can run. |

## The prices in one look

- The first trial is free.
- A verdict costs $5.00.
- An appeal costs $2.00.
- From the 10th paid verdict in a month, a verdict costs $4.00.

The full rules, with examples, are in [docs/pricing-rules.md](docs/pricing-rules.md). When this summary and the rules differ, the rules are right.

## Try it

Run `npm run invoice examples/2026-11-harbour-lane.json` to print one invoice.
