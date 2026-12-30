# PickBright for iOS — implementation branch

This branch builds the same production PickBright web source locally into a Capacitor 8 iPhone application. It does not navigate to the hosted website as its main app. The existing catalog, scores, notes, legal pages, shelf, routine, and local history are kept. The Android and live web main branch are untouched.

## Before signing
1. Confirm the Bundle ID picked in App Store Connect. The current build defaults to `com.godforgestudios.pickbright` (matching Android's package name); if Apple's existing ID differs, update both CI configurations and the Supabase redirect.
2. In Supabase Authentication > URL Configuration > Redirect URLs, add the exact URL `com.godforgestudios.pickbright://auth/callback`. Keep existing web redirect URLs. Test sign-up verification, sign-in, password recovery, account deletion and any enabled third-party sign-in. If Google is enabled, verify Apple's equivalent sign-in requirement.
3. For the existing scoring data, check the README's note about verifying EU annex source freshness before launch.
4. App Store review: account creation is optional in the source; if reviewers should test sync, provide a dedicated test account. Recheck App Privacy against the iOS build; it no longer guesses the country from the IP-based CDN endpoint. Confirm encryption/export compliance separately.

## Build
- Requires macOS, Xcode 26+ (Capacitor 8), Node 22, xz, and npm access.
- `bash ios-port/build.sh` installs dependencies, runs existing web tests, generates the catalog, compiles the web bundle, generates a fresh Xcode project, and adds iPhone configuration, barcode plugin, permissions, icon and native auth callback. Run in a clean checkout: it changes generated source and package.json on purpose. The production web CI is unaffected on main.
- GitHub Actions workflow `PickBright iOS validation` checks an unsigned simulator compile. It is not a distributable IPA and does not send anything to Apple.

## Signed IPA (Windows is fine)
- Connect this GitHub repo to Codemagic, choose the ios-app branch and the PickBright iOS workflow.
- In Codemagic's Team integrations, add your App Store Connect API key with reference name `PickBright`. In Team Code signing identities, configure an App Store distribution certificate and matching provisioning profile (use an App Store Connect API integration to fetch/create them if available). Never paste private signing credentials into chat or GitHub.
- Confirm the bundle ID matches the profile. Start a signed build only after checking the provider's cost/allowance. Download the .ipa artifact.
- In a Mac Xcode project alternatively configure your developer team and App Store distribution signing, then archive and export/upload.
- Once you configure the PickBright integration and deliberately start the signed workflow, Codemagic uploads the IPA to App Store Connect. It does not submit for App Review or TestFlight beta review and does not release the app. Verify the resulting build in TestFlight first.

## Device checks before review
- Fresh install, country/language selection, tabs, safe areas and keyboard.
- Native barcode scanner on physical iPhone (EAN-8, EAN-13, UPC), manual barcode, photo barcode, cancel and camera denied. The native camera opens from the Scan button; this differs from the original Android preview. Obtain real iPhone screenshots for the store.
- Food and cosmetics product data, images, search, scores, source links, photo OCR, saved items and offline behaviour.
- Sign-in/deep links, account deletion, data sync, logout and recovery. Supabase allowlisting is necessary.
- Check privacy and Apple's required-reason API declarations for the actual dependencies and archive, test CSV export and external links on device, and validate App Store export. This branch is an implementation, not an assurance of App Review approval.
