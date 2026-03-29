import { useHaptics } from "@/lib/haptics/HapticsContext";
import { parseNativeHapticMessage } from "@/lib/haptics/nativeHapticMessage";
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import { Platform, StyleSheet, View, type ViewStyle } from "react-native";
import WebView, { type WebViewMessageEvent } from "react-native-webview";
import { buildPhaserHtml } from "./buildPhaserHtml";
import { PHASER_WEBVIEW_BUNDLE_REVISION } from "./generated/webviewBundle";

export type PhaserBackgroundHandle = {
  clearField: () => void;
};

type PhaserBackgroundProps = {
  style?: ViewStyle;
};

const CLEAR_FIELD_JS = `(()=>{try{window.__PHASER_CLEAR_FIELD__&&window.__PHASER_CLEAR_FIELD__();}catch(e){}})();true;`;

export const PhaserBackground = forwardRef<
  PhaserBackgroundHandle,
  PhaserBackgroundProps
>(function PhaserBackground({ style }, ref) {
  const { play } = useHaptics();
  const webRef = useRef<WebView>(null);
  const source = useMemo(() => {
    return { html: buildPhaserHtml() };
  }, [PHASER_WEBVIEW_BUNDLE_REVISION]);

  const onMessage = useCallback(
    (e: WebViewMessageEvent) => {
      const p = parseNativeHapticMessage(e.nativeEvent.data);
      if (p) play(p.haptic);
    },
    [play],
  );

  useImperativeHandle(ref, () => ({
    clearField: () => {
      webRef.current?.injectJavaScript(CLEAR_FIELD_JS);
    },
  }));

  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFillObject, style]}>
      <WebView
        ref={webRef}
        key={PHASER_WEBVIEW_BUNDLE_REVISION}
        source={source}
        style={styles.webview}
        scrollEnabled={false}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={["*"]}
        mixedContentMode="always"
        allowsFullscreenVideo={false}
        androidLayerType="hardware"
        onMessage={onMessage}
        {...(Platform.OS === "android"
          ? ({ overScrollMode: "never" } as const)
          : {})}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    backgroundColor: "#070718",
  },
});
