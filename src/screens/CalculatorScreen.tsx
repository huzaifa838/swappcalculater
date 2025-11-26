import React from "react";
import { View, StyleSheet } from "react-native";
import Display from "../components/Display/Display";
import CalcButton from "../components/Button/CalcButton";
import useCalculator from "../hooks/useCalculator";

export default function CalculatorScreen({ navigation }) {
  const { value, press } = useCalculator();

  return (
    <View style={styles.container}>
      
      {/* Display */}
      <Display value={value} />

      {/* History Button */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          marginRight: 20,
        }}
      >
        <CalcButton
          label="H"
          color="#555"
          onPress={() => navigation.navigate("History")}
        />
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        
        <View style={styles.row}>
          <CalcButton label="AC" color="#a5a5a5" onPress={press} />
          <CalcButton label="+/-" color="#a5a5a5" onPress={press} />
          <CalcButton label="%" color="#a5a5a5" onPress={press} />
          <CalcButton label="÷" color="#ff9500" onPress={press} />
        </View>

        <View style={styles.row}>
          <CalcButton label="7" onPress={press} />
          <CalcButton label="8" onPress={press} />
          <CalcButton label="9" onPress={press} />
          <CalcButton label="×" color="#ff9500" onPress={press} />
        </View>

        <View style={styles.row}>
          <CalcButton label="4" onPress={press} />
          <CalcButton label="5" onPress={press} />
          <CalcButton label="6" onPress={press} />
          <CalcButton label="−" color="#ff9500" onPress={press} />
        </View>

        <View style={styles.row}>
          <CalcButton label="1" onPress={press} />
          <CalcButton label="2" onPress={press} />
          <CalcButton label="3" onPress={press} />
          <CalcButton label="+" color="#ff9500" onPress={press} />
        </View>

        <View style={styles.row}>
          <CalcButton label="0" wide onPress={press} />
          <CalcButton label="." onPress={press} />
          <CalcButton label="=" color="#ff9500" onPress={press} />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-end",
  },
  buttonsContainer: {
    padding: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
});
