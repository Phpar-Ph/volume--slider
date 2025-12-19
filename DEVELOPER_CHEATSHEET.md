# 🎚️ Volume Slider - Developer Cheat Sheet

Quick reference for common tasks and commands.

## 🚀 Setup & Run

```bash
# First time setup
npm install

# Development
npm start              # Start dev server
npm run android        # Build and run on Android
npm run ios           # Build for iOS

# Production
npm run reset-project  # Clean slate
npm run lint          # Check code quality
```

## 📁 Important Files

### Core Components

```
app/_layout.tsx              # Root layout (edit for providers)
app/index.tsx               # Home screen (edit for UI)
app/components/EdgeSwipeDetector.tsx    # Swipe detection (edit sensitivity)
app/components/VolumeSliderOverlay.tsx  # Slider UI (edit styling)
```

### State Management

```
app/context/VolumeContext.tsx  # Volume state (edit for new methods)
app/lib/volumeSliderModule.ts  # Native bridge (edit for new native calls)
```

### Native Code

```
android/.../VolumeSliderModule.kt       # Native logic
android/.../VolumeSliderPackage.kt      # Native registration
android/.../MainApplication.kt          # App initialization
android/.../AndroidManifest.xml         # Permissions
```

## 🎨 Quick Customizations

### Change Slider Color

In `app/components/VolumeSliderOverlay.tsx`:

```typescript
<VolumeSliderOverlay sliderColor="#YOUR_COLOR" />
```

### Change Background

In `app/components/VolumeSliderOverlay.tsx`:

```typescript
<VolumeSliderOverlay backgroundColor="rgba(0,0,0,0.8)" />
```

### Adjust Swipe Threshold

In `app/components/EdgeSwipeDetector.tsx`:

```typescript
const swipeThreshold = 50; // pixels
const edgeAreaWidth = (screenWidth * 5) / 100; // percentage
```

### Change Auto-Hide Time

In `app/components/VolumeSliderOverlay.tsx`:

```typescript
<VolumeSliderOverlay hideTimeout={3000} /> // milliseconds
```

## 🔧 Common Tasks

### Add a New Volume Method

1. **Add to native module** (`VolumeSliderModule.kt`):

```kotlin
@ReactMethod
fun myNewMethod(promise: Promise) {
    try {
        // Your code here
        promise.resolve(result)
    } catch (e: Exception) {
        promise.reject("ERROR", e.message)
    }
}
```

2. **Export in bridge** (`volumeSliderModule.ts`):

```typescript
export const myNewMethod = (): Promise<any> => {
  return volumeSliderModule.myNewMethod();
};
```

3. **Use in React** (`any component`):

```typescript
import { myNewMethod } from "../lib/volumeSliderModule";
// Call: myNewMethod().then(...).catch(...)
```

### Add a New Setting

1. **Add to context** (`VolumeContext.tsx`):

```typescript
const [mySetting, setMySetting] = useState(false);
```

2. **Add to provider value**:

```typescript
const value = { ..., mySetting, setMySetting };
```

3. **Use in component**:

```typescript
const { mySetting, setMySetting } = useVolume();
```

### Change Overlay Position

In `app/components/VolumeSliderOverlay.tsx`, edit `styles.container`:

```typescript
container: {
    position: 'absolute',
    bottom: 40,      // Change this
    right: 20,       // Or this (try left)
    // ...
}
```

## 🐛 Debugging

### View Logs

```bash
adb logcat              # All logs
adb logcat | grep "VolumeSliderModule"  # Just volume logs
adb logcat | grep "Error"               # Errors only
```

### Test Native Module

```typescript
import { NativeModules } from "react-native";
const { VolumeSliderModule } = NativeModules;

VolumeSliderModule.getCurrentVolume()
  .then((vol) => console.log("Volume:", vol))
  .catch((err) => console.error(err));
```

### Debug Gesture Detection

Add to `EdgeSwipeDetector.tsx`:

```typescript
console.log("Swipe detected!", { startX, startY, deltaX, deltaY });
```

### Check Redux State

```typescript
const { currentVolume, maxVolume, isOverlayVisible } = useVolume();
console.log({ currentVolume, maxVolume, isOverlayVisible });
```

## 📱 Testing Commands

```bash
# Build APK
cd android && ./gradlew assembleDebug && cd ..

# Install on device
adb install android/app/build/outputs/apk/debug/app-debug.apk

# Run on specific device
adb devices                    # List devices
adb -s DEVICE_ID install APK   # Install on specific device

# Start emulator
emulator -avd YOUR_AVD_NAME

# Screen capture
adb shell screencap -p /sdcard/screen.png
adb pull /sdcard/screen.png
```

