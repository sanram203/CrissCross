import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import OTPScreen from "./src/screens/OTPScreen";
import PreferenceScreen from "./src/screens/PreferenceScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import FilterScreen from "./src/screens/FilterScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
