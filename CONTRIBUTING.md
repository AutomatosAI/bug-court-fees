# Contributing

This file says how to report a problem and how to send a fix. It applies to people and to software agents alike.

## Report a problem

Open an issue. Say these four things:

1. What you did: the events of the month, or the input file.
2. What the invoice showed.
3. What you expected.
4. Which price rule you think applies, if you know it.

A report without these facts cannot be decided.

## What happens to an issue

1. An issue with the label `bug-court` goes on trial. The court reads the report and the price rules, and it gives one verdict.
2. Only a verdict of BUG becomes work. A person approves it first.
3. A fix arrives as a draft pull request. The tests run on it.
4. A person reviews the pull request and merges it.

Nobody merges their own fix, and no agent merges at all.

## Send a fix

### Before you write code

1. Read the issue and the rule it names in `docs/pricing-rules.md`.
2. Read `docs/how-it-works.md`.
3. Find the line that breaks the rule. If you cannot find one, stop and say so on the issue.

### The rules of a fix

- **The price rules win.** When the code and a rule disagree, change the code. Never change a rule in a fix.
- **One issue, one branch, one pull request.**
- **A test for each fix.** Add a test that fails without your change and passes with it. Start its name with the rule number: `rule 5: ...`.
- **The smallest change.** Change only the lines the fix needs. Do not rename, reorder or reformat other code.
- **No new dependency.** The program uses only Node.js.
- **The fix stays in its class.** The first line of the description is `Fix class: Basic` or `Fix class: Standard`. A Basic fix has at most 50 changed lines, tests included. Neither class changes a price rule, a file under `.github/` or `package.json`. The check `fix-size` measures this.
- **Do not edit a test to make it pass.** If an old test is wrong, say so in the pull request and explain why.

### Names

| Thing | Form | Example |
|---|---|---|
| Branch | `fix/<issue number>-<two or three words>` | `fix/12-rounding-total` |
| Commit | `fix: <what changed> (#<issue number>)` | `fix: add the lines in whole cents (#12)` |
| Pull request title | the same as the commit | |

### The pull request

1. Open it as a draft.
2. Fill in every part of the template.
3. Write `Fixes #<issue number>` in the first part.
4. Wait for the test run. A pull request with a failed test run is not ready.

## Run the tests

```bash
npm test
```