## 🎯 File Structure Quick Map

```
volume--slider/
├── app/
│   ├── _layout.tsx              ← Root (add providers here)
│   ├── index.tsx                ← Home screen (edit UI here)
│   ├── components/
│   │   ├── EdgeSwipeDetector.tsx ← Swipe detection (edit sensitivity)
│   │   └── VolumeSliderOverlay.tsx ← Slider UI (edit styling)
│   ├── context/
│   │   └── VolumeContext.tsx    ← State management (edit state here)
│   └── lib/
│       └── volumeSliderModule.ts ← Native bridge
├── android/
│   └── app/src/main/
│       ├── AndroidManifest.xml   ← Permissions
│       └── java/com/volumeslider/
│           ├── VolumeSliderModule.kt
│           ├── VolumeSliderPackage.kt
│           └── MainApplication.kt
├── package.json                 ← Dependencies
├── app.json                     ← Expo config
└── tsconfig.json               ← TypeScript config
```

## 🔑 Key APIs

### VolumeContext Hook

```typescript
const {
  isEnabled, // boolean
  currentVolume, // number
  maxVolume, // number
  isOverlayVisible, // boolean
  handleVolumeUp, // () => Promise<void>
  handleVolumeDown, // () => Promise<void>
  handleSetVolume, // (level: number) => Promise<void>
  refreshVolumeInfo, // () => Promise<void>
} = useVolume();
```

### Native Module API

```typescript
volumeUp(); // Promise<number>
volumeDown(); // Promise<number>
setVolume(level); // Promise<number>
getCurrentVolume(); // Promise<number>
getMaxVolume(); // Promise<number>
showVibration(); // Promise<boolean>
```

## 🎨 Color Codes

```
Primary: #007AFF (iOS Blue)
Danger:  #FF3B30 (Red, minus button)
Success: #34A8E0 (Light Blue, plus button)
Dark:    rgba(0, 0, 0, 0.8) (Overlay background)
Light:   #f5f5f5 (Background)
```

## 📝 Component Props

### VolumeSliderOverlay

```typescript
<VolumeSliderOverlay
  sliderColor="#007AFF" // Slider color
  backgroundColor="rgba(0,0,0,0.8)" // Overlay background
  hideTimeout={3000} // Auto-hide delay (ms)
/>
```

### EdgeSwipeDetector

```typescript
<EdgeSwipeDetector
  edgeWidth={5} // Edge width percentage (0-100)
>
  {children}
</EdgeSwipeDetector>
```

## 🧪 Common Issues & Fixes

| Issue             | Fix                                        |
| ----------------- | ------------------------------------------ |
| Module not found  | `npm run reset-project && npm run android` |
| Swipe not working | Check if from left edge (first 5%)         |
| No haptic         | Enable vibration in device settings        |
| Build fails       | `cd android && ./gradlew clean && cd ..`   |
| Stuck on splash   | Restart dev server with `npm start`        |

## 📚 Documentation Files

- **README.md** - Start here
- **QUICK_START.md** - 5-minute setup
- **IMPLEMENTATION_GUIDE.md** - How it works
- **NATIVE_MODULE_SETUP.md** - Native builds
- **ARCHITECTURE_VISUAL.md** - Diagrams
- **CODE_REFERENCE.md** - File reference
- **FINAL_SUMMARY.md** - Project status

## 💡 Pro Tips

1. **Hot Reload**: Save JS file → auto-reload (no rebuild)
2. **Emulator**: Press Ctrl+M to open dev menu
3. **Device**: Shake phone to open dev menu
4. **Debug**: Use `console.log()` for quick debugging
5. **Rebuild**: `npm run android` after native changes
6. **Clean**: `npm run reset-project` when stuck

## 🚀 Performance Tips

- Use `useCallback` for expensive operations
- Avoid re-renders with proper Context usage
- Keep gesture handlers lightweight
- Use Reanimated for animations (not layout shifts)

## 🔐 Security Checklist

- [ ] Permissions declared in AndroidManifest.xml
- [ ] No hardcoded secrets
- [ ] Error messages don't leak info
- [ ] Input validation for setVolume()
- [ ] Permissions checked before use

## 📱 Device Testing

```bash
# Connect device
adb devices

# Install app
npm run android

# View logs
adb logcat

# Screenshot
adb shell screencap -p /sdcard/screen.png && adb pull /sdcard/screen.png
```

## 🎯 Submission Checklist

- [ ] All features working
- [ ] All tests passing
- [ ] No console errors
- [ ] Code formatted with ESLint
- [ ] TypeScript strict mode passes
- [ ] Documentation complete
- [ ] Comments added where needed
- [ ] Ready for production

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Status**: Production Ready ✅
