import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useVolume } from "./context/VolumeContext";

export default function Index() {
  const {
    isEnabled,
    setIsEnabled,
    currentVolume,
    maxVolume,
    handleVolumeUp,
    handleVolumeDown,
    handleSetVolume,
  } = useVolume();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Volume Slider</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Features</Text>
          <Text style={styles.featureText}>
            ✓ Swipe from the left edge of your screen to show the volume slider
          </Text>
          <Text style={styles.featureText}>
            ✓ Adjust system media volume with the slider
          </Text>
          <Text style={styles.featureText}>
            ✓ Use +/- buttons for quick adjustments
          </Text>
          <Text style={styles.featureText}>
            ✓ Haptic feedback on volume changes
          </Text>
          <Text style={styles.featureText}>
            ✓ Auto-hide after 3 seconds of inactivity
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Enable Volume Slider</Text>
            <Switch
              value={isEnabled}
              onValueChange={setIsEnabled}
              disabled={Platform.OS !== "android"}
            />
          </View>
          {Platform.OS !== "android" && (
            <Text style={styles.warningText}>
              ⚠ This feature only works on Android
            </Text>
          )}
        </View>

        {isEnabled && Platform.OS === "android" && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Current Volume</Text>
            <Text style={styles.volumeDisplay}>
              {currentVolume} / {maxVolume}
            </Text>
            <Text style={styles.percentageText}>
              {maxVolume > 0
                ? Math.round((currentVolume / maxVolume) * 100)
                : 0}
              %
            </Text>

            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.button, styles.downButton]}
                onPress={handleVolumeDown}
              >
                <Text style={styles.buttonText}>−</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.upButton]}
                onPress={handleVolumeUp}
              >
                <Text style={styles.buttonText}>+</Text>
              </Pressable>
            </View>

            <View style={styles.sliderControlContainer}>
              <Pressable
                style={styles.sliderButton}
                onPress={() => handleSetVolume(maxVolume / 4)}
              >
                <Text style={styles.sliderButtonText}>25%</Text>
              </Pressable>
              <Pressable
                style={styles.sliderButton}
                onPress={() => handleSetVolume(maxVolume / 2)}
              >
                <Text style={styles.sliderButtonText}>50%</Text>
              </Pressable>
              <Pressable
                style={styles.sliderButton}
                onPress={() => handleSetVolume((maxVolume * 3) / 4)}
              >
                <Text style={styles.sliderButtonText}>75%</Text>
              </Pressable>
              <Pressable
                style={styles.sliderButton}
                onPress={() => handleSetVolume(maxVolume)}
              >
                <Text style={styles.sliderButtonText}>100%</Text>
              </Pressable>
            </View>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How to Use</Text>
          <Text style={styles.instructionText}>
            1. Make sure the feature is enabled above
          </Text>
          <Text style={styles.instructionText}>
            2. Swipe from the left edge of any screen
          </Text>
          <Text style={styles.instructionText}>
            3. The volume slider will appear
          </Text>
          <Text style={styles.instructionText}>
            4. Drag the slider or tap +/- buttons to adjust
          </Text>
          <Text style={styles.instructionText}>
            5. The slider auto-hides after 3 seconds
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 24,
    color: "#000",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#000",
  },
  featureText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    lineHeight: 20,
  },
  instructionText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    lineHeight: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  warningText: {
    fontSize: 12,
    color: "#FF9500",
    marginTop: 8,
    fontStyle: "italic",
  },
  volumeDisplay: {
    fontSize: 40,
    fontWeight: "700",
    color: "#007AFF",
    textAlign: "center",
    marginVertical: 8,
  },
  percentageText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
    marginBottom: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  downButton: {
    backgroundColor: "#FF3B30",
  },
  upButton: {
    backgroundColor: "#34A8E0",
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#fff",
  },
  sliderControlContainer: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "space-between",
  },
  sliderButton: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  sliderButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#007AFF",
  },
});
