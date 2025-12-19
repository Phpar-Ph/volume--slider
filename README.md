# 🎚️ Volume Slider - React Native App

A React Native app featuring a **floating volume slider** that appears when you swipe from the left edge of the screen. Adjust system media volume with an intuitive, animated overlay—even when hardware volume buttons aren't available.

![React Native](https://img.shields.io/badge/React%20Native-0.81-blue)
![Expo](https://img.shields.io/badge/Expo-54.0-black)
![Android](https://img.shields.io/badge/Platform-Android-green)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue)
![Kotlin](https://img.shields.io/badge/Native-Kotlin-orange)

## ✨ Key Features

### 🎯 Gesture Controls
- **Left Edge Swipe**: Swipe from the left edge (~5% of screen width) to summon the volume slider
- **Interactive Slider**: Tap anywhere on the slider to set volume, or drag for precise control
- **Quick Buttons**: +/- buttons for instant volume adjustment
- **Preset Buttons**: Jump to 25%, 50%, 75%, or 100% volume

### 🎨 Smooth UI/UX
- **Animated Overlay**: Smooth entrance and exit animations
- **Auto-Hide**: Overlay automatically hides after 3 seconds of inactivity
- **Haptic Feedback**: Brief vibration on volume changes
- **Real-Time Updates**: Volume display updates instantly
- **Visual Feedback**: See percentage and current/max volume levels

### 🔧 Native Integration
- **Direct System Control**: Uses native Android `AudioManager` API
- **Cross-App**: Works on any screen in any installed app
- **Platform Optimized**: Native Kotlin module for best performance
- **Permission Handling**: Graceful permission requests and fallbacks

### ⚙️ Customization
- **Toggle Feature**: Enable/disable from app settings
- **Customizable Colors**: Easy theming support
- **Adjustable Sensitivity**: Configure swipe detection thresholds
- **Auto-Hide Duration**: Customize timeout period

## 📱 Requirements

### System Requirements
- **Android**: API 21 (Android 5.0) or higher
- **Device Memory**: 100MB+ free space
- **Hardware**: Any Android device or emulator

### Development Requirements
- Node.js 18+
- npm or yarn
- Android Studio with SDK
- Java Development Kit (JDK) 11+

## 🚀 Quick Start

### 1. Installation
```bash
# Install dependencies
npm install
```

### 2. Run
```bash
# Start on Android
npm run android

# Or use development server
npm start
# Then press 'a' in terminal
```

### 3. Use
1. Launch the app and enable "Volume Slider"
2. Swipe from the left edge of any screen
3. Adjust volume using the slider or buttons
4. Overlay auto-hides after 3 seconds

## 📁 Project Structure

```
volume--slider/
│
├── app/                              # React Native application
│   ├── _layout.tsx                  # Root provider setup
│   ├── index.tsx                    # Home screen with controls
│   ├── components/
│   │   ├── EdgeSwipeDetector.tsx   # Gesture detection
│   │   └── VolumeSliderOverlay.tsx # Animated overlay UI
│   ├── context/
│   │   └── VolumeContext.tsx       # Volume state & logic
│   └── lib/
│       └── volumeSliderModule.ts   # Native bridge
│
├── android/                          # Native Android code
│   └── app/src/main/
│       ├── AndroidManifest.xml     # Permissions & config
│       └── java/com/volumeslider/
│           ├── VolumeSliderModule.kt      # Volume control logic
│           ├── VolumeSliderPackage.kt     # Native package
│           └── MainApplication.kt         # App initialization
│
├── package.json                      # Dependencies
├── app.json                         # Expo configuration
├── tsconfig.json                    # TypeScript config
│
└── docs/
    ├── QUICK_START.md               # 5-minute setup guide
    ├── IMPLEMENTATION_GUIDE.md      # Architecture & features
    └── NATIVE_MODULE_SETUP.md       # Native build instructions
```

## 🛠️ Architecture

### Component Hierarchy
```
RootLayout (providers)
├── GestureHandlerRootView
├── VolumeProvider (state)
│   └── EdgeSwipeDetector (gesture)
│       ├── Stack Navigation
│       └── VolumeSliderOverlay (UI)
```

### Data Flow
```
User Swipe → EdgeSwipeDetector → VolumeContext → VolumeSliderOverlay
           → VolumeSliderModule (Native) → AudioManager → System Volume
```

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [QUICK_START.md](./QUICK_START.md) | Get running in 5 minutes |
| [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) | Architecture & features |
| [NATIVE_MODULE_SETUP.md](./NATIVE_MODULE_SETUP.md) | Build native module |

## 🔑 Key APIs

### VolumeContext (React)
```typescript
const {
  isEnabled,                    // Feature enabled/disabled
  currentVolume,               // Current volume level
  maxVolume,                   // Maximum volume
  isOverlayVisible,            // Overlay visibility
  handleVolumeUp(),            // Increase volume
  handleVolumeDown(),          // Decrease volume
  handleSetVolume(level),      // Set specific level
  refreshVolumeInfo()          // Get current volume info
} = useVolume();
```

### Native Module (Kotlin)
```kotlin
volumeUp()              // Increase media volume
volumeDown()            // Decrease media volume
setVolume(level)        // Set to specific level
getCurrentVolume()      // Get current level
getMaxVolume()          // Get maximum level
showVibration()         // Trigger haptic feedback
```

## 🎨 Customization

### Change Overlay Colors
Edit [app/components/VolumeSliderOverlay.tsx](app/components/VolumeSliderOverlay.tsx):
```typescript
<VolumeSliderOverlay
  sliderColor="#FF6B6B"                    // Red slider
  backgroundColor="rgba(0, 0, 0, 0.9)"    // Darker background
  hideTimeout={5000}                       // 5 second timeout
/>
```

### Adjust Swipe Sensitivity
Edit [app/components/EdgeSwipeDetector.tsx](app/components/EdgeSwipeDetector.tsx):
```typescript
const edgeAreaWidth = (screenWidth * 10) / 100;  // 10% edge
const swipeThreshold = 100;                      // 100px movement
```

## 🧪 Development

### Debug Mode
Press Ctrl+M (emulator) or shake device to access menu:
- Remote debugging
- Hot reload
- Performance monitor

### View Logs
```bash
adb logcat | grep VolumeSliderModule
```

## ⚠️ Troubleshooting

### Swipe Not Detected
- Ensure swiping from left 5% of screen
- Verify "Enable Volume Slider" is ON
- Check `EdgeSwipeDetector` wraps your app

### Native Module Not Found
```bash
npm run reset-project
npm run android
```

### No Vibration
- Enable vibration in device settings
- Check VIBRATE permission is granted

See [NATIVE_MODULE_SETUP.md](./NATIVE_MODULE_SETUP.md) for more help.

## 📱 Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| Android | ✅ Full | API 21-34 |
| iOS | ❌ Not Implemented | Needs native iOS module |
| Web | ❌ Not Supported | No audio control |

## 🔐 Permissions

Required permissions (in `AndroidManifest.xml`):
```xml
<uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
<uses-permission android:name="android.permission.VIBRATE" />
```

## 🚀 Build & Deploy

### Development Build
```bash
npm run android
```

### Production APK
```bash
npm run android -- --build=production
```

See [NATIVE_MODULE_SETUP.md](./NATIVE_MODULE_SETUP.md) for Google Play deployment.

## 💡 Use Cases

- **Broken Buttons**: Control volume when hardware fails
- **Gaming**: Quick access without exiting game
- **Accessibility**: Alternative volume method
- **Kids Mode**: Unified interface
- **Emulators**: Consistent volume control

## 📞 Support & Resources

- **Documentation**: [QUICK_START.md](./QUICK_START.md), [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
- **React Native**: https://reactnative.dev
- **Expo**: https://docs.expo.dev
- **Android**: https://developer.android.com

## 🤝 Contributing

Contributions welcome! Fork, create a feature branch, commit, and submit a PR.

## 📄 License

MIT License

---

<div align="center">

**Made with ❤️ for better accessibility**

Star ⭐ if this project helped you!

</div>
