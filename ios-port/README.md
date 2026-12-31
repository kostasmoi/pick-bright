# PickBright for iOS — implementation branch

This branch builds the same production PickBright web source locally into a Capacitor 8 iPhone application. It does not navigate to the hosted website as its main app. The existing catalog, scores, notes, legal pages, shelf, routine, and local history are kept. The Android and live web main branch are untouched.

## Before signing
1. Confirm the Bundle ID picked in App Store Connect. The current build defaults to `com.moysiadis.pickbright` (the App ID that exists at Apple; Android uses com.godforgestudios.pickbright); if Apple's existing ID differs, update both CI configurations and the Supabase redirect.
2. In Supabase Authentication > URL Configuration > Redirect URLs, add the exact URL `com.moysiadis.pickbright://auth/callback`. Keep existing web redirect URLs. Test sign-up verification, sign-in, password recovery, account deletion and any enabled third-party sign-in. If Google is enabled, verify Apple's equivalent sign-in requirement.
3. For the existing scoring data, check the README's note about verifying EU annex source freshness before launch.
4. App Store review: account creation is optional in the source; if reviewers should test sync, provide a dedicated test account. Recheck App Privacy against the iOS build; it no longer guesses the country from the IP-based CDN endpoint. Confirm encryption/export compliance separately.

## Sign-in
On with `IOS_ACCOUNTS=1` (set in `codemagic.yaml` and in the GitHub check). Without it the app has no account at all.
- Only Apple and Google, no email and password. Each button shows only while its provider is on in Supabase.
- Apple uses the iOS sheet (`apple-login`, a small local Capacitor plugin) and `signInWithIdToken`. It needs the "Sign in with Apple" capability on the App ID and in the profile, and the bundle ID under Client IDs of the Apple provider in Supabase.
- Google opens its own page and returns to the app. It needs an iOS client ID in `google-client-id.txt`, also listed under Client IDs of the Google provider. Without the file it goes through Supabase's address.
- Deleting an account made with Apple also ends the link at Apple (`supabase/functions/apple-revoke`, secrets APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_KEY_P8).

## Build
- `bash ios-port/build.sh` installs dependencies, runs the web tests, generates the catalog, builds the web bundle, packs the catalog (`pack.mjs`) and generates the Xcode project in `ios/`. It runs on Linux too; compiling needs macOS with Xcode 26 or newer (Capacitor 8). Use a clean checkout: it patches the source and package.json on purpose (`prepare.mjs`).
- A push to `ios-app` compiles the app on GitHub Actions and opens it in an iPhone simulator (`smoke.sh`).

## Upload to App Store Connect (no Mac needed)
1. In App Store Connect create the app with bundle ID `com.moysiadis.pickbright`.
2. App Store Connect > Users and Access > Integrations > App Store Connect API: create a team key with the Admin role (needed for cloud signing).
3. GitHub > Settings > Secrets and variables > Actions, add: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `APPLE_TEAM_ID`, `ASC_KEY_P8` (the whole text of the .p8 file). Never put them in the repository or in a chat.
4. Push a tag such as `ios-1.0.0-1`. The build is signed and uploaded; it shows up in TestFlight. Nothing is submitted for review.

The route in use is `codemagic.yaml` (workflow `pickbright-ios`, App Store Connect integration `GodForge`), which needs none of these secrets.

## Device checks before review
- Fresh install, country/language selection, tabs, safe areas and keyboard.
- Native barcode scanner on physical iPhone (EAN-8, EAN-13, UPC), manual barcode, photo barcode, cancel and camera denied. The native camera opens from the Scan button; this differs from the original Android preview. Obtain real iPhone screenshots for the store.
- Food and cosmetics product data, images, search, scores, source links, photo OCR, saved items and offline behaviour.
- Sign-in/deep links, account deletion, data sync, logout and recovery. Supabase allowlisting is necessary.
- Check privacy and Apple's required-reason API declarations for the actual dependencies and archive, test CSV export and external links on device, and validate App Store export. This branch is an implementation, not an assurance of App Review approval.
