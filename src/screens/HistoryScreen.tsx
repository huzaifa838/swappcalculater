import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import  {getHistory}  from "../logic/history";

export default function HistoryScreen() {
  const history = getHistory();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>

      <ScrollView style={{ marginTop: 20 }}>
        {history.map((item, index) => (
          <Text key={index} style={styles.item}>
            {item}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#000",
  },
  title: {
    fontSize: 28,
    color: "white",
  },
  item: {
    fontSize: 20,
    color: "#ccc",
    marginBottom: 10,
  },
});
