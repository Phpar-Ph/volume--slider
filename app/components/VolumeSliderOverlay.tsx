import React, { useEffect, useRef } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useVolume } from "../context/VolumeContext";

interface VolumeSliderOverlayProps {
  sliderColor?: string;
  backgroundColor?: string;
  hideTimeout?: number; // milliseconds
}

const VolumeSliderOverlay: React.FC<VolumeSliderOverlayProps> = ({
  sliderColor = "#007AFF",
  backgroundColor = "rgba(0, 0, 0, 0.8)",
  hideTimeout = 3000,
}) => {
  const {
    currentVolume,
    maxVolume,
    isOverlayVisible,
    setIsOverlayVisible,
    handleVolumeUp,
    handleVolumeDown,
    handleSetVolume,
  } = useVolume();

  const opacity = useSharedValue(0);
  const translateX = useSharedValue(100);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const screenWidth = Dimensions.get("window").width;
  const sliderWidth = Math.min(screenWidth - 60, 300);

  const volumePercentage =
    maxVolume > 0 ? (currentVolume / maxVolume) * 100 : 0;

  // Auto-hide overlay after inactivity
  useEffect(() => {
    if (isOverlayVisible) {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current as ReturnType<typeof setTimeout>);
      }
      hideTimeoutRef.current = setTimeout(() => {
        setIsOverlayVisible(false);
      }, hideTimeout);
    }

    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current as ReturnType<typeof setTimeout>);
      }
    };
  }, [isOverlayVisible, hideTimeout, setIsOverlayVisible]);

  // Animate overlay visibility
  useEffect(() => {
    if (isOverlayVisible) {
      opacity.value = withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.cubic),
      });
      translateX.value = withSpring(0, {
        damping: 10,
        mass: 1,
        stiffness: 100,
      });
    } else {
      opacity.value = withTiming(0, {
        duration: 300,
        easing: Easing.in(Easing.cubic),
      });
      translateX.value = withSpring(100, {
        damping: 10,
        mass: 1,
        stiffness: 100,
      });
    }
  }, [isOverlayVisible]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      {
        translateX: interpolate(
          translateX.value,
          [0, 100],
          [0, 100],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  const sliderFillWidth = interpolate(
    volumePercentage,
    [0, 100],
    [0, sliderWidth - 8],
    Extrapolate.CLAMP
  );

  const animatedSliderFillStyle = useAnimatedStyle(() => ({
    width: sliderFillWidth,
  }));

  const handleSliderPress = (event: any) => {
    const { locationX } = event.nativeEvent;
    const percentage = (locationX / (sliderWidth - 8)) * 100;
    const newVolume = Math.round((percentage / 100) * maxVolume);
    handleSetVolume(newVolume);
  };

  if (!isOverlayVisible && opacity.value === 0) {
    return null;
  }

  return (
    <Animated.View
      style={[styles.container, { backgroundColor }, animatedContainerStyle]}
      pointerEvents={isOverlayVisible ? "auto" : "none"}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Volume</Text>

        {/* Volume Slider */}
        <View style={styles.sliderContainer}>
          <Pressable
            onPress={handleSliderPress}
            style={[styles.sliderTrack, { width: sliderWidth }]}
          >
            <Animated.View
              style={[
                styles.sliderFill,
                { backgroundColor: sliderColor },
                animatedSliderFillStyle,
              ]}
            />
          </Pressable>
        </View>

        {/* Volume Level Text */}
        <Text style={styles.volumeText}>
          {currentVolume} / {maxVolume}
        </Text>

        {/* Volume Control Buttons */}
        <View style={styles.buttonContainer}>
          <Pressable
            style={[styles.button, styles.minusButton]}
            onPress={handleVolumeDown}
            android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
          >
            <Text style={styles.buttonText}>−</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.plusButton]}
            onPress={handleVolumeUp}
            android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
          >
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 40,
    right: 20,
    borderRadius: 12,
    padding: 16,
    minWidth: 140,
    zIndex: 9999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 12,
  },
  sliderContainer: {
    marginVertical: 8,
  },
  sliderTrack: {
    height: 6,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 3,
    overflow: "hidden",
  },
  sliderFill: {
    height: "100%",
    borderRadius: 3,
  },
  volumeText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 8,
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 40,
  },
  minusButton: {
    backgroundColor: "rgba(255, 59, 48, 0.8)",
  },
  plusButton: {
    backgroundColor: "rgba(52, 168, 224, 0.8)",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
});

export default VolumeSliderOverlay;
