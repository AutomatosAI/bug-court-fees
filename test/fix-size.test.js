import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixClassOf, parseNumstat, problems } from '../.github/scripts/fix-size.js';

const file = (path, lines) => ({ path, lines, binary: false });

test('fix size: the class comes from its own line in the description', () => {
  assert.equal(fixClassOf('Fix class: Basic\n\n## The issue'), 'basic');
  assert.equal(fixClassOf('## The issue\nThe Fix class: Basic is in the middle of a line'), null);
  assert.equal(fixClassOf(null), null);
});

test('fix size: a Basic fix of 50 lines passes and 51 lines fails', () => {
  assert.deepEqual(problems('basic', [file('src/fees.js', 20), file('test/fees.test.js', 30)]), []);
  assert.equal(problems('basic', [file('src/fees.js', 20), file('test/fees.test.js', 31)]).length, 1);
});

test('fix size: a Standard fix has no line limit', () => {
  assert.deepEqual(problems('standard', [file('src/fees.js', 400)]), []);
});

test('fix size: a fix never changes a price rule, a workflow or package.json', () => {
  for (const path of ['docs/pricing-rules.md', '.github/workflows/test.yml', 'package.json']) {
    assert.equal(problems('basic', [file(path, 1)]).length, 1, path);
    assert.equal(problems('standard', [file(path, 1)]).length, 1, path);
  }
});

test('fix size: a pull request without a class is not checked', () => {
  assert.deepEqual(problems(null, [file('package.json', 900)]), []);
});

test('fix size: the output of git is read line by line, and a binary file is reported', () => {
  const files = parseNumstat('3\t1\tsrc/fees.js\n-\t-\tlogo.png\n');
  assert.deepEqual(files.map((entry) => entry.lines), [4, 0]);
  assert.equal(problems('basic', files).length, 1);
});
