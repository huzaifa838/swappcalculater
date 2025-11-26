import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CalculatorScreen from "../screens/CalculatorScreen";
import HistoryScreen from "../screens/HistoryScreen";

const Stack = createNativeStackNavigator<any>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Calculator"
        screenOptions={{
          headerStyle: { backgroundColor: "#000" },
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen
          name="Calculator"
          component={CalculatorScreen}
          options={{ title: "Calculator" }}
        />

        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{ title: "History" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
