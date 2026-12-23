# Branch rulesets

A copy of the GitHub rulesets that protect this repository, kept here so the rules
are documented and reviewable like code. GitHub does **not** read these files — the
live rules are in **Settings → Rules → Rulesets**. When a rule changes, update the
file in the same pull request.

## `protect-master.json`

Applies to the default branch (`master`). Nobody can bypass it.

| Rule | Effect |
|------|--------|
| `deletion` | The branch cannot be deleted |
| `non_fast_forward` | No force pushes — history cannot be rewritten |
| `pull_request` | Every change arrives through a pull request (0 approvals required: a solo maintainer cannot approve their own PR). Only **merge** and **rebase** are allowed; squash is blocked so each Conventional Commit reaches `master` for release automation |

Planned: required status checks (lint, test, build) once CI exists.

## Commands

```sh
# Export the live ruleset (find the id with: gh api repos/{owner}/{repo}/rulesets)
gh api repos/{owner}/{repo}/rulesets/<id> \
  -q '{name,target,enforcement,bypass_actors,conditions,rules}'

# Apply the file to the existing ruleset
gh api -X PUT repos/{owner}/{repo}/rulesets/<id> --input .github/rulesets/protect-master.json

# Create it on a new repository
gh api -X POST repos/{owner}/{repo}/rulesets --input .github/rulesets/protect-master.json
```
