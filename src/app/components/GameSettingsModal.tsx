import { useHaptics } from "@/lib/haptics/HapticsContext";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const BACKDROP = "rgba(4, 3, 12, 0.9)";
const SHEET_BG = "#181522";
const SHEET_LINE = "#2a2636";
const TITLE_C = "#c8bdd4";
const ROW_TEXT = "#e6def0";
const ROW_MUTED = "#6c6578";
const ACCENT = "#9d8eb5";
const SWITCH_TRACK_OFF = "#2d2838";
const SWITCH_TRACK_ON = "#4a3d66";
const SWITCH_THUMB_OFF = "#6b6278";
const SWITCH_THUMB_ON = "#f0e8f7";
const SWITCH_RIM = "rgba(200, 189, 212, 0.22)";

const TRACK_W = 54;
const TRACK_H = 32;
const THUMB = 26;
const PAD = 3;
const THUMB_TRAVEL = TRACK_W - THUMB - PAD * 2;

type GameSettingsModalProps = {
  visible: boolean;
  onClose: () => void;
  style?: ViewStyle;
};

type SettingsToggleProps = {
  value: boolean;
  onValueChange: (v: boolean) => void;
  accessibilityLabel?: string;
};

function SettingsToggle({
  value,
  onValueChange,
  accessibilityLabel,
}: SettingsToggleProps) {
  const t = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    t.value = withTiming(value ? 1 : 0, {
      duration: 85,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, t]);

  const trackAnimated = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      t.value,
      [0, 1],
      [SWITCH_TRACK_OFF, SWITCH_TRACK_ON],
    ),
  }));

  const thumbAnimated = useAnimatedStyle(() => ({
    transform: [{ translateX: t.value * THUMB_TRAVEL }],
    backgroundColor: interpolateColor(
      t.value,
      [0, 1],
      [SWITCH_THUMB_OFF, SWITCH_THUMB_ON],
    ),
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onValueChange(!value)}
      hitSlop={8}
    >
      <Animated.View style={[styles.toggleTrack, trackAnimated]}>
        <Animated.View style={[styles.toggleThumb, thumbAnimated]} />
      </Animated.View>
    </Pressable>
  );
}

const SETTINGS_ROWS = [
  { key: "sound", label: "Sound & music", control: "switch" as const },
  { key: "haptics", label: "Haptics", control: "switch" as const },
  { key: "language", label: "Language", control: "chevron" as const },
  { key: "credits", label: "Credits", control: "switch" as const },
] as const;

export function GameSettingsModal({
  visible,
  onClose,
  style,
}: GameSettingsModalProps) {
  const { enabled: hapticsEnabled, setEnabled: setHapticsEnabled, play } =
    useHaptics();
  const [switches, setSwitches] = useState({
    sound: true,
    credits: false,
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={[styles.root, style]} pointerEvents="box-none">
        <Pressable
          style={styles.backdrop}
          onPress={() => {
            play("light");
            onClose();
          }}
        />
        <View style={styles.sheetWrap} pointerEvents="box-none">
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Text style={styles.title}>Settings</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close settings"
                onPress={() => {
                  play("light");
                  onClose();
                }}
                style={({ pressed }) => [
                  styles.closeBtn,
                  pressed && styles.closeBtnPressed,
                ]}
              >
                <Ionicons name="close" size={22} color={ACCENT} />
              </Pressable>
            </View>
            {SETTINGS_ROWS.map((row) =>
              row.control === "chevron" ? (
                <Pressable
                  key={row.key}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.row,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => play("selection")}
                >
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={ROW_MUTED}
                  />
                </Pressable>
              ) : (
                <View key={row.key} style={styles.row}>
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  <SettingsToggle
                    accessibilityLabel={row.label}
                    value={
                      row.key === "haptics"
                        ? hapticsEnabled
                        : switches[row.key as keyof typeof switches]
                    }
                    onValueChange={(v) => {
                      play("selection");
                      if (row.key === "haptics") {
                        setHapticsEnabled(v);
                      } else {
                        setSwitches((s) => ({
                          ...s,
                          [row.key]: v,
                        }));
                      }
                    }}
                  />
                </View>
              ),
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  toggleTrack: {
    width: TRACK_W,
    height: TRACK_H,
    borderRadius: TRACK_H / 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: SWITCH_RIM,
    overflow: "hidden",
  },
  toggleThumb: {
    position: "absolute",
    left: PAD,
    top: (TRACK_H - THUMB) / 2,
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.14)",
  },
  root: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BACKDROP,
  },
  sheetWrap: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
  },
  sheet: {
    backgroundColor: SHEET_BG,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: SHEET_LINE,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: SHEET_LINE,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: TITLE_C,
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(200, 189, 212, 0.08)",
  },
  closeBtnPressed: {
    backgroundColor: "rgba(200, 189, 212, 0.14)",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    minHeight: 52,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: SHEET_LINE,
  },
  rowPressed: {
    backgroundColor: "rgba(200, 189, 212, 0.06)",
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    color: ROW_TEXT,
    marginRight: 12,
  },
});
