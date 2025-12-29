import { View, Text, StyleSheet } from "react-native";

type Props = {
  title: string;
  rightSlot?: React.ReactNode;
  showBack?: boolean;
  onBackPress?: () => void;
};

export default function Header({
  title,
  rightSlot,
  showBack = false,
  onBackPress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {showBack ? (
          <Text style={styles.icon} onPress={onBackPress}>
            ←
          </Text>
        ) : null}
      </View>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.side}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  side: {
    width: 40,
    alignItems: "flex-end",
  },
  icon: {
    fontSize: 18,
  },
});
