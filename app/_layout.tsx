import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import EdgeSwipeDetector from "./components/EdgeSwipeDetector";
import VolumeSliderOverlay from "./components/VolumeSliderOverlay";
import { VolumeProvider } from "./context/VolumeContext";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <VolumeProvider>
        <EdgeSwipeDetector>
          <Stack />
          <VolumeSliderOverlay />
        </EdgeSwipeDetector>
      </VolumeProvider>
    </GestureHandlerRootView>
  );
}
