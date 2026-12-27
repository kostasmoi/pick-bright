Android app for Google Play: a Trusted Web Activity around https://pickbright.netlify.app, package `com.godforgestudios.pickbright`.

1. `npm i @bubblewrap/core`, then `node generate.cjs <folder>`. Raise `appVersionCode` for every upload.
2. In that folder, with Android SDK 36: `gradle bundleRelease`, then sign with `jarsigner`. The upload key is not in this repository.
3. `public/.well-known/assetlinks.json` must list the upload key and, after the first upload, the Play app signing key (Play Console, App integrity). Without it the app shows an address bar.

Store texts are in `store/listing`, images in `store/images`.
