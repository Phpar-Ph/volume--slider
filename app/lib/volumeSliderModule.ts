import { NativeModules, Platform } from "react-native";

const VolumeSliderModule = NativeModules.VolumeSliderModule;

if (!VolumeSliderModule && Platform.OS === "android") {
  console.warn(
    "VolumeSliderModule is not available. " +
      "Make sure you have built the native module correctly."
  );
}

export interface VolumeModuleInterface {
  volumeUp(): Promise<number>;
  volumeDown(): Promise<number>;
  setVolume(level: number): Promise<number>;
  getCurrentVolume(): Promise<number>;
  getMaxVolume(): Promise<number>;
  showVibration(): Promise<boolean>;
}

// If the native module isn't available (common when running in Expo Go),
// provide a lightweight JS fallback so UI and interactions remain testable.
let fallbackCurrent = 5;
let fallbackMax = 15;

const jsFallback: VolumeModuleInterface = {
  volumeUp: async () => {
    fallbackCurrent = Math.min(fallbackCurrent + 1, fallbackMax);
    return Promise.resolve(fallbackCurrent);
  },
  volumeDown: async () => {
    fallbackCurrent = Math.max(fallbackCurrent - 1, 0);
    return Promise.resolve(fallbackCurrent);
  },
  setVolume: async (level: number) => {
    const v = Math.round(level);
    fallbackCurrent = Math.max(0, Math.min(v, fallbackMax));
    return Promise.resolve(fallbackCurrent);
  },
  getCurrentVolume: async () => Promise.resolve(fallbackCurrent),
  getMaxVolume: async () => Promise.resolve(fallbackMax),
  showVibration: async () => Promise.resolve(true),
};

const volumeSliderModule: VolumeModuleInterface =
  VolumeSliderModule || jsFallback;

/**
 * Increase the system media volume
 */
export const volumeUp = (): Promise<number> => {
  return volumeSliderModule.volumeUp();
};

/**
 * Decrease the system media volume
 */
export const volumeDown = (): Promise<number> => {
  return volumeSliderModule.volumeDown();
};

/**
 * Set the system media volume to a specific level
 * @param level - The volume level (0 to max volume)
 */
export const setVolume = (level: number): Promise<number> => {
  return volumeSliderModule.setVolume(Math.round(level));
};

/**
 * Get the current system media volume
 */
export const getCurrentVolume = (): Promise<number> => {
  return volumeSliderModule.getCurrentVolume();
};

/**
 * Get the maximum system media volume
 */
export const getMaxVolume = (): Promise<number> => {
  return volumeSliderModule.getMaxVolume();
};

/**
 * Trigger haptic feedback
 */
export const showVibration = (): Promise<boolean> => {
  return volumeSliderModule.showVibration();
};

export default volumeSliderModule;
