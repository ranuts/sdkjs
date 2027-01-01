# Changelogs: process log

This directory records fork maintenance work **as it happened**: why we did it, what
options we evaluated, what changed, every pitfall and root cause we hit, how we verified
it, and what remains. Outcomes live in code and git history; process lives here.

## Naming

`YYYY-MM-DD-<short-english-slug>.md`; date is when the work lands (submit in the same PR
as the code/build/config change, enforced by `.github/workflows/changelog-guard.yml`).

## Structure per entry (exhaustive / 事无巨细)

Every entry must include these six `##` headings:

1. `## Context` — why we did it, starting state, related upstream/downstream issues or PRs
2. `## Thinking and evaluation` — options table with **Chosen** / **Rejected** / **Deferred** and reasons
3. `## Approach` — file-level summary of what changed and key design choices
4. `## Problems and fixes` — every pitfall encountered, root cause, and exact fix
5. `## Verification` — exact commands/CI runs executed, outcomes, and what was not verified
6. `## Leftovers` — unfinished work, upstream PR follow-ups, known gaps

One-line summaries are not done. Record facts and judgments at the time only; mark
speculation explicitly.

### Never put privacy or security material here

No API tokens, OAuth secrets, passwords, personal emails, account/user IDs, private
deployment domains, raw cookies, or local machine absolute paths (`/Users/<name>/...`).
Use generic placeholders (`/Users/me/...`) instead.

## Index

| Date       | File                                                                                                       | PR / Issue | One-liner                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------- |
| 2027-01-01 | [2027-01-01-establish-agents-and-changelog-governance.md](./2027-01-01-establish-agents-and-changelog-governance.md) | —          | Establish `AGENTS.md` (`CLAUDE.md` symlink), `changelogs/` process-log convention, and `changelog-guard.yml` CI gate |
