import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SectionList,
} from "react-native";

import { schedule } from "../data/schedule";
import ScheduleCard from "../components/ScheduleCard";

export default function ScheduleScreen() {
  return (
    <SectionList
      style={styles.container}
      sections={schedule}
      keyExtractor={(item, index) => item.course + index}
      renderItem={({ item }) => (
        <ScheduleCard item={item} />
      )}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionText}>
            {section.title}
          </Text>
        </View>
      )}
      ListHeaderComponent={() => (
        <View style={styles.header}>
          <Text style={styles.title}>📅 Jadwal Kuliah</Text>
          <Text style={styles.subtitle}>
            Jadwal Perkuliahan Berdasarkan Hari
          </Text>
        </View>
      )}
      contentContainerStyle={{ padding: 18 }}
      stickySectionHeadersEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  header: {
    backgroundColor: "#2563EB",
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#DBEAFE",
    marginTop: 5,
  },

  sectionHeader: {
    backgroundColor: "#3B82F6",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 8,
  },

  sectionText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});