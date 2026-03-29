import { GameBottomBar } from "@/app/components/GameBottomBar";
import { GameSettingsModal } from "@/app/components/GameSettingsModal";
import { GameTopBar } from "@/app/components/GameTopBar";
import { HapticsProvider } from "@/lib/haptics/HapticsContext";
import {
  PhaserBackground,
  type PhaserBackgroundHandle,
} from "@/lib/phaser/PhaserBackground";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <HapticsProvider>
      <HomeScreenInner />
    </HapticsProvider>
  );
}

function HomeScreenInner() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const phaserRef = useRef<PhaserBackgroundHandle>(null);

  return (
    <View style={styles.screen} id="game-container">
      <PhaserBackground ref={phaserRef} />
      <View style={styles.content} pointerEvents="box-none">
        <GameTopBar onPressSettings={() => setSettingsOpen(true)} />
        <GameBottomBar onPressRestart={() => phaserRef.current?.clearField()} />
      </View>
      <GameSettingsModal
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#070718",
  },
  content: {
    flex: 1,
    borderWidth: 2,
    width: "100%",
    height: "100%",
  },
});
