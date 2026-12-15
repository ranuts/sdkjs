import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DEPLOY_DIR = resolve(ROOT, 'deploy/sdkjs');
const PATCH_FILE = resolve(__dirname, 'offline-patch.js');

const EDITORS = ['cell', 'word', 'slide'];

// Keep in sync with ranuts/document test/unit/vendor-contract.test.ts
const REQUIRED_SYMBOLS = [
  'fetchFonts',
  'sendImgUrls',
  'g_oDocumentUrls',
  'getImageLocal',
  'asc_setAutoSaveGap',
  'autoSaveGapFast',
  'asc_Save',
  'asc_DownloadAs',
  'asc_CDownloadOptions',
  'isDocumentLoadComplete',
  'isLoadFullApi',
  'asc_setRestriction',
  'asc_registerCallback',
  'ConvertationOpenError',
  'asc_onEndAction',
  'isOffline',
];

const patch = readFileSync(PATCH_FILE, 'utf8').trim();
if (!patch.includes('window.isOffline')) {
  throw new Error('offline-patch.js does not contain expected window.isOffline marker');
}

for (const editor of EDITORS) {
  const minPath = resolve(DEPLOY_DIR, editor, 'sdk-all-min.js');
  if (!existsSync(minPath)) {
    throw new Error(`Missing built artifact: ${minPath}`);
  }
  let src = readFileSync(minPath, 'utf8');
  if (!src.includes('window.isOffline=!0')) {
    src = src.trimEnd() + '\n' + patch + '\n';
    writeFileSync(minPath, src, 'utf8');
    console.log(`[offline] Patched ${editor}/sdk-all-min.js (+${patch.length} bytes)`);
  } else {
    console.log(`[offline] Already patched: ${editor}/sdk-all-min.js`);
  }

  for (const sym of REQUIRED_SYMBOLS) {
    if (!src.includes(sym)) {
      throw new Error(`[contract] ${editor}/sdk-all-min.js is missing required symbol: ${sym}`);
    }
  }
  console.log(`[contract] Verified ${REQUIRED_SYMBOLS.length} symbols in ${editor}/sdk-all-min.js`);
}
