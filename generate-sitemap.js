// Sitemap generation lives in scripts/build-pages.mjs (real URLs, no hash fragments).
const { spawnSync } = require('child_process');
const path = require('path');

const result = spawnSync(process.execPath, [path.join(__dirname, 'scripts/build-pages.mjs')], { stdio: 'inherit' });
process.exit(result.status == null ? 1 : result.status);
