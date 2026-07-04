import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";

export default function CoursesScreen() {
  const totalSKS = courses.reduce((sum, item) => sum + item.sks, 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>📚 MyClass Schedule</Text>
        <Text style={styles.subtitle}>Ringkasan Mata Kuliah Semester Ini</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{courses.length}</Text>
          <Text style={styles.summaryText}>Mata Kuliah</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{totalSKS}</Text>
          <Text style={styles.summaryText}>Total SKS</Text>
        </View>
      </View>

      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 18,
  },

  header: {
    backgroundColor: "#2563EB",
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#DBEAFE",
    marginTop: 5,
    fontSize: 15,
  },

  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "white",
    marginHorizontal: 5,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    elevation: 4,
  },

  summaryNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB",
  },

  summaryText: {
    color: "#64748B",
    marginTop: 5,
  },
});