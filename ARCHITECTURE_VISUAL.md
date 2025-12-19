# Visual Architecture Guide

## 🎯 How the Volume Slider Works

### User Interaction Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                        USER DEVICE                              │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │                    App Screen                          │   │
│  │                                                        │   │
│  │  ┌─────┐                                              │   │
│  │  │SWIPE│ ← User swipes from left edge (5%)             │   │
│  │  │HERE │                                              │   │
│  │  └─────┘                                              │   │
│  │     ↓                                                  │   │
│  │  ┌──────────────────────────┐                        │   │
│  │  │   Volume Overlay         │  ← Appears with        │   │
│  │  │ ┌──────────────────────┐ │    animation            │   │
│  │  │ │ Volume: 8/15  53%    │ │                        │   │
│  │  │ │ ┌────────────────┐   │ │                        │   │
│  │  │ │ │████████░░░░░░░│   │ │    ← Interactive        │   │
│  │  │ │ └────────────────┘   │ │    slider              │   │
│  │  │ │  [−]        [+]      │ │    Quick buttons       │   │
│  │  │ └──────────────────────┘ │                        │   │
│  │  └──────────────────────────┘                        │   │
│  │     ↓ (after 3 seconds)                              │   │
│  │  [Auto-hide with animation]                          │   │
│  │                                                        │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📱 Component Architecture

```
┌─────────────────────────────────────────────────────┐
│              _layout.tsx (Root)                      │
│  ┌───────────────────────────────────────────────┐  │
│  │    <GestureHandlerRootView>                   │  │
│  │    ┌─────────────────────────────────────┐   │  │
│  │    │    <VolumeProvider>                 │   │  │
│  │    │    ┌───────────────────────────┐   │   │  │
│  │    │    │ <EdgeSwipeDetector>       │   │   │  │
│  │    │    │  ┌─────────────────────┐  │   │   │  │
│  │    │    │  │ <Stack Navigation>  │  │   │   │  │
│  │    │    │  │ └─ index.tsx (Home) │  │   │   │  │
│  │    │    │  └─────────────────────┘  │   │   │  │
│  │    │    └───────────────────────────┘   │   │  │
│  │    │  <VolumeSliderOverlay />           │   │  │
│  │    └─────────────────────────────────────┘   │  │
│  │  (Gesture detection, state management,      │  │
│  │   overlay rendering all in one tree)        │  │
│  └───────────────────────────────────────────────┘  │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

```
┌──────────────────────┐
│   User Swipe Event   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────────────────────────┐
│  EdgeSwipeDetector                       │
│  - Monitors pan gestures                 │
│  - Detects left edge (5%)                │
│  - Checks threshold (50px)               │
└──────────┬───────────────────────────────┘
           │ (swipe detected)
           ↓
┌──────────────────────────────────────────┐
│  VolumeContext.setIsOverlayVisible(true) │
│  - Updates state                         │
│  - Notifies subscribers                  │
└──────────┬───────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────┐
│  VolumeSliderOverlay                     │
│  - Detects visibility change             │
│  - Triggers entrance animation           │
│  - Sets auto-hide timer                  │
└──────────┬───────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────┐
│  User Adjusts Volume (tap/drag/button)   │
└──────────┬───────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────────────────┐
│  VolumeContext.handleVolumeUp/Down/SetVolume()       │
│  - Calls native module                              │
│  - Updates state                                    │
│  - Triggers haptic feedback                         │
└──────────┬───────────────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────────────────┐
│  volumeSliderModule.ts (Bridge)                      │
│  - Wraps native method calls                         │
│  - Returns Promise with result                       │
└──────────┬───────────────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────────────────┐
│  Native Module (Kotlin)                              │
│  - VolumeSliderModule.kt                             │
│  - Accesses AudioManager                            │
│  - Adjusts system volume                             │
└──────────┬───────────────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────┐
│  Android System                          │
│  - AudioManager adjusts volume           │
│  - Vibrator triggers feedback            │
│  - Broadcast to system                   │
└──────────────────────────────────────────┘
```

---

## 🧬 State Management

```
┌─────────────────────────────────────────┐
│         VolumeContext (React)            │
│                                         │
│  State Variables:                       │
│  ├─ isEnabled (boolean)                 │
│  ├─ currentVolume (number)              │
│  ├─ maxVolume (number)                  │
│  └─ isOverlayVisible (boolean)          │
│                                         │
│  Methods:                               │
│  ├─ handleVolumeUp()                    │
│  ├─ handleVolumeDown()                  │
│  ├─ handleSetVolume(level)              │
│  ├─ setIsOverlayVisible(bool)           │
│  └─ refreshVolumeInfo()                 │
│                                         │
│  Providers:                             │
│  ├─ useVolume()                         │
│  └─ useVolume() hook                    │
│                                         │
└─────────────────────────────────────────┘
        ↑
        │ (accessed by)
        │
    ┌───┴────┬────────┐
    │        │        │
