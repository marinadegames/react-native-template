import { useHaptics } from "@/lib/haptics/HapticsContext";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const BAR = "#100E18DE";
const BAR_LINE = "#2a2636";
const TITLE = "#c8bdd4";
const ICON = "#9d8eb5";
const ICON_MUTED = "#6c6578";
const BTN_FILL = "rgba(200, 189, 212, 0.1)";
const BTN_FILL_PRESSED = "rgba(200, 189, 212, 0.16)";

type GameTopBarProps = {
  style?: ViewStyle;
  onPressSettings?: () => void;
};

export function GameTopBar({ style, onPressSettings }: GameTopBarProps) {
  const { play } = useHaptics();
  const insets = useSafeAreaInsets();
  const [soundOn, setSoundOn] = useState(true);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.shell,
        {
          paddingTop: Math.max(insets.top, 8) + 6,
          paddingHorizontal: 16,
        },
        style,
      ]}
    >
      <View pointerEvents="auto" style={styles.card}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={soundOn ? "Mute" : "Unmute"}
            onPress={() => {
              play("selection");
              setSoundOn((v) => !v);
            }}
            style={({ pressed }) => [
              styles.iconBtn,
              pressed && styles.iconBtnPressed,
            ]}
          >
            <Ionicons
              name={soundOn ? "volume-high" : "volume-mute"}
              size={20}
              color={soundOn ? ICON : ICON_MUTED}
            />
          </Pressable>

          <Text style={styles.title} numberOfLines={1}>
            DIGIT3ZE
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Settings"
            onPress={() => {
              play("selection");
              onPressSettings?.();
            }}
            style={({ pressed }) => [
              styles.iconBtn,
              pressed && styles.iconBtnPressed,
            ]}
          >
            <Ionicons name="settings-outline" size={20} color={ICON} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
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
    justifyContent: "space-between",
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
  title: {
    flex: 1,
    marginHorizontal: 12,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 2.5,
    color: TITLE,
    textTransform: "uppercase",
  },
});
