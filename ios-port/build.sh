#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# The project can be generated anywhere; compiling it needs macOS and Xcode 26 or newer.
if [[ "$(uname -s)" == Darwin ]]; then xcodebuild -version; fi
node --version
command -v xz >/dev/null || brew install xz
npm ci
npm test
# Install native dependencies only in the iOS build checkout; the web project's lockfile is unaffected.
npm install --save --package-lock=false @capacitor/core@8 @capacitor/cli@8 @capacitor/ios@8 @capacitor/app@8 @capacitor/browser@8 @capacitor/barcode-scanner@3.1.5
if [[ "${IOS_ACCOUNTS:-}" == 1 ]]; then npm install --save --package-lock=false ./ios-port/apple-login; fi
node ios-port/prepare.mjs
node --max-old-space-size=6000 scripts/build-data.mjs data-src/food.tsv.xz data-src/beauty.jsonl.xz 2026-12-27
npm run build
node ios-port/pack.mjs dist/data
test -s dist/index.html
test -s dist/data/meta.json
npx cap add ios
npx cap sync ios
python3 ios-port/configure.py
echo "iOS project generated at ios/App/App.xcodeproj"
