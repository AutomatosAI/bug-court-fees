// Works out one customer's invoice for one month.
// The price rules are in docs/pricing-rules.md. Every amount is in whole cents.

export const PRICE_VERDICT_CENTS = 500;
export const PRICE_DISCOUNT_VERDICT_CENTS = 400;
export const PRICE_APPEAL_CENTS = 200;
export const DISCOUNT_STARTS_AT_PAID_VERDICT = 10;

export const VERDICTS = Object.freeze([
  'BUG',
  'FEATURE REQUEST',
  'LOOK OR WORDING',
  'WORKS AS DESIGNED',
  'NEEDS A REPRO',
]);

// Prices one event. `counts` holds what the customer used before this event.
// Returns the invoice line and the counts after it. It changes neither input.
export function priceEvent(event, counts) {
  if (event.type === 'appeal') {
    if (counts.freeTrialUsed && counts.paidVerdicts === 0) {
      return { line: { kind: 'appeal', caseId: event.caseId, label: 'Appeal (free)', cents: 0 }, counts };
    }
    return {
      line: { kind: 'appeal', caseId: event.caseId, label: 'Appeal', cents: PRICE_APPEAL_CENTS },
      counts,
    };
  }
  if (event.type !== 'trial') {
    throw new Error(`Unknown event type "${event.type}" for case ${event.caseId}`);
  }
  if (!VERDICTS.includes(event.verdict)) {
    throw new Error(`Unknown verdict "${event.verdict}" for case ${event.caseId}`);
  }
  if (event.verdict === 'NEEDS A REPRO') {
    return {
      line: { kind: 'verdict', caseId: event.caseId, label: `${event.verdict} (not charged)`, cents: 0 },
      counts,
    };
  }
  if (!counts.freeTrialUsed) {
    return {
      line: { kind: 'verdict', caseId: event.caseId, label: `${event.verdict} (first trial, free)`, cents: 0 },
      counts: { ...counts, freeTrialUsed: true },
    };
  }
  const discounted = counts.paidVerdicts >= DISCOUNT_STARTS_AT_PAID_VERDICT;
  const cents = discounted ? PRICE_DISCOUNT_VERDICT_CENTS : PRICE_VERDICT_CENTS;
  return {
    line: { kind: 'verdict', caseId: event.caseId, label: event.verdict, cents },
    counts: { ...counts, paidVerdicts: counts.paidVerdicts + 1 },
  };
}

// Builds the invoice for one customer and one month, with the events in the
// order they happened. `freeTrialUsed` says whether the customer had the free
// trial in an earlier month.
export function buildInvoice({ customer, month, freeTrialUsed = false, events }) {
  if (typeof customer !== 'string' || customer.trim() === '') {
    throw new Error('An invoice needs a customer name');
  }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    throw new Error(`The month must look like 2026-11, got "${month}"`);
  }
  if (!Array.isArray(events)) {
    throw new Error('An invoice needs a list of events');
  }
  const start = { lines: [], counts: { freeTrialUsed, paidVerdicts: 0 } };
  const { lines } = events.reduce((state, event) => {
    const priced = priceEvent(event, state.counts);
    return { lines: [...state.lines, priced.line], counts: priced.counts };
  }, start);
  const totalCents = lines.reduce((sum, line) => sum + line.cents, 0);
  return { customer, month, lines, totalCents };
}

const dollars = (cents) => `$${Math.trunc(cents / 100)}.${String(cents % 100).padStart(2, '0')}`;

// Prints an invoice as plain text. The layout rules are in docs/invoice-style.md.
export function formatInvoice(invoice) {
  const row = (line) => `  Case ${line.caseId}  ${line.label}`.padEnd(52) + dollars(line.cents).padStart(8);
  const section = (heading, kind) => {
    const rows = invoice.lines.filter((line) => line.kind === kind).map(row);
    return rows.length === 0 ? [] : [heading, ...rows, ''];
  };
  return [
    'Bug Court invoice',
    `Customer: ${invoice.customer}`,
    `Month: ${invoice.month}`,
    '',
    ...section('Verdicts rendered', 'verdict'),
    ...section('Appeals', 'appeal'),
    `Total: ${dollars(invoice.totalCents)}`,
  ].join('\n');
}
