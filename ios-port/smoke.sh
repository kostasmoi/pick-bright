#!/usr/bin/env bash
# Opens the built app in an iPhone simulator twice: as a new user, and straight on a product. Screens go to $RUNNER_TEMP/screens.
set -euo pipefail
APP="$1"; ID="${IOS_BUNDLE_ID:-com.moysiadis.pickbright}"; OUT="${RUNNER_TEMP:-/tmp}/screens"; mkdir -p "$OUT"
test -s "$APP/public/index.html"; test -s "$APP/public/data/meta.json"; test -s "$APP/public/data/p.bin"
/usr/libexec/PlistBuddy -c 'Print :NSCameraUsageDescription' "$APP/Info.plist"
echo "::notice::App size $(du -sm "$APP" | cut -f1) MB, $(xcodebuild -version | tr '\n' ' ')"
UDID=$(xcrun simctl list devices available -j | python3 -c "import json,sys; d=json.load(sys.stdin)['devices']; print([x['udid'] for k in sorted(d) if 'iOS' in k for x in d[k] if x['name'].startswith('iPhone')][-1])")
xcrun simctl boot "$UDID"; xcrun simctl bootstatus "$UDID" -b >/dev/null
# Screens are also written as notices, so they can be read without signing in to GitHub.
shot() {
  xcrun simctl io "$UDID" screenshot "$OUT/$1.png" >/dev/null
  sips -s format jpeg -s formatOptions 45 --resampleWidth 300 "$OUT/$1.png" --out "$OUT/$1.jpg" >/dev/null
  base64 -i "$OUT/$1.jpg" | tr -d '\n' | fold -w 3500 | awk -v n="$1" '{printf "::notice title=%s-%02d::%s\n", n, NR, $0}' > "$OUT/$1.txt"
}
# A blank screen makes a tiny picture (about 11 KB with a system banner, 20 KB or more with the app drawn). Waits until the app is drawn.
drawn() {
  local from=$SECONDS size=0
  while (( SECONDS - from < $2 )); do sleep 3; shot "$1"; size=$(stat -f %z "$OUT/$1.jpg"); (( size > 15000 )) && break; done
  echo "::notice::Screen $1 ($3): $size bytes after $((SECONDS - from)) s"
  (( size > 15000 )) || { echo "::error::Screen $1 stayed blank"; exit 1; }
}
xcrun simctl install "$UDID" "$APP"; xcrun simctl launch "$UDID" "$ID"; drawn new 120 "first start, simulator just booted"
xcrun simctl terminate "$UDID" "$ID"; xcrun simctl uninstall "$UDID" "$ID"; xcrun simctl install "$UDID" "$APP"
xcrun simctl launch "$UDID" "$ID"; drawn new 30 "first start again, freshly installed"
xcrun simctl terminate "$UDID" "$ID"
python3 - "$APP/public/index.html" <<'PY'
import sys
p=sys.argv[1]; t=open(p).read()
s="<script>localStorage['pickbright.settings']=JSON.stringify({cc:'UK',lang:'en'});location.hash='#/p/5201054017418'</script>"
open(p,'w').write(t.replace('<head>','<head>'+s,1))
PY
xcrun simctl install "$UDID" "$APP"; xcrun simctl launch "$UDID" "$ID"; sleep 15; shot product
xcrun simctl spawn "$UDID" launchctl list | grep -q "$ID" || { echo "::error::The app is not running"; exit 1; }
