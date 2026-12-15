
[![License](https://img.shields.io/badge/License-GNU%20AGPL%20V3-green.svg?style=flat)](https://www.gnu.org/licenses/agpl-3.0.en.html)

## ranuts/sdkjs Offline Build & Maintenance

This fork maintains the offline `sdkjs` build used by [ranuts/document](https://github.com/ranuts/document), based on upstream `ONLYOFFICE/sdkjs` tag `v9.3.0.133` (matching `web-apps 9.3.0.133`).

### Branching & Patching Convention
- Maintenance branch: `ranuts-v9.3.0.133` (keep diffs minimal and atomic so future upstream version upgrades can rebase cleanly).
- Do not edit compiled bundles by hand — edit readable source files (e.g. `common/wordcopypaste.js`) and let CI rebuild.
- Offline adapter patch: `offline/offline-patch.js` is appended to `{cell,word,slide}/sdk-all-min.js` after compilation by `offline/apply-offline-patch.mjs`, which also verifies all 16 runtime contract symbols required by `ranuts/document`.

### Local Build
Requires Node.js 20+ and Java 17+:

```bash
cd build
npm ci
PRODUCT_VERSION=9.3.0.133 BUILD_NUMBER=1 npx grunt clean-deploy compile-word compile-cell compile-slide copy-other --level=SIMPLE
cd ..
node offline/apply-offline-patch.mjs
```

Outputs are generated under `deploy/sdkjs/`.

### CI & Release Workflow
Workflow: `.github/workflows/build-offline.yml`
- **Push to `ranuts-*` branch** or **Manual `workflow_dispatch`**: compiles `word`, `cell`, `slide` + static assets **in parallel** with Closure Compiler `--level=SIMPLE --map`, separates V3 Source Maps (`sdkjs-sourcemaps.tar.gz`) from production output, applies the offline patch, verifies all 16 contract symbols, and uploads `sdkjs-offline.tar.gz` + `sdkjs-sourcemaps.tar.gz` + `SHA256SUMS.txt` as GitHub Actions artifacts.
- **Push tag `ranuts-v*`** (e.g. `git tag ranuts-v9.3.0.133-2 && git push origin ranuts-v9.3.0.133-2`): automatically publishes a GitHub Release with `sdkjs-offline.tar.gz`, `sdkjs-sourcemaps.tar.gz`, and `SHA256SUMS.txt`.

### Process Changelogs
Record every code or CI change in [`docs/changelogs/`](docs/changelogs/README.md) (`YYYY-MM-DD-<short-english-slug>.md`) and register it in `docs/changelogs/README.md` following the same 6-section convention as `ranuts/document`.

---

## Sdkjs

JavaScript SDK which is a part of [ONLYOFFICE Document Server][2] and [ONLYOFFICE Desktop Editors][4]. Contains API for all the included components client-side interaction and implementation of [Office JavaScript APIs][5].

## Project Information

Official website: [http://www.onlyoffice.com](http://onlyoffice.com "http://www.onlyoffice.com")

Code repository: [https://github.com/ONLYOFFICE/sdkjs](https://github.com/ONLYOFFICE/sdkjs "https://github.com/ONLYOFFICE/sdkjs")

SaaS version: [https://www.onlyoffice.com/cloud-office.aspx](https://www.onlyoffice.com/cloud-office.aspx "https://www.onlyoffice.com/cloud-office.aspx")

## User Feedback and Support

If you have any problems with or questions about [ONLYOFFICE Document Server][2], please visit our official forum to find answers to your questions: [forum.onlyoffice.com][1] or you can ask and answer ONLYOFFICE development questions on [Stack Overflow][3].

  [1]: https://forum.onlyoffice.com
  [2]: https://github.com/ONLYOFFICE/DocumentServer
  [3]: http://stackoverflow.com/questions/tagged/onlyoffice
  [4]: https://github.com/ONLYOFFICE/DesktopEditors
  [5]: https://github.com/ONLYOFFICE/office-js-api
  
## License

Sdkjs is released under an GNU AGPL v3.0 license. See the LICENSE file for more information.
