import React from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { meetings } from "../data/meetings";
import MeetingCard from "../components/MeetingCard";

export default function MeetingsScreen() {
  return (
    <FlatList
      data={meetings}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MeetingCard item={item} />}
      contentContainerStyle={styles.container}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      ListHeaderComponent={() => (
        <View style={styles.header}>
          <Text style={styles.title}>📖 Daftar Pertemuan</Text>
          <Text style={styles.subtitle}>
            Seluruh Jadwal Pertemuan Mata Kuliah
          </Text>
        </View>
      )}
      ListEmptyComponent={() => (
        <Text style={styles.empty}>
          Belum ada data pertemuan.
        </Text>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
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
    fontWeight: "bold",
    fontSize: 25,
  },

  subtitle: {
    color: "#DBEAFE",
    marginTop: 5,
  },

  empty: {
    textAlign: "center",
    marginTop: 100,
    fontSize: 16,
    color: "#64748B",
  },
});