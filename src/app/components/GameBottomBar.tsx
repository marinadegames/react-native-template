import { useHaptics } from "@/lib/haptics/HapticsContext";
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const BAR = "#100E18DE";
const BAR_LINE = "#2a2636";
const ICON = "#9d8eb5";
const BTN_FILL = "rgba(200, 189, 212, 0.1)";
const BTN_FILL_PRESSED = "rgba(200, 189, 212, 0.16)";

type GameBottomBarProps = {
  style?: ViewStyle;
  onPressRestart?: () => void;
};

export function GameBottomBar({ style, onPressRestart }: GameBottomBarProps) {
  const { play } = useHaptics();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.shell,
        {
          paddingBottom: Math.max(insets.bottom, 8) + 6,
          paddingHorizontal: 16,
        },
        style,
      ]}
    >
      <View pointerEvents="auto" style={styles.card}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear playing field"
            onPress={() => {
              play("medium");
              onPressRestart?.();
            }}
            style={({ pressed }) => [
              styles.iconBtn,
              pressed && styles.iconBtnPressed,
            ]}
          >
            <Ionicons name="refresh" size={22} color={ICON} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
  },
  card: {
    backgroundColor: BAR,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: BAR_LINE,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 48,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: BTN_FILL,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnPressed: {
    backgroundColor: BTN_FILL_PRESSED,
  },
});
