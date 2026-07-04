import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>
      <MaterialIcons
        name="schedule"
        size={26}
        color="#2563EB"
      />

      <View style={styles.info}>
        <Text style={styles.course}>
          {item.course}
        </Text>

        <Text style={styles.room}>
          🏫 {item.room}
        </Text>

        <Text style={styles.time}>
          ⏰ {item.time}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginVertical: 8,

    flexDirection: "row",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 5,
  },

  info: {
    marginLeft: 15,
    flex: 1,
  },

  course: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#1E293B",
  },

  room: {
    marginTop: 5,
    color: "#475569",
  },

  time: {
    marginTop: 5,
    color: "#2563EB",
    fontWeight: "700",
  },
});