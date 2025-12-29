import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function InfoSheet({ visible, onClose }: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      {/* Dim background */}
      <View style={styles.overlay}>
        {/* Card */}
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.icon}>👣</Text>
              <Text style={styles.title}>
                Steps to count fetal kicks
              </Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
          </View>

          {/* Steps */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.steps}
          >
            <View style={[styles.step, styles.alt]}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>1.</Text>{" "}
                Choose a time when you are least distracted
                or when you typically feel the fetus move.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>2.</Text>{" "}
                Get comfortable. Lie on your left side or sit
                with your feet propped up.
              </Text>
            </View>

            <View style={[styles.step, styles.alt]}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>3.</Text>{" "}
                Place your hands on your belly.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>4.</Text>{" "}
                Start a timer or watch the clock.
              </Text>
            </View>

            <View style={[styles.step, styles.alt]}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>5.</Text>{" "}
                Count each kick. Keep counting until you get
                to 10 kicks / flutters / swishes / rolls.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepText}>
                <Text style={styles.bold}>6.</Text>{" "}
                Once you reach 10 kicks, jot down how many
                minutes it took.
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    width: width * 0.88,          // ⬅️ critical
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 40,               // ⬅️ slightly lower than center
  },

  header: {
    backgroundColor: "#f6f6f6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopLeftRadius: 20,      // ⬅️ rounded only at top
    borderTopRightRadius: 20,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  icon: {
    fontSize: 16,
    color: "#7C3AED",
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
  },

  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,              // ⬅️ border, not fill
    borderColor: "#d1d1d1",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    fontSize: 16,
    color: "#444",
    marginTop: -1,
  },

  steps: {
    paddingVertical: 8,
  },

  step: {
    marginHorizontal: 12,
    marginVertical: 6,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 12,            // ⬅️ rounded rows
    backgroundColor: "#fff",
  },

  alt: {
    backgroundColor: "#f3f3f3",
  },

  stepText: {
    fontSize: 13,
    lineHeight: 18,
    color: "#111",
  },

  bold: {
    fontWeight: "600",
  },
});
