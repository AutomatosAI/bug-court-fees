import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoice, formatInvoice, priceEvent } from '../src/fees.js';

const trial = (caseId, verdict = 'BUG') => ({ type: 'trial', caseId, verdict });
const appeal = (caseId) => ({ type: 'appeal', caseId });
const invoiceFor = (events, freeTrialUsed = false) =>
  buildInvoice({ customer: 'Test Customer', month: '2026-11', freeTrialUsed, events });
const cents = (invoice) => invoice.lines.map((line) => line.cents);

test('rule 1: the first trial is free', () => {
  const invoice = invoiceFor([trial(1)]);
  assert.deepEqual(cents(invoice), [0]);
});

test('rule 1: a customer who had the free trial pays for the first trial of the month', () => {
  const invoice = invoiceFor([trial(1)], true);
  assert.deepEqual(cents(invoice), [500]);
});

test('rule 2: each later verdict costs $5.00', () => {
  const invoice = invoiceFor([trial(1), trial(2), trial(3, 'WORKS AS DESIGNED')]);
  assert.deepEqual(cents(invoice), [0, 500, 500]);
});

test('rule 3: an appeal costs $2.00', () => {
  const invoice = invoiceFor([trial(1), trial(2), appeal(2)]);
  assert.deepEqual(cents(invoice), [0, 500, 200]);
});

test('rule 3: an appeal of the free trial costs $2.00 too', () => {
  const invoice = invoiceFor([trial(1), appeal(1)]);
  assert.deepEqual(cents(invoice), [0, 200]);
});

test('rule 4: a NEEDS A REPRO trial costs $0.00', () => {
  const invoice = invoiceFor([trial(1), trial(2, 'NEEDS A REPRO')], true);
  assert.deepEqual(cents(invoice), [500, 0]);
  assert.equal(invoice.totalCents, 500);
});

test('rule 5: a verdict after the discount started costs $4.00', () => {
  const paidTrials = Array.from({ length: 12 }, (_, index) => trial(index + 1));
  const invoice = invoiceFor(paidTrials, true);
  assert.equal(invoice.lines.at(-1).cents, 400);
});

test('rule 6: the total is the sum of the lines, in whole cents', () => {
  const invoice = invoiceFor([trial(1), trial(2), appeal(2), trial(3)]);
  assert.equal(invoice.totalCents, 1200);
  assert.ok(Number.isInteger(invoice.totalCents));
});

test('an unknown verdict is refused', () => {
  assert.throws(() => invoiceFor([trial(1, 'GUILTY')]), /Unknown verdict/);
});

test('a null event is refused with a clear message', () => {
  assert.throws(() => invoiceFor([null]), /Each event must be an object/);
});

test('a month in the wrong form is refused', () => {
  assert.throws(
    () => buildInvoice({ customer: 'Test Customer', month: 'November', events: [] }),
    /month must look like/,
  );
});

test('a month that does not exist is refused', () => {
  assert.throws(
    () => buildInvoice({ customer: 'Test Customer', month: '2026-13', events: [] }),
    /month must look like/,
  );
});

test('priceEvent does not change the counts it receives', () => {
  const counts = Object.freeze({ freeTrialUsed: true, paidVerdicts: 3 });
  const priced = priceEvent(trial(1), counts);
  assert.deepEqual(counts, { freeTrialUsed: true, paidVerdicts: 3 });
  assert.deepEqual(priced.counts, { freeTrialUsed: true, paidVerdicts: 4 });
});

test('the printed invoice shows the customer, the month and the total', () => {
  const text = formatInvoice(invoiceFor([trial(1), trial(2), appeal(2)]));
  assert.match(text, /Customer: Test Customer/);
  assert.match(text, /Month: 2026-11/);
  assert.match(text, /Total: \$7\.00$/);
});

test('a NEEDS A REPRO row on the printed invoice says why it is free', () => {
  const text = formatInvoice(invoiceFor([trial(1, 'NEEDS A REPRO')], true));
  assert.match(text, /NEEDS A REPRO \(not charged\)\s+\$0\.00/);
});
