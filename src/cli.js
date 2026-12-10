#!/usr/bin/env node
// Prints the invoice for one file of events:
//   node src/cli.js examples/2026-11-harbour-lane.json
import { readFileSync } from 'node:fs';
import { buildInvoice, formatInvoice } from './fees.js';

const path = process.argv[2];
if (!path) {
  console.error('Usage: node src/cli.js <events.json>');
  process.exit(2);
}

try {
  const input = JSON.parse(readFileSync(path, 'utf8'));
  console.log(formatInvoice(buildInvoice(input)));
} catch (error) {
  console.error(`Could not build the invoice from ${path}: ${error.message}`);
  process.exit(1);
}
