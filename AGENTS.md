# AGENTS.md

Working agreement for coding agents (and humans) in `ranuts/sdkjs`.
`CLAUDE.md` is a symlink to this file. Edit this one.

## What this repository is

- Thin-fork of `ONLYOFFICE/sdkjs` building the offline `sdkjs-offline.tar.gz` bundle consumed by `ranuts/document`.
- **Upstream**: `ONLYOFFICE/sdkjs`
- **Default branch**: `ranuts-v9.3.0.133`
- **Build & release**: `.github/workflows/build-offline.yml` builds `sdkjs-offline.tar.gz` + `SHA256SUMS.txt` on tag push (`ranuts-v*`).
- **Downstream consumer**: Downstream sync into `ranuts/document` runs via `pnpm run sync:vendor -- --component sdkjs --tag <tag>`.

## Thin-fork & upstream PR boundary

- Keep fork-only governance files (`AGENTS.md`, `CLAUDE.md`, `changelogs/`, `.github/workflows/changelog-guard.yml`, and `ranuts`-specific release workflows) on the fork's default branch (`ranuts-v9.3.0.133`).
- When preparing a bug fix intended for an upstream PR to `ONLYOFFICE/sdkjs`, branch from an upstream-clean commit (or cherry-pick only the pure code/test fix commits) so the upstream PR contains zero fork governance files.
- Prefer minimal, well-scoped patches over sweeping refactors so rebasing onto future upstream releases stays cheap.

## Changelogs required (exhaustive / 事无巨细)

Every meaningful code, build, or workflow PR targeting `ranuts-v9.3.0.133` must include:

1. A detailed process log at `changelogs/YYYY-MM-DD-<short-english-slug>.md` with all six required sections (`## Context`, `## Thinking and evaluation`, `## Approach`, `## Problems and fixes`, `## Verification`, `## Leftovers`).
2. A matching index row in `changelogs/README.md`.

Enforced automatically by `.github/workflows/changelog-guard.yml` (escape hatch for trivial follow-ups: apply the `skip-changelog` PR label).

## Public-repo hygiene & privacy boundary

- This repository is **Public**.
- Never commit secrets, tokens, private keys, personal emails, private domains, or local machine absolute paths (`/Users/<name>/...`) in code, docs, or `changelogs/` — use generic placeholders (`/Users/me/...`).
- All GitHub Actions workflows must declare explicit least-privilege `permissions:`.
