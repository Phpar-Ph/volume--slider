import React from "react";
import { Dimensions, GestureResponderEvent, View } from "react-native";
import { useVolume } from "../context/VolumeContext";

interface EdgeSwipeDetectorProps {
  children: React.ReactNode;
  edgeWidth?: number; // Percentage of screen width (0-100)
}

const EdgeSwipeDetector: React.FC<EdgeSwipeDetectorProps> = ({
  children,
  edgeWidth = 5,
}) => {
  const { setIsOverlayVisible } = useVolume();
  const screenWidth = Dimensions.get("window").width;
  const edgeAreaWidth = (screenWidth * edgeWidth) / 100;
  const swipeThreshold = 50; // Minimum horizontal distance to trigger

  let startX = 0;
  let startY = 0;
  let isFromEdge = false;

  const handlePanStart = (event: GestureResponderEvent) => {
    const { pageX, pageY } = event.nativeEvent;
    startX = pageX;
    startY = pageY;
    // Check if swipe started from left edge
    isFromEdge = pageX < edgeAreaWidth;
  };

  const handlePanMove = (event: GestureResponderEvent) => {
    if (!isFromEdge) return;

    const { pageX, pageY } = event.nativeEvent;
    const deltaX = pageX - startX;
    const deltaY = pageY - startY;

    // Check if movement is more horizontal than vertical
    if (
      Math.abs(deltaX) > Math.abs(deltaY) &&
      Math.abs(deltaX) > swipeThreshold
    ) {
      // Swipe from left edge detected
      setIsOverlayVisible(true);
      isFromEdge = false; // Prevent multiple triggers
    }
  };

  return (
    <View
      style={{ flex: 1 }}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handlePanStart}
      onResponderMove={handlePanMove}
    >
      {children}
    </View>
  );
};

export default EdgeSwipeDetector;
