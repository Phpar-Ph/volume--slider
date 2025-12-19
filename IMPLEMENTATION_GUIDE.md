# Volume Slider React Native App

A React Native app with a floating volume slider that appears when you swipe from the left edge of the screen. Adjust system media volume even if hardware volume buttons are broken.

## Features

- **Edge Swipe Detection**: Swipe from the left edge (~5% of screen width) to trigger the volume slider
- **Floating Overlay**: Semi-transparent overlay appears on top of all apps
- **Auto-Hide**: Overlay automatically hides after 3 seconds of inactivity
- **Native Integration**: Uses native Android `AudioManager` for real system volume control
- **Haptic Feedback**: Brief vibration when overlay shows or volume changes
- **Smooth Animations**: Animated slider that smoothly appears/disappears
- **Volume Control**:
  - Tap the slider to set volume
  - Use +/- buttons for quick adjustments
  - Tap preset buttons for 25%, 50%, 75%, 100%
- **Customizable**: Toggle feature on/off from settings
- **Cross-Device**: Works on any screen in any app

## Requirements

### Android Permissions

The app requires the following permissions (added to `AndroidManifest.xml`):

- `SYSTEM_ALERT_WINDOW` - To display overlay on top of all apps
- `VIBRATE` - For haptic feedback

### Dependencies

- React Native
- Expo
- React Navigation
- react-native-gesture-handler
- react-native-reanimated
- expo-haptics

All dependencies are included in `package.json`.

## Project Structure

```
app/
├── _layout.tsx                 # Root layout with providers
├── index.tsx                   # Main home screen
├── components/
│   ├── EdgeSwipeDetector.tsx  # Detects left edge swipes
│   └── VolumeSliderOverlay.tsx # Animated volume slider overlay
├── context/
│   └── VolumeContext.tsx       # Volume state management
└── lib/
    └── volumeSliderModule.ts   # Bridge to native module

android/
├── app/src/main/
│   ├── AndroidManifest.xml                    # Permissions
│   └── java/com/volumeslider/
│       ├── VolumeSliderModule.kt              # Native module
│       ├── VolumeSliderPackage.kt             # Package registration
│       └── MainApplication.kt                 # App initialization
```

## How It Works

### 1. Edge Swipe Detection

The `EdgeSwipeDetector` component monitors pan gestures across the entire screen:

- Detects if swipe starts in the left 5% of the screen
- Requires horizontal movement > 50px to trigger
- Shows the overlay when conditions are met

### 2. Volume Management

`VolumeContext` manages volume state:

- Tracks current volume and max volume
- Provides methods to adjust volume
- Auto-hides overlay after inactivity

### 3. Native Module Integration

The Kotlin `VolumeSliderModule` provides:

- `volumeUp()` - Increase system media volume
- `volumeDown()` - Decrease system media volume
- `setVolume(level)` - Set specific volume level
- `getCurrentVolume()` - Get current volume
- `getMaxVolume()` - Get maximum volume
- `showVibration()` - Trigger haptic feedback

### 4. Animated Overlay

`VolumeSliderOverlay` provides:

- Smooth animation in/out
- Interactive slider (tap or drag)
- +/- buttons for quick control
- Visual percentage display
- Auto-hide after 3 seconds

## Usage

### Basic Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Build native module for Android
4. Run on Android device: `npm run android`

### From User Perspective

1. **Enable the Feature**: Toggle "Enable Volume Slider" on the home screen
2. **Swipe to Show**: Swipe from the left edge of any screen
3. **Adjust Volume**:
   - Tap anywhere on the slider to set volume
   - Use +/- buttons
   - Use preset buttons (25%, 50%, 75%, 100%)
4. **Auto-Hide**: The overlay disappears after 3 seconds

### Customization

Modify the overlay appearance in [VolumeSliderOverlay.tsx](app/components/VolumeSliderOverlay.tsx):

```typescript
<VolumeSliderOverlay
  sliderColor="#007AFF" // Slider color
  backgroundColor="rgba(0, 0, 0, 0.8)" // Overlay background
  hideTimeout={3000} // Auto-hide delay in ms
/>
```

Modify swipe sensitivity in [EdgeSwipeDetector.tsx](app/components/EdgeSwipeDetector.tsx):

```typescript
const edgeAreaWidth = (screenWidth * edgeWidth) / 100; // Default: 5%
const swipeThreshold = 50; // Minimum horizontal distance
```

## Building

### For Android

```bash
npm run android
```

### For Development

```bash
npm start
# Then press 'a' for Android
```

## Troubleshooting

### Native Module Not Found

- Ensure you have the correct package name in `AndroidManifest.xml`
- Check that `VolumeSliderPackage` is registered in `MainApplication.kt`
- Clean and rebuild: `npm run reset-project && npm run android`

### Swipe Not Detecting

- Ensure `EdgeSwipeDetector` wraps your entire app
- Check that swipe starts in left 5% of screen
- Increase `swipeThreshold` if too sensitive

### Vibration Not Working

- Check `VIBRATE` permission is in `AndroidManifest.xml`
- Ensure device has vibration enabled
- Some emulators may not support vibration

## Platform Support

- **Android**: Full support ✓
- **iOS**: Requires native iOS module (not implemented)
- **Web**: Not supported (overlay feature is Android-specific)

## Future Enhancements

- [ ] iOS native module implementation
- [ ] Swipe from right/top/bottom edges
- [ ] Brightness control overlay
- [ ] Customizable colors and themes
- [ ] Dark mode support
- [ ] Multi-touch support
- [ ] Volume presets (gaming, movie, call modes)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Created for:** Adjusting system volume when hardware buttons are broken or unavailable.
