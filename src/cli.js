#!/usr/bin/env node
// Prints the invoice for one file of events:
//   node src/cli.js examples/2026-11-harbour-lane.json
import { readFileSync } from 'node:fs';
import { buildInvoice, formatInvoice } from './fees.js';

const asJson = process.argv.includes('--json');
const path = process.argv.slice(2).find((arg) => arg !== '--json');
if (!path) {
  console.error('Usage: node src/cli.js <events.json>');
  process.exit(2);
}

try {
  const input = JSON.parse(readFileSync(path, 'utf8'));
  const invoice = buildInvoice(input);
  console.log(asJson ? JSON.stringify(invoice, null, 2) : formatInvoice(invoice));
} catch (error) {
  console.error(`Could not build the invoice from ${path}: ${error.message}`);
  process.exit(1);
}
