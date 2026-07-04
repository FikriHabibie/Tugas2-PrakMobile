import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function CourseCard({ course }) {
  return (
    <View style={[styles.card, { borderLeftColor: course.color }]}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="menu-book" size={28} color="#2563EB" />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{course.name}</Text>

        <Text style={styles.code}>
          {course.code} • {course.sks} SKS
        </Text>

        <Text style={styles.lecturer}>
          👨‍🏫 {course.lecturer}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginVertical: 10,
    borderLeftWidth: 6,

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

  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
  },

  code: {
    marginTop: 6,
    color: "#2563EB",
    fontWeight: "600",
  },

  lecturer: {
    marginTop: 8,
    color: "#64748B",
    fontSize: 14,
  },
});