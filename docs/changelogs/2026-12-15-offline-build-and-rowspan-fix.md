# Offline build pipeline, parallel CI, V3 source maps, and HTML paste rowspan fix

## Context

`ranuts/document` previously shipped a third-party precompiled ONLYOFFICE `9.3.0.133` bundle under `public/sdkjs/`. Fixing internal engine bugs (such as HTML table paste losing adjacent rowspans in `ranuts/document#369`) forced hand-editing 15.7 MB minified `sdk-all.js` bundles. At the same time, upstream `ONLYOFFICE/sdkjs` had 0 external community PRs merged across the last 300 merged PRs, making upstream turnaround unusable for timely fixes.

## Thinking and evaluation

| Option | Decision | Reason |
| --- | --- | --- |
| Decompile minified `sdk-all.js` into TypeScript | Rejected | 50+ MB Closure-compiled JS with no source maps; decompilation loses module boundaries and breaks upstream upgrades. |
| Wait on upstream `ONLYOFFICE/sdkjs` PR merge | Rejected | Upstream merged 0/300 recent external PRs; median open external PR age was 57 days. Submitted upstream PR `#4928` as courtesy, not blocker. |
| Thin fork `ranuts/sdkjs` from `v9.3.0.133` with automated CI builds | Chosen | Preserves readable source editing, keeps minimal atomic commits for future upstream rebases, and matches `ranuts/document`'s `web-apps 9.3.0.133`. |

## Approach

- Created maintenance branch `ranuts-v9.3.0.133` from tag `v9.3.0.133` and set it as default branch.
- Fixed HTML table paste rowspan handling directly in `common/wordcopypaste.js`:
  - Removed destructive `nMinRowSpanCount` subtraction during table width scan.
  - Allowed childless continuation `<tr></tr>` rows when `oRowSpans[0]` is active.
- Extracted the 11 KB offline adapter IIFE into `offline/offline-patch.js` and added `offline/apply-offline-patch.mjs` to append it to `{cell,word,slide}/sdk-all-min.js` and verify all 16 runtime contract symbols required by `ranuts/document`.
- Added `.github/workflows/build-offline.yml` with 4-way parallel jobs (`compile-editor` matrix `[word, cell, slide]` + `copy-assets`) and a final `package` job that publishes `sdkjs-offline.tar.gz`, `sdkjs-sourcemaps.tar.gz`, and `SHA256SUMS.txt` on `ranuts-v*` tags.
- Disabled inherited upstream workflows (`Check sdkjs`, `CodeQL`) to avoid noisy fork failures.

## Problems and fixes

- **Closure Compiler `ADVANCED` mangled SDK properties**: The first CI run (`49448717422`) compiled cleanly in 7m01s, then failed contract verification on missing `sendImgUrls` because `Gruntfile.js` defaults to `--level=ADVANCED`. Switching to `--level=SIMPLE` matched the existing offline bundle's property-preserving output and passed all 16 contract symbols.
- **Sequential build duration**: Single-job compilation took 6m32s. Splitting `word`/`cell`/`slide` and `copy-other` into parallel matrix jobs reduced end-to-end wall time to 2m50s while adding `--map` V3 Source Map generation separated from `deploy/sdkjs/`.

## Verification

- Initial `--level=SIMPLE` run `49449887939`: passed in 6m32s; all 16 contract symbols verified across `cell`, `word`, `slide`; `sdkjs-offline.tar.gz` = 31 MB.
- Parallel + Source Maps run `49455722582`: passed in 2m50s (`word` 2m04s, `slide` 2m18s, `cell` 2m31s, `copy-assets` 46s, `package` 19s); `sdkjs-offline.tar.gz` = 31 MB, `sdkjs-sourcemaps.tar.gz` = 42 MB.
- Published GitHub Releases `ranuts-v9.3.0.133-1` and `ranuts-v9.3.0.133-2`.
- Not verified yet: end-to-end drop-in replacement inside `ranuts/document` Playwright suite (deferred until sync script with whitelist guard is added).

## Leftovers

- Add a whitelist-protected sync script in `ranuts/document` to pull Release tarballs and verify `SHA256SUMS.txt` without overwriting local custom files (`x2t_helper.js`, `x2t.worker.js`, `AllFonts.js`).
- Track upstream `ONLYOFFICE/sdkjs#4928`; drop the local `wordcopypaste.js` commit on future rebase if upstream merges an equivalent fix.
