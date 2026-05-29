import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import AdminLoginScreen from "./src/screens/AdminLoginScreen";
import AdminPageScreen from "./src/screens/AdminPageScreen";
import DonationScreen from "./src/screens/DonationScreen";
import HomeScreen from "./src/screens/HomeScreen";
import InfoScreen from "./src/screens/InfoScreen";
import PreviewScreen from "./src/screens/PreviewScreen";
import RecentRecordsScreen from "./src/screens/RecentRecordsScreen";

const Stack = createNativeStackNavigator();

const navTheme = {
  dark: true,
  colors: {
    primary: "#f6c842",
    background: "#000000",
    card: "#000000",
    text: "#ffffff",
    border: "#1a1a1a",
    notification: "#f6c842"
  }
};

const isWeb = Platform.OS === "web";

function Frame({ children }) {
  if (!isWeb) return children;
  return (
    <View style={styles.page}>
      <View style={styles.frame}>{children}</View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Frame>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <Stack.Navigator
            screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#000" } }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Preview" component={PreviewScreen} />
            <Stack.Screen name="RecentRecords" component={RecentRecordsScreen} />
            <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
            <Stack.Screen name="AdminPage" component={AdminPageScreen} />
            <Stack.Screen name="Info" component={InfoScreen} />
            <Stack.Screen name="Donation" component={DonationScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </Frame>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    minHeight: 800,
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 24
  },
  frame: {
    width: 384,
    height: 800,
    overflow: "hidden",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#000"
  }
});
