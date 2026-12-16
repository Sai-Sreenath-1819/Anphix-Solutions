# Rollback and Recovery

Baseline source commit cd5a0f7 on original main. Verified updated baseline development commit 4ad01b6, pushed to origin/develop-v2. Original main remains cd5a0f7 in supplied git log. Preserve backup at C:\Users\anant\Anphix-Solutions-main and active clone at C:\Users\anant\Anphix-Solutions.

## Before edits
git status
git branch --show-current
git log -3 --oneline
git diff --stat

Confirm develop-v2 and record current known-good SHA. Do not restore/reset files containing uncommitted user work.

## Recovering a scoped uncommitted change
Review git diff -- <file>. If owner confirms that only the intended change should be discarded, restore that specific file with git restore -- <file>. If staged, use git restore --staged -- <file> before deciding whether to restore working copy. Save a patch or copy first where needed. Never use broad destructive reset/clean as the default.

## Revert committed change on shared branch
Review git show <commit> and dependencies; coordinate with collaborator.
git revert <commit>
Resolve conflicts intentionally; run npm ci if lockfile changed, then lint/build/audit and regression tests.
Commit/revert records must be retained; push develop-v2 only after verification. Do not rewrite shared history or force push.

## Production recovery
Before merge: confirm production branch/provider, previous deploy ID or exact known-good SHA, access and restore method. If release fails, coordinate rollback using the provider's verified prior deployment or a reviewed revert PR; verify current live content, redirects/forms, domain/HTTPS and origin state. Do not assume a specific provider button or alter DNS blindly. Record incident, observed symptoms, rollback verification, and follow-up fix. Approval required for production action.
