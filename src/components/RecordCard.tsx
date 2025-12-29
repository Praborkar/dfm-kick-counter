import { View, Text, StyleSheet } from "react-native";

type Item = {
  date: string;
  duration: string;
};

type Props = {
  items: Item[];
};

export default function RecordsCard({ items }: Props) {
  return (
    <View style={styles.card}>
      {items.map((item, index) => (
        <View
          key={index}
          style={[
            styles.row,
            index !== items.length - 1 && styles.divider,
          ]}
        >
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.time}>{item.duration}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  date: {
    fontSize: 13,
    color: "#111827",
  },
  time: {
    fontSize: 13,
    fontWeight: "500",
  },
});
