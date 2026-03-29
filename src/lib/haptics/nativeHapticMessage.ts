import type { HapticKind } from "./HapticsContext";

export type NativeHapticPayload = { haptic: HapticKind };

export function parseNativeHapticMessage(
  raw: string,
): NativeHapticPayload | null {
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== "object") return null;
    const h = (data as { haptic?: unknown }).haptic;
    if (
      h === "light" ||
      h === "medium" ||
      h === "selection" ||
      h === "success"
    ) {
      return { haptic: h };
    }
    return null;
  } catch {
    return null;
  }
}
