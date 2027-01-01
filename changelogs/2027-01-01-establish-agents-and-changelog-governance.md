# 2027-01-01 — Establish `AGENTS.md`, `changelogs/` convention, and CI guard

## Context

`ranuts/sdkjs` is maintained as a public thin-fork of `ONLYOFFICE/sdkjs` feeding `ranuts/document`. While `ranuts/document` already enforced `AGENTS.md` + `docs/changelogs/` + `.github/workflows/changelog-guard.yml`, this fork repository had no `AGENTS.md`, no `changelogs/` directory, and no automated CI check to keep fork-maintenance decisions documented over time.

## Thinking and evaluation

| Option | Decision | Reason |
| --- | --- | --- |
| Add `AGENTS.md` (+ `CLAUDE.md` symlink), `changelogs/README.md`, and `.github/workflows/changelog-guard.yml` on `ranuts-v9.3.0.133` | **Chosen** | Aligns all `ranuts/*` repositories on one self-enforcing convention while keeping upstream PR branches clean of fork governance files. |
| Rely on manual memory or only `AGENTS.md` without a CI guard | **Rejected** | Soft conventions decay across sessions and contributors; a lightweight Node-based GitHub Actions guard catches missing process logs and leaked local paths automatically. |

## Approach

- Added `AGENTS.md` and `CLAUDE.md` (symlink -> `AGENTS.md`) documenting repository role, thin-fork/upstream PR isolation, changelog requirements, and public-repo privacy rules.
- Added `changelogs/README.md` with the 6-section template and index table, plus this initial entry.
- Added `.github/workflows/changelog-guard.yml` (least-privilege `contents: read` + `pull-requests: read`) enforcing:
  - 6-section structure and `changelogs/README.md` indexing on every `changelogs/YYYY-MM-DD-*.md` file;
  - rejection of leaked `/Users/<name>/` local paths in `changelogs/`;
  - required changelog + index update when PRs modify code, build, or workflow files (with `skip-changelog` label escape hatch).

## Problems and fixes

- None during initial setup.

## Verification

- Verified symlink `CLAUDE.md -> AGENTS.md` and YAML/script syntax locally.
- Verified `.github/workflows/changelog-guard.yml` runs on the pull request introducing this change.

## Leftovers

- Record future upstream syncs, patches, and release tags under `changelogs/`.
