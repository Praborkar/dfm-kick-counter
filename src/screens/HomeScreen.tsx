import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";

import Header from "../components/Header";
import ArticleCard from "../components/ArticleCard";
import PrimaryButton from "../components/PrimaryButton";
import RecordsCard from "../components/RecordCard";

import { getSessions } from "../storage/dfmStorage";
import { formatDate } from "../utils/date";
import { formatDuration } from "../utils/time";

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [sessions, setSessions] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getSessions();
    setSessions(data);
  }

  const records = sessions.map((s) => ({
    date: formatDate(s.completedAt),
    duration: formatDuration(s.durationSeconds),
  }));

  return (
    <View style={styles.container}>
      <Header
        title="DFM (Kick counter)"
        rightSlot={
          <View style={styles.baby}>
            <Text style={styles.babyIcon}>👶</Text>
            <Text style={styles.babyCount}>0</Text>
          </View>
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        <ArticleCard />

        <PrimaryButton
          label="Record fetal movement"
          onPress={() => navigation.navigate("RecordDFM")}
        />

        <Text style={styles.section}>Past records</Text>

        {records.length > 0 && <RecordsCard items={records} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff", // ✅ FIX
  },
  content: {
    padding: 16,
  },
  section: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 12,
  },
  baby: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  babyIcon: {
    fontSize: 14,
  },
  babyCount: {
    fontSize: 14,
    fontWeight: "500",
  },
});
