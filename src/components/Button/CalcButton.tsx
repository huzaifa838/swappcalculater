import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  Platform,
} from "react-native";

interface Props {
  label: string;
  color?: string;
  wide?: boolean;
  onPress?: (label: string) => void;
}

function CalcButton({ label, color, wide, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress?.(label)}
      style={({ pressed }) => [
        styles.button,
        wide && styles.wideButton,
        { backgroundColor: color || "#333333" },
        pressed && { opacity: 0.6 }
      ]}
      android_ripple={{ color: "#ffffff20" }}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

export default CalcButton;

const BUTTON_SIZE = 80;

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  wideButton: {
    width: BUTTON_SIZE * 2 + 10,
    alignItems: "flex-start",
    paddingLeft: 28,
  },
  text: {
    fontSize: 32,
    color: "white",
  },
});
