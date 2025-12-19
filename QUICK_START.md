# Quick Start Guide

Get the volume slider app up and running in 5 minutes!

## Installation & Setup

### 1. Prerequisites

- Node.js 18+ and npm
- Android Studio with latest SDK
- Android device or emulator (API 21+)

### 2. Install Dependencies

```bash
npm install
```

### 3. Build for Android

```bash
npm run android
```

This will:

- Install dependencies
- Build the native module
- Compile the React Native app
- Launch on your Android device/emulator

## First Run

When the app launches:

1. **Home Screen**: See the volume slider interface
2. **Settings**: Toggle "Enable Volume Slider" to activate
3. **Try It Out**:
   - Swipe from the left edge of your screen
   - The volume slider overlay appears
   - Adjust the volume using the slider or +/- buttons

## Features to Try

### Gesture Control

- **Swipe from left edge**: Shows the volume slider
- **Tap slider**: Sets volume to that position
- **+/- buttons**: Increment/decrement volume

### Quick Access Buttons

- **25%**: Set volume to 25%
- **50%**: Set volume to 50%
- **75%**: Set volume to 75%
- **100%**: Max volume

### Haptic Feedback

- Brief vibration when volume changes
- Feedback when overlay appears

### Auto-Hide

- Overlay disappears after 3 seconds
- Re-appears with next swipe

## Development

### Run in Development Mode

```bash
npm start
```

Then:

- Press `a` for Android (or choose device from menu)
- Use reload shortcuts:
  - `r` - Reload
  - `j` - Open debugger
  - `m` - Toggle menu

### Make Changes

**For JavaScript/React Changes:**

- Save files and use hot reload (`r`)
- No rebuild needed

**For Native Module Changes:**

- Rebuild: `npm run android`
- Or restart development server

## Troubleshooting

### App Won't Launch

```bash
# Clear cache and rebuild
npm run reset-project
npm run android
```

### Swipe Not Working

- Ensure "Enable Volume Slider" is toggled ON
- Swipe must start from the left edge (first 5% of screen)
- Swipe must be roughly horizontal

### Volume Controls Not Working

- Check device volume settings
- Ensure SYSTEM_ALERT_WINDOW permission is granted
- Try opening app settings: Settings → Apps → Volume Slider → Permissions

### Emulator Issues

- Use Android SDK emulator (not Windows Subsystem for Android)
- Ensure "HAXM" virtualization is enabled in Android Studio

## Project Structure

```
volume--slider/
├── app/                          # React Native app code
│   ├── _layout.tsx              # Root layout
│   ├── index.tsx                # Home screen
│   ├── components/              # UI components
│   │   ├── EdgeSwipeDetector.tsx
│   │   └── VolumeSliderOverlay.tsx
│   ├── context/                 # State management
│   │   └── VolumeContext.tsx
│   └── lib/                     # Native bridge
│       └── volumeSliderModule.ts
├── android/                     # Native Android code
│   └── app/src/main/
│       ├── AndroidManifest.xml
│       └── java/com/volumeslider/
│           ├── VolumeSliderModule.kt
│           ├── VolumeSliderPackage.kt
│           └── MainApplication.kt
├── package.json
├── app.json
├── tsconfig.json
└── IMPLEMENTATION_GUIDE.md       # Detailed documentation
```

## Key Technologies

- **React Native**: Cross-platform mobile framework
- **Expo**: Managed React Native platform
- **React Navigation**: Screen routing
- **React Native Reanimated**: Smooth animations
- **Kotlin**: Native Android code
- **AudioManager**: Android system volume control

## Next Steps

1. **Customize Colors**: Edit `VolumeSliderOverlay.tsx` styles
2. **Adjust Sensitivity**: Modify swipe threshold in `EdgeSwipeDetector.tsx`
3. **Add Features**: Extend `VolumeSliderModule.kt` with more capabilities
4. **Deploy**: Follow `NATIVE_MODULE_SETUP.md` for production build

## Common Issues & Solutions

| Issue                   | Solution                                                 |
| ----------------------- | -------------------------------------------------------- |
| Native module not found | Clean build: `npm run reset-project`                     |
| Swipe not detected      | Check if swiping from left edge                          |
| No vibration            | Verify vibration is enabled on device                    |
| Volume not changing     | Check AudioManager permissions                           |
| App crashes             | Check logcat: `adb logcat \| grep -E "Error\|Exception"` |

## Getting Help

1. **Check logs**: `adb logcat`
2. **Review code**: See [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
3. **Native setup**: See [NATIVE_MODULE_SETUP.md](./NATIVE_MODULE_SETUP.md)
4. **React Native docs**: https://reactnative.dev

## Tips & Tricks

### Enable Debug Menu (Android)

- Shake device or press Ctrl+M in emulator
- Useful for debugging and hot reload

### View System Logs

```bash
adb logcat -s VolumeSliderModule
```

### Test on Different Android Versions

- Use Android Emulator with different API levels
- Test on real devices if possible

### Performance Tips

- Use Android Profiler in Android Studio
- Monitor frame rate with Performance Monitor
- Check memory usage with Memory Profiler

## What's Next?

### Future Enhancements

- [ ] iOS support
- [ ] Multiple edge detection (top, right, bottom)
- [ ] Brightness control overlay
- [ ] Theme customization
- [ ] Sound profile presets

### Contributing

Have an idea? Found a bug? Pull requests welcome!

---

**Happy Volume Sliding! 🎚️**
