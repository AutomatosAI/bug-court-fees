// Checks that a fix stays inside its fix class. The class is the line
// "Fix class: Basic" (or Standard, or Complex) in the pull request's description.
// A pull request without that line is not checked: a person decides its size.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const BASIC_MAX_LINES = 50;

// A Basic or Standard fix never touches these. A person changes them.
const SENSITIVE = [/^docs\/pricing-rules\.md$/, /^\.github\//, /^package(-lock)?\.json$/];

export function fixClassOf(description) {
  const found = /^Fix class:\s*\**(Basic|Standard|Complex)\b/im.exec(description ?? '');
  return found ? found[1].toLowerCase() : null;
}

// `numstat` is the output of `git diff --numstat`: added, deleted and path on each line.
// A binary file has "-" in place of the two numbers.
export function parseNumstat(numstat) {
  return numstat.split('\n').filter(Boolean).map((line) => {
    const [added, deleted, path] = line.split('\t');
    return { path, lines: (Number(added) || 0) + (Number(deleted) || 0), binary: added === '-' };
  });
}

// Returns the reasons why the change is too large for its class. An empty list is a pass.
export function problems(fixClass, files) {
  if (fixClass === null || fixClass === 'complex') return [];
  const total = files.reduce((sum, file) => sum + file.lines, 0);
  const sensitive = files.filter((file) => SENSITIVE.some((pattern) => pattern.test(file.path)));
  return [
    ...sensitive.map((file) => `${file.path} is a file that only a person changes.`),
    ...files.filter((file) => file.binary).map((file) => `${file.path} is a binary file, so its size is not known.`),
    ...(fixClass === 'basic' && total > BASIC_MAX_LINES
      ? [`The fix has ${total} changed lines. A Basic fix has at most ${BASIC_MAX_LINES}.`]
      : []),
  ];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const fixClass = fixClassOf(process.env.PR_BODY);
  const files = parseNumstat(
    execFileSync('git', ['diff', '--numstat', '--no-renames', `${process.env.BASE_SHA}...${process.env.HEAD_SHA}`], { encoding: 'utf8' }),
  );
  const found = problems(fixClass, files);
  console.log(`Fix class: ${fixClass ?? 'none in the description, not checked'}. Files: ${files.length}.`);
  found.forEach((problem) => console.log(`::error::${problem} A person takes this case.`));
  process.exit(found.length === 0 ? 0 : 1);
}
