# Putting Nirig in Google Play and the App Store

The apps in this folder are the web app packed with Capacitor 8. Everything is inside, including the voice, so they work without internet. They have no accounts, ads, analytics, purchases or links out.

**Ready here**
- `android/`: the Android project (targets Android 16, API 36, runs on Android 7 and newer)
- `ios/`: the iPhone and iPad project (iOS 15 and newer, needs Xcode 26 or newer)
- `listing/`: store pictures, and `listing/listing.md` with the texts and the answers for the store forms
- Privacy policy: https://aihanna2026-prog.github.io/kids-teaching-app/privacy.html
- GitHub > Releases > "Test build": an Android test app, and the unsigned Google Play file. GitHub rebuilds them whenever this folder changes, or when you press Actions > Build the store apps > Run workflow.

**The iPhone app** was built on 29 December 2026 and opened on a virtual iPhone. The picture is under GitHub > Releases > "iPhone test". Lessons were not played there. The build for real iPhones ran out of time on GitHub's slow Mac, so it is not confirmed yet. To run it again, press Actions > Build the iPhone app > Run workflow. GitHub is often short of free Macs, so it may need a few tries.

**Only the account owner can do**
- pay for and verify the developer accounts, and accept their agreements
- sign the apps with their own keys
- fill in the store forms, submit, and answer the reviewers

## Decide first: the app ID
It is `app.nirig.kids` now. **It can never be changed after the first upload**, so change it before that if you want your own, such as `com.yourcompany.nirig`:
- `capacitor.config.json`: `appId`
- `android/app/build.gradle`: `namespace` and `applicationId`
- `android/app/src/main/res/values/strings.xml`: `package_name` and `custom_url_scheme`
- the first line of `MainActivity.java`, and the folder it is in
- Xcode: App > Signing & Capabilities > Bundle Identifier

## Get the project running
Needs Node 22 or newer.
```
cd store
npm ci
npm run sync
```
Run `npm run sync` again after every change to the web app.

## Google Play
1. Make an upload key and keep it safe, with a copy somewhere else:
   `keytool -genkey -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`
2. Put `upload.jks` in this folder, and next to it a file `keystore.properties`. Git ignores both. Never share them.
   ```
   storeFile=upload.jks
   storePassword=...
   keyAlias=upload
   keyPassword=...
   ```
3. `cd android && ./gradlew bundleRelease`. The signed file is `app/build/outputs/bundle/release/app-release.aab`.
4. In Play Console, create the app, upload the file, and fill in the forms from `listing/listing.md`.
5. A personal developer account made after 13 November 2023 must first run a closed test with at least 12 testers for 14 days in a row. Plan for that.

## App Store
Needs a Mac with Xcode 26 or newer.
1. `npm run ios` opens the project. Choose your team under Signing & Capabilities.
2. Choose "Any iOS Device", then Product > Archive, then Distribute App.
3. In App Store Connect, create the app and fill in the forms from `listing/listing.md`.

## Each new version
Raise `versionCode` and `versionName` in `android/app/build.gradle`, and the version and build number in Xcode.
