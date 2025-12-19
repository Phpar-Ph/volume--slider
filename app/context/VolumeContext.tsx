import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Platform } from "react-native";
import * as VolumeModule from "../lib/volumeSliderModule";

interface VolumeContextType {
  isEnabled: boolean;
  setIsEnabled: (enabled: boolean) => void;
  currentVolume: number;
  setCurrentVolume: (volume: number) => void;
  maxVolume: number;
  setMaxVolume: (max: number) => void;
  isOverlayVisible: boolean;
  setIsOverlayVisible: (visible: boolean) => void;
  handleVolumeUp: () => Promise<void>;
  handleVolumeDown: () => Promise<void>;
  handleSetVolume: (level: number) => Promise<void>;
  refreshVolumeInfo: () => Promise<void>;
}

const VolumeContext = createContext<VolumeContextType | undefined>(undefined);

export const VolumeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [currentVolume, setCurrentVolume] = useState(0);
  const [maxVolume, setMaxVolume] = useState(15);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  // Initialize volume info on mount
  useEffect(() => {
    refreshVolumeInfo();
  }, []);

  const refreshVolumeInfo = useCallback(async () => {
    if (Platform.OS !== "android") return;

    try {
      const [current, max] = await Promise.all([
        VolumeModule.getCurrentVolume(),
        VolumeModule.getMaxVolume(),
      ]);
      setCurrentVolume(current);
      setMaxVolume(max);
    } catch (error) {
      console.error("Error refreshing volume info:", error);
    }
  }, []);

  const handleVolumeUp = useCallback(async () => {
    if (!isEnabled || Platform.OS !== "android") return;

    try {
      const newVolume = await VolumeModule.volumeUp();
      setCurrentVolume(newVolume);
      setIsOverlayVisible(true);
      await VolumeModule.showVibration();
    } catch (error) {
      console.error("Error increasing volume:", error);
    }
  }, [isEnabled]);

  const handleVolumeDown = useCallback(async () => {
    if (!isEnabled || Platform.OS !== "android") return;

    try {
      const newVolume = await VolumeModule.volumeDown();
      setCurrentVolume(newVolume);
      setIsOverlayVisible(true);
      await VolumeModule.showVibration();
    } catch (error) {
      console.error("Error decreasing volume:", error);
    }
  }, [isEnabled]);

  const handleSetVolume = useCallback(
    async (level: number) => {
      if (!isEnabled || Platform.OS !== "android") return;

      try {
        const newVolume = await VolumeModule.setVolume(level);
        setCurrentVolume(newVolume);
        setIsOverlayVisible(true);
        await VolumeModule.showVibration();
      } catch (error) {
        console.error("Error setting volume:", error);
      }
    },
    [isEnabled]
  );

  const value: VolumeContextType = {
    isEnabled,
    setIsEnabled,
    currentVolume,
    setCurrentVolume,
    maxVolume,
    setMaxVolume,
    isOverlayVisible,
    setIsOverlayVisible,
    handleVolumeUp,
    handleVolumeDown,
    handleSetVolume,
    refreshVolumeInfo,
  };

  return (
    <VolumeContext.Provider value={value}>{children}</VolumeContext.Provider>
  );
};

export const useVolume = (): VolumeContextType => {
  const context = useContext(VolumeContext);
  if (!context) {
    throw new Error("useVolume must be used within VolumeProvider");
  }
  return context;
};
