import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import Header from "../components/Header";
import InfoSheet from "../components/InfoSheet";
import { formatDuration } from "../utils/time";
import { saveSession } from "../storage/dfmStorage";

export default function RecordDFMScreen() {
  const navigation = useNavigation<any>();

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [infoVisible, setInfoVisible] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, []);

  function startTimer() {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    setRunning(true);
  }

  function stopTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }

  function toggleTimer() {
    running ? stopTimer() : startTimer();
  }

  async function handleSave() {
    stopTimer();
    await saveSession({
      id: Date.now().toString(),
      completedAt: new Date().toISOString(),
      durationSeconds: seconds,
    });
    navigation.goBack();
  }

  return (
    <View style={styles.root}>
      <Header
        title="Record DFM"
        showBack
        onBackPress={() => navigation.goBack()}
        rightSlot={
          <Text style={styles.infoIcon} onPress={() => setInfoVisible(true)}>
            ⓘ
          </Text>
        }
      />

      <View style={styles.content}>
        {/* Instruction bubble */}
        <View style={styles.bubbleWrapper}>
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>
              Stop recording after{"\n"}10 kicks
            </Text>
          </View>
          <View style={styles.bubbleTail} />
        </View>

        {/* TIMER GLOW — LOCALIZED */}
        <View style={styles.timerGlowOuter}>
          <View style={styles.timerGlowMid}>
            <View style={styles.timerCapsule}>
              <Text style={styles.timerText}>
                {formatDuration(seconds)}
              </Text>
            </View>
          </View>
        </View>

        {/* Play / Stop */}
        <TouchableOpacity
          style={styles.control}
          onPress={toggleTimer}
          activeOpacity={0.85}
        >
          <Text style={styles.controlIcon}>
            {running ? "■" : "▶"}
          </Text>
        </TouchableOpacity>

        {/* Save */}
        <TouchableOpacity
          style={styles.save}
          onPress={handleSave}
          activeOpacity={0.9}
        >
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>

        {/* Help text */}
        <Text style={styles.help}>
          What if I am not getting{"\n"}enough kicks?
        </Text>
      </View>

      <InfoSheet
        visible={infoVisible}
        onClose={() => setInfoVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  /* ROOT */
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  infoIcon: {
    fontSize: 16,
  },

  content: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: 12,
  },

  /* SPEECH BUBBLE */
  bubbleWrapper: {
    alignItems: "center",
    marginTop: 24,
  },

  bubble: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },

  bubbleText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 18,
  },

  bubbleTail: {
    width: 14,
    height: 14,
    backgroundColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
    marginTop: -6,
  },

  /* TIMER — CORRECT GLOW */
  timerGlowOuter: {
    marginTop: 36,
    padding: 10,
    borderRadius: 999,
    backgroundColor: "rgba(253, 236, 239, 0.6)", // soft pink
  },

  timerGlowMid: {
    padding: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.6)",
  },

  timerCapsule: {
    width: 220,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  timerText: {
    fontSize: 32,
    fontWeight: "600",
    color: "#F26A6A",
    letterSpacing: 0.3,
  },

  /* CONTROL BUTTON */
  control: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    marginBottom: 24,
  },

  controlIcon: {
    fontSize: 22,
    color: "#000000",
  },

  /* SAVE BUTTON */
  save: {
    width: "100%",
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
  },

  saveText: {
    fontSize: 14,
    fontWeight: "500",
  },

  /* HELP */
  help: {
    fontSize: 13,
    textAlign: "center",
    textDecorationLine: "underline",
    color: "#333333",
  },
});
