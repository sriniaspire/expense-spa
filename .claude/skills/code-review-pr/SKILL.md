---
name: code-review-pr
description: Review a pull request and generate a properly formatted PR title and PR description. Use this skill whenever the user asks to review a PR, review a pull request, review my changes, or do a code review, especially when a Jira number and title are provided (e.g. "review PR TXT-12220 Add label to page"). Takes a Jira ticket number and a short title as input, reviews the diff, and outputs a PR title (<JIRA>-<Meaningful title>) and a structured PR description.
---

# Code Review + PR Writer

## Inputs

Collect these before starting:

| Input | Required | Example |
|---|---|---|
| Jira number | Yes | `TXT-12220` |
| Title / short description | Yes | `add a label to page` |
| Diff / changed files / PR link | Yes | git diff, pasted code, or PR URL |
| Architecture or coding guidelines | Optional | repo docs, team standards |

If the Jira number or title is missing, ask for it once before continuing.
If no diff or code is available, ask the user to provide it. Never invent changes.

## Step 1: Build the PR title

Format: `<JIRA-KEY>-<Meaningful title>`

Rules:
- Keep the Jira key exactly as given (uppercase, e.g. `TXT-12220`).
- Rewrite the user's title into a clear, meaningful summary of the change.
- Start with an imperative verb: Add, Fix, Update, Remove, Refactor, Improve.
- Use sentence case, no trailing period.
- Keep the full title under ~72 characters.
- Describe what changed, not vague words like "changes", "updates", "fixes stuff".

Examples:
- `TXT-12220-Add a label to the profile page`
- `TXT-4581-Fix null check in order submit handler`
- `TXT-9032-Refactor price formatter into shared utility`

## Step 2: Review the code

Review the diff against these areas and note findings:

1. **Correctness**: logic errors, edge cases, null/undefined handling, off-by-one errors
2. **Architecture**: follows the project's existing patterns, layering, and naming
3. **Readability**: clear names, small functions, no dead code or leftover debug logs
4. **Security**: input validation, secrets in code, injection and XSS risks, auth checks
5. **Performance**: unnecessary re-renders or loops, N+1 calls, memory leaks (e.g. unsubscribed streams)
6. **Error handling**: failures handled and surfaced properly
7. **Tests**: new or changed behavior is covered; existing tests are not broken
8. **Accessibility / UX** (for UI changes): labels, keyboard use, responsive layout

Classify each finding:
- 🔴 **Blocker**: must fix before merge
- 🟡 **Suggestion**: should fix, not blocking
- 🟢 **Nit**: optional polish
- ✅ **Good**: call out things done well

Reference file and line where possible. Do not flag style issues that a linter or formatter already enforces.

## Step 3: Generate the PR description

Use exactly this structure and these headings, in this order:

```markdown
## 1. Summary
<2-4 sentences: what changed, why, and the Jira link/key.>
Jira: <JIRA-KEY>

## 2. Files Changed
| File | Change type | What changed |
|---|---|---|
| `path/to/file.ext` | Added / Modified / Deleted | One-line description |

## 3. Architecture Followed
<Pattern, layers, and conventions used, e.g. component structure, service/state
pattern, naming conventions, folder structure. Mention any deviation and why.>

## 4. Notes for Reviewer to Check
- [ ] <Specific area needing attention>
- [ ] <Risky logic, edge case, or trade-off>
- [ ] <Anything intentionally left out or deferred>

## 5. Sanity Check
- [ ] Code builds locally without errors
- [ ] Lint and formatting pass
- [ ] Unit tests added/updated and passing
- [ ] No console logs, commented-out code, or secrets
- [ ] No unrelated changes included
- [ ] Self-reviewed the diff
- [ ] Docs/README updated (if applicable)

## 6. Test Steps
1. <Setup or precondition, e.g. branch, env, test data>
2. <Action to perform>
3. <Expected result>
Include happy path, at least one edge case, and a regression check.
```

Rules for the description:
- Base every section on the actual diff. Do not invent files or behavior.
- Files Changed must list every file in the diff.
- Test Steps must be concrete and reproducible by someone unfamiliar with the change.
- Leave a section as "N/A" with a brief reason rather than deleting it.

## Step 4: Output format

Return in this order:

1. **PR Title** in a code block, ready to copy
2. **PR Description** in a markdown code block, ready to paste
3. **Review Findings**, grouped by 🔴 Blockers, 🟡 Suggestions, 🟢 Nits, ✅ Good
4. **Verdict**: `Approve`, `Approve with suggestions`, or `Request changes`, with a one-line reason

Keep the review factual and constructive: explain why something is an issue and suggest a fix.

## Example

**User:** "Review this PR: TXT-12220, add label to page"

**Output:**

PR Title:
```
TXT-12220-Add a label to the page
```
(followed by the full 6-section description, review findings, and verdict)