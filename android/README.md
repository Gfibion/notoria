# Novaryn Android floating quick note

This is the existing Vite app packaged with Capacitor, not an Expo app. It keeps the same WatermelonDB/IndexedDB store in its Android WebView. Desktop Document Picture-in-Picture remains separate.

## Build a test APK locally

Prerequisites: Node 24+ (Capacitor 9 requirement), Bun, Android Studio with SDK Platform 37 (the generated project compile SDK), and a compatible JDK (Capacitor Android Java source level is 21). Let Android Studio install the Gradle/Android Gradle Plugin versions specified by this project and resolve any toolchain requirements they report. Set `ANDROID_HOME` to the local SDK location and accept its licenses.

From the repository root:

```sh
bun install
bun run build
bunx cap sync android
bunx cap open android
```

In Android Studio, select the `app` module and build a debug APK. Or, after configuring the SDK and Java:

```sh
cd android
./gradlew assembleDebug
```

The debug output is `android/app/build/outputs/apk/debug/app-debug.apk`. Install it on an Android 8+ phone with Android Studio or `adb install -r app-debug.apk`. For distribution, use Android Studio's signed APK/AAB flow with your own protected signing key; do not commit it. Google Play may require declarations and review for the special-use foreground service and overlay permission. No Play release or signed APK is provided by this change.

## Use

1. Open Novaryn, then Settings → Display over other apps.
2. Tap Allow display over other apps and grant the Android special-access permission. Return to Novaryn and tap Launch floating editor. Notification permission is requested on Android 13+; the foreground service remains user-visible through Android's active-app controls if notifications are denied.
3. Switch to another app and tap the N bubble. Drag the header to reposition, drag Resize to change its size, or tap − to minimize to the bubble.
4. Save or Maximize retains the draft privately on the device and opens Novaryn. Only after its usual note store writes, flushes to IndexedDB, and reads back the note does the app acknowledge the handoff and clear the draft. The note opens in the full editor. The overlay then stops; launch it again from Novaryn for another note.
5. Stop through Settings, the ongoing notification, or the editor. Unsaved text is retained as a local scratch draft and can be recovered by relaunching the bubble. It is not a saved notebook note until confirmed. Empty drafts do not create notes.

The bubble never starts at boot. Pending drafts survive process restart. Retries use a stable note ID, avoiding duplicate notes or overwriting later edits. Revoking overlay access stops the service. This stores scratch text in app-private preferences, not end-to-end encrypted backups or Safe Folder; Android OS backup is disabled for the wrapper. No network is needed to write notes. AI, payments and cloud backup still require their usual connection.

## Required device checks before release

- Permission grant, denial, revocation, notification denial, and Stop action.
- Bubble drag, editor resize, keyboard/touch interaction on a small screen, minimize and maximize.
- Save while offline, restart during handoff, and retry after a failed acknowledgement; confirm one note with the expected text.
- Force-stop/reopen with pending scratch text; ensure the draft remains recoverable.
- Phone manufacturers may restrict overlays/background services. Validate on the Android versions/devices you intend to support.

This workspace has no Java/Android SDK or device emulator. Native compilation and phone behavior have not been verified here; web tests cannot prove the Android overlay works.