┌───┴──┐ ┌──┴───┐ ┌──┴──────┐
│Edge  │ │Volume│ │Overlay  │
│Swipe │ │Slider│ │Animation│
│Det.  │ │      │ │         │
└──────┘ └──────┘ └─────────┘
```

---

## 🏗️ Native Module Architecture

```
┌──────────────────────────────────────┐
│     React Native Bridge               │
│  (volumeSliderModule.ts)              │
│                                      │
│  Export:                             │
│  ├─ volumeUp()                       │
│  ├─ volumeDown()                     │
│  ├─ setVolume(level)                 │
│  ├─ getCurrentVolume()               │
│  ├─ getMaxVolume()                   │
│  └─ showVibration()                  │
└─────────────┬──────────────────────┘
              │ (calls)
              ↓
┌──────────────────────────────────────┐
│   React Native Native Module         │
│   (VolumeSliderModule.kt)             │
│                                      │
│   @ReactMethod:                      │
│   ├─ volumeUp(promise)               │
│   ├─ volumeDown(promise)             │
│   ├─ setVolume(level, promise)       │
│   ├─ getCurrentVolume(promise)       │
│   ├─ getMaxVolume(promise)           │
│   └─ showVibration(promise)          │
│                                      │
│   Dependencies:                      │
│   ├─ AudioManager                    │
│   └─ Vibrator                        │
└─────────────┬──────────────────────┘
              │ (uses)
              ↓
┌──────────────────────────────────────┐
│   Android System APIs                 │
│                                      │
│   ├─ AudioManager.getStreamVolume()   │
│   ├─ AudioManager.setStreamVolume()   │
│   ├─ AudioManager.adjustStreamVolume()│
│   ├─ AudioManager.getStreamMaxVolume()│
│   └─ Vibrator.vibrate()              │
└──────────────────────────────────────┘
```

---

## 🔐 Permission Flow

```
App Launch
    ↓
Check AndroidManifest.xml
    ├─ SYSTEM_ALERT_WINDOW (declared)
    └─ VIBRATE (declared)
    ↓
Runtime Permissions (API 23+)
    ├─ Request if not granted
    ├─ Handle denial gracefully
    └─ Allow access if granted
    ↓
Native Module Access
    ├─ AudioManager available
    └─ Vibrator available
```

---

## 📊 Gesture Detection Flow

```
Pan Touch Event
    ↓
┌─────────────────────────────────┐
│ onResponderGrant (start)        │
│ - Record startX, startY         │
│ - Check if startX < edgeArea    │
│   (left 5% of screen)           │
└─────────────┬───────────────────┘
              │
              ↓
┌─────────────────────────────────┐
│ onResponderMove (move)          │
│ - Calculate deltaX, deltaY      │
│ - Check if |deltaX| > threshold │
│   (50px minimum)                │
│ - Check if horizontal           │
│   (|deltaX| > |deltaY|)         │
└─────────────┬───────────────────┘
              │
         ┌────┴────┐
         │          │
    [Valid]    [Invalid]
     │             │
     ↓             ↓
