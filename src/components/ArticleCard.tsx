import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
} from "react-native";

export default function ArticleCard() {
  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={require("../../assets/images/dfm-article.png")}
        style={styles.image}
        imageStyle={styles.imageStyle}
      >
        <View style={styles.topRow}>
          <Text style={styles.tag}>Leap Articles</Text>
          <View style={styles.save}>
            <Text style={styles.saveText}>Save</Text>
          </View>
        </View>

        <View style={styles.bottomOverlay}>
          <Text style={styles.title}>
            DFM (fetal movement)
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
    backgroundColor: "#000",
  },
  image: {
    height: 140,
    justifyContent: "space-between",
  },
  imageStyle: {
    borderRadius: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
  },
  tag: {
    fontSize: 12,
    fontWeight: "500",
    color: "#1f2937",
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  save: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  saveText: {
    fontSize: 12,
    fontWeight: "500",
  },
  bottomOverlay: {
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.35)", // ✅ FIX
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff", // ✅ FIX
  },
});
