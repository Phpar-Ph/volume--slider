# Native Module Setup Guide

This guide explains how to properly set up and build the native Android module for the volume slider.

## Prerequisites

### Required Tools

- Node.js and npm
- Android Studio with Android SDK
- Java Development Kit (JDK) 11+
- Android NDK (optional, for advanced builds)

### Required SDK Components

- Android SDK Platform (API level 34 or higher recommended)
- Android SDK Build Tools (34.0.0 or compatible)
- Android Emulator or Physical Device

## Manual Setup for Development

### Step 1: Copy Kotlin Files

The Kotlin files for the native module are located at:

```
android/app/src/main/java/com/volumeslider/
├── VolumeSliderModule.kt
├── VolumeSliderPackage.kt
└── MainApplication.kt
```

These files are already created and contain all necessary code.

### Step 2: Update AndroidManifest.xml

The manifest file is located at:

```
android/app/src/main/AndroidManifest.xml
```

Ensure it includes these permissions:

```xml
<uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
<uses-permission android:name="android.permission.VIBRATE" />
```

### Step 3: Register Native Module

The native module is registered in `MainApplication.kt`. Make sure the Expo framework is properly initialized.

For Expo projects, you typically don't need to manually register native modules in `MainApplication.kt` as Expo handles this automatically through its plugin system.

## Building with Expo

### Using Expo CLI

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build for Android:**

   ```bash
   npm run android
   ```

3. **For production build:**
   ```bash
   eas build --platform android
   ```

### Using Local Development Build

If you need to create a development build with the native module:

```bash
npx expo prebuild --clean
npm run android
```

## Building with Android Studio

1. **Open Android Project:**

   - Launch Android Studio
   - Select "Open an Existing Project"
   - Navigate to `android/` directory

2. **Sync Gradle:**

   - Android Studio will automatically sync
   - Wait for indexing to complete

3. **Build:**

   - Select Build → Build Bundle(s) / APK(s)
   - Choose "Build APK"

4. **Run on Emulator/Device:**
   - Select Run → Run 'app'
   - Choose your target device

## Building from Command Line

### Prerequisites

- Set ANDROID_HOME environment variable
- Ensure Android SDK is in PATH

### Build APK

```bash
cd android
./gradlew assembleDebug
```

The APK will be generated at:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Build App Bundle (for Google Play)

```bash
cd android
./gradlew bundleRelease
```

The bundle will be generated at:

```
android/app/build/outputs/bundle/release/app-release.aab
```

## Troubleshooting Native Module Build Issues

### Issue: "VolumeSliderModule not found"

**Solution:**

1. Verify package name is correct: `com.volumeslider`
2. Check that Kotlin files are in correct directory: `android/app/src/main/java/com/volumeslider/`
3. Ensure AndroidManifest.xml has correct package declaration
4. Clean build: `./gradlew clean && ./gradlew build`

### Issue: "R class not found" or "Cannot resolve symbol"

**Solution:**

1. Sync Gradle: `./gradlew sync` or in Android Studio: File → Sync Now
2. Invalidate caches: File → Invalidate Caches → Invalidate and Restart
3. Rebuild project

### Issue: "Kotlin compilation error"

**Solution:**

1. Check Kotlin version in `build.gradle`
2. Ensure kotlinVersion is compatible with your Gradle version
3. Update Kotlin plugin if needed

### Issue: "Permission denied" for build files

**Solution:**

```bash
# On macOS/Linux
chmod +x gradlew

# Then run build
./gradlew build
```

## Testing the Native Module

### Create a Test Activity

To verify the native module works, you can create a simple test:

1. **In `VolumeSliderModule.kt`, add a test method:**

```kotlin
@ReactMethod
fun testModule(promise: Promise) {
    try {
        val maxVol = audioManager.getStreamMaxVolume(AudioManager.STREAM_MUSIC)
        promise.resolve("Module loaded. Max volume: $maxVol")
    } catch (e: Exception) {
        promise.reject("ERROR", e.message)
    }
}
```

2. **In your React component:**

```typescript
import { NativeModules } from "react-native";

const { VolumeSliderModule } = NativeModules;

VolumeSliderModule.testModule()
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err));
```

## Build Configuration Reference

### gradle.properties

Location: `android/gradle.properties`

Important properties:

```properties
org.gradle.jvmargs=-Xmx2048m
android.useAndroidX=true
android.enableJetifier=true
android.build.tools.version=34.0.0
```

### build.gradle (Project Level)

Key configurations:

- compileSdkVersion: 34+
- minSdkVersion: 21+ (Android 5.0+)
- targetSdkVersion: 34+
- kotlinVersion: 1.9.x+

### build.gradle (App Level)

Ensures dependencies include:

```gradle
dependencies {
    implementation 'com.facebook.react:react-native:+'
    implementation 'com.google.android.material:material:1.9.0'
}
```

## Development Tips

### Hot Reload

React Native supports hot reload for JavaScript changes, but native module changes require rebuild:

```bash
npm run android
```

### Debug Logging

Add logging to your native module:

```kotlin
import android.util.Log

class VolumeSliderModule(...) {
    private val TAG = "VolumeSliderModule"

    @ReactMethod
    fun someMethod(promise: Promise) {
        Log.d(TAG, "Method called")
        // ... code
    }
}
```

View logs with:

```bash
adb logcat | grep VolumeSliderModule
```

### Inspecting Native Code

Use Android Studio's debugger:

1. Set breakpoints in Kotlin code
2. Run app in debug mode: `./gradlew installDebug`
3. Android Studio will hit breakpoints

## Publishing to Google Play Store

### Preparation

1. Create release keystore:

   ```bash
   keytool -genkey -v -keystore my-release-key.keystore \
     -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
   ```

2. Configure signing in `android/app/build.gradle`:

   ```gradle
   signingConfigs {
       release {
           storeFile file("../my-release-key.keystore")
           storePassword "your-store-password"
           keyAlias "my-key-alias"
           keyPassword "your-key-password"
       }
   }
   ```

3. Build release bundle:
   ```bash
   ./gradlew bundleRelease
   ```

### Upload to Play Store

1. Go to Google Play Console
2. Create new app
3. Upload bundle from `android/app/build/outputs/bundle/release/app-release.aab`
4. Fill in app details and publish

## Version Management

### Update Version

In `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        versionCode 1  // Increment for each release
        versionName "1.0.0"  // Semantic versioning
    }
}
```

### Gradle Version

Check current version:

```bash
./gradlew --version
```

Update wrapper (optional):

```bash
./gradlew wrapper --gradle-version 8.4
```

## Resources

- [Android Studio Documentation](https://developer.android.com/studio)
- [React Native Android Setup](https://reactnative.dev/docs/environment-setup)
- [Gradle Build System](https://developer.android.com/build)
- [Kotlin Documentation](https://kotlinlang.org/docs)
- [Android AudioManager API](https://developer.android.com/reference/android/media/AudioManager)

---

**Last Updated:** 2024