┌──────────┐   [Ignore]
│Swipe     │
│Detected! │
└──────────┘
```

---

## ⏱️ Timeline: Overlay Auto-Hide

```
User swipes from left edge
    │
    ├─ setIsOverlayVisible(true)
    │
    ├─ Overlay appears (animation: 300ms)
    │
    ├─ Auto-hide timer starts: 3000ms
    │
    ├─ [User inactivity...]
    │
    ├─ Timer expires after 3 seconds
    │
    ├─ setIsOverlayVisible(false)
    │
    ├─ Overlay disappears (animation: 300ms)
    │
    └─ Ready for next swipe
```

**Note**: Timer resets if user interacts (tap slider, press buttons)

---

## 🔄 Animation States

```
                    ┌─────────────────────────┐
                    │  isOverlayVisible:false │
                    │  opacity: 0             │
                    │  translateX: 100        │
                    └────────────┬────────────┘
                                 │
                        [User swipes]
                                 │
                                 ↓
┌──────────────────────────────────────────────────┐
│  isOverlayVisible:true                            │
│  Animation (300ms, Easing.out):                   │
│  ├─ opacity: 0 → 1                               │
│  └─ translateX: 100 → 0 (spring)                 │
└────────────┬─────────────────────────────────────┘
             │
             ├─[Auto-hide timer: 3000ms]
             │
             ↓
┌──────────────────────────────────────────────────┐
│  isOverlayVisible:false                           │
│  Animation (300ms, Easing.in):                    │
│  ├─ opacity: 1 → 0                               │
│  └─ translateX: 0 → 100 (spring)                 │
└────────────┬─────────────────────────────────────┘
             │
             ↓
┌──────────────────────────────────────────────────┐
│  Back to initial state                            │
│  Ready for next interaction                       │
└──────────────────────────────────────────────────┘
```

---

## 🎯 File Dependencies

```
_layout.tsx
  ├─ context/VolumeContext.tsx
  ├─ components/EdgeSwipeDetector.tsx
  │   └─ context/VolumeContext.tsx
  ├─ components/VolumeSliderOverlay.tsx
  │   ├─ context/VolumeContext.tsx
  │   └─ lib/volumeSliderModule.ts (for vibration)
  └─ expo-router

index.tsx
  ├─ context/VolumeContext.tsx
  ├─ lib/volumeSliderModule.ts
  └─ react-native

VolumeContext.tsx
  ├─ lib/volumeSliderModule.ts
  └─ react & react-native

volumeSliderModule.ts
  └─ react-native (NativeModules)

EdgeSwipeDetector.tsx
  ├─ context/VolumeContext.tsx
  ├─ react-native-gesture-handler
  └─ react-native

VolumeSliderOverlay.tsx
  ├─ context/VolumeContext.tsx
  ├─ react-native-reanimated
  ├─ react-native-gesture-handler
  └─ react-native
```

---

## 🧪 Testing Scenarios

```
Scenario 1: Successful Swipe
├─ Swipe from left edge → Overlay appears
├─ Change volume → System volume changes
├─ Wait 3s → Overlay disappears
└─ ✅ Success

Scenario 2: Invalid Swipe
├─ Swipe from center → No overlay
├─ Swipe vertically → No overlay
├─ Short swipe (< 50px) → No overlay
└─ ✅ Success (correctly ignored)

Scenario 3: Slider Interaction
├─ Tap slider → Volume changes
├─ Drag slider → Volume changes smoothly
├─ Press +/- → Volume changes
└─ ✅ Success

Scenario 4: Haptic Feedback
├─ Volume change → Vibration triggered
├─ Haptic enabled → Vibration felt
├─ Haptic disabled → No vibration
└─ ✅ Success

Scenario 5: Feature Toggle
├─ Toggle OFF → Swipe ignored
├─ Toggle ON → Swipe works
├─ Restart app → Setting persists
└─ ✅ Success
```

---

**This visual guide helps understand how all components work together to create the volume slider experience.**
