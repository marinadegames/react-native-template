import * as Haptics from "expo-haptics";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Platform } from "react-native";

export type HapticKind = "light" | "medium" | "selection" | "success";

type HapticsContextValue = {
  enabled: boolean;
  setEnabled: (v: boolean) => void;
  play: (kind: HapticKind) => void;
};

const HapticsContext = createContext<HapticsContextValue | null>(null);

export function HapticsProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  const play = useCallback(
    (kind: HapticKind) => {
      if (!enabled || Platform.OS === "web") return;
      const run = async () => {
        try {
          if (kind === "light") {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          } else if (kind === "medium") {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          } else if (kind === "selection") {
            await Haptics.selectionAsync();
          } else {
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success,
            );
          }
        } catch {
        }
      };
      void run();
    },
    [enabled],
  );

  const value = useMemo(
    () => ({ enabled, setEnabled, play }),
    [enabled, play],
  );

  return (
    <HapticsContext.Provider value={value}>{children}</HapticsContext.Provider>
  );
}

export function useHaptics() {
  const ctx = useContext(HapticsContext);
  if (!ctx) {
    throw new Error("useHaptics must be used within HapticsProvider");
  }
  return ctx;
}
