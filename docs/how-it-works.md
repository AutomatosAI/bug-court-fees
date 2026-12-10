# How the program works

The program reads one month of events for one customer. It prices each event in order and prints the invoice.

```
events file  ->  buildInvoice  ->  formatInvoice  ->  text on the screen
                     |
                     +-- priceEvent, once for each event
```

## The input

One JSON file. `examples/2026-11-harbour-lane.json` is a full example.

| Field | Type | Meaning |
|---|---|---|
| `customer` | text | The customer's name. |
| `month` | text | The month of the invoice, in the form `2026-11`. |
| `freeTrialUsed` | true or false | Did the customer have the free trial in an earlier month? The default is false. |
| `events` | list | The trials and appeals of the month, in the order they happened. |

An event is one of two shapes:

```json
{ "type": "trial", "caseId": 101, "verdict": "BUG" }
{ "type": "appeal", "caseId": 101 }
```

The verdict must be one of the five verdicts in `docs/pricing-rules.md`, in capitals.

## The code

All the price logic is in `src/fees.js`. It has three functions.

| Function | What it does |
|---|---|
| `priceEvent(event, counts)` | Prices one event. It returns the invoice line and the new counts. |
| `buildInvoice(input)` | Checks the input, calls `priceEvent` for each event in order, and adds the lines into the total. |
| `formatInvoice(invoice)` | Turns an invoice into the printed text. |

`src/cli.js` reads the file, calls `buildInvoice` and `formatInvoice`, and prints the result.

### The counts

`priceEvent` needs to know what the customer used before the event. `buildInvoice` carries that in a small object and passes it from one event to the next.

| Count | Meaning |
|---|---|
| `freeTrialUsed` | True when the customer had the free trial before this event. |
| `paidVerdicts` | The number of paid verdicts in this month before this event. |

`priceEvent` never changes the object it receives. It returns a new one.

### The prices

The prices and the discount threshold are named constants at the top of `src/fees.js`. Every amount is a whole number of cents: `500` is $5.00.

### An invoice

`buildInvoice` returns this shape:

```json
{
  "customer": "Harbour Lane Bakery",
  "month": "2026-11",
  "lines": [
    { "kind": "verdict", "caseId": 101, "label": "BUG (first trial, free)", "cents": 0 },
    { "kind": "appeal", "caseId": 102, "label": "Appeal", "cents": 200 }
  ],
  "totalCents": 200
}
```

## Errors

The program stops with a clear message when the input is wrong: no customer name, a month in the wrong form, an unknown event type, or an unknown verdict. It never guesses.

## The tests

`test/fees.test.js` holds the tests. A test of a price rule starts its name with the rule's number. `npm test` runs them all.
