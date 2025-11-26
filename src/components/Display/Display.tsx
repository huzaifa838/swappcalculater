import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Display({ value }: { value: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.displayText}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "flex-end"
  },
  displayText: {
    fontSize: 60,
    color: "white"
  }
});
