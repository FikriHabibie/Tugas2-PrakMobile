import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function MeetingCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialIcons name="event-note" size={26} color="#2563EB" />

        <Text style={styles.course}>{item.course}</Text>
      </View>

      <Text style={styles.meeting}>
        Pertemuan ke-{item.meeting}
      </Text>

      <Text style={styles.topic}>
        📖 {item.topic}
      </Text>

      <Text style={styles.date}>
        📅 {item.date}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 4,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  course: {
    marginLeft: 10,
    fontWeight: "bold",
    fontSize: 17,
    color: "#1E293B",
  },

  meeting: {
    color: "#2563EB",
    fontWeight: "700",
    marginBottom: 6,
  },

  topic: {
    color: "#475569",
    marginBottom: 5,
  },

  date: {
    color: "#64748B",
  },
});