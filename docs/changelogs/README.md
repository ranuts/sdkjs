# Changelogs: process log

This directory records `ranuts/sdkjs` work **as it happened**: why we did it, what
options we evaluated, what changed, every pitfall and root cause we hit, how we verified
it, and what remains. Outcomes live in code and git history; process lives here.

## Naming

`YYYY-MM-DD-<short-english-slug>.md`; date is when the work lands (submit in the same commit/PR as the code or CI change).

File names sort by date only; order within a day is in the index table below.

## Structure per entry

1. **Context**: why we did it, starting state, related prior entries
2. **Thinking and evaluation**: options table with Chosen / Rejected / Deferred and reasons
3. **Approach**: what changed (file paths), key design choices
4. **Problems and fixes**: every pitfall in the session, root cause, fix (file-level)
5. **Verification**: what we ran, exact numbers, what we did not verify
6. **Leftovers**: unfinished work, known gaps, next steps

One-line summaries are not done. Record facts and judgments at the time only; mark
speculation explicitly.

### Never put privacy or security material here

No API tokens, OAuth client secrets/private keys, passwords, personal emails, account/user
IDs, raw cookies, or private console fields.

## Index

| Date       | File                                                                                               | Release / PR                                                                                                           | One-liner                                                                                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-15 | [2026-12-15-offline-build-and-rowspan-fix.md](./2026-12-15-offline-build-and-rowspan-fix.md)       | [`ranuts-v9.3.0.133-2`](https://github.com/ranuts/sdkjs/releases/tag/ranuts-v9.3.0.133-2), [`ONLYOFFICE/sdkjs#4928`](https://github.com/ONLYOFFICE/sdkjs/pull/4928) | Fork `v9.3.0.133` as thin fork, fix HTML paste rowspan bug in source, add 4-way parallel CI with `--level=SIMPLE` and separate V3 Source Maps |
