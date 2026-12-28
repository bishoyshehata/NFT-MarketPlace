import { View, Text, StyleSheet, StatusBar } from "react-native";
import { useFonts } from "expo-font";
import WelcomeScreen from "./screens/welcome_screen";
import HomeScreen from "./screens/home_screen";
import NFTDetailsScreen from "./screens/nft_details_screen";
import { hotUpdater } from "./hotUpdater";
import {
  createStaticNavigation,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
const App = () => {
  const [fontsLoaded] = useFonts({
    "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
    "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
    "Inter-Light": require("./assets/fonts/Inter-Light-BETA.ttf"),
    "Inter-Medium": require("./assets/fonts/Inter-Medium.ttf"),
    "Inter-SemiBold": require("./assets/fonts/Inter-SemiBold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const Stack = createNativeStackNavigator();

  return (
    <>
      <StatusBar barStyle="light-content" animated={true} />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="NFTDetails" component={NFTDetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 24,
    fontFamily: "Inter-Bold",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
  },
});

export default hotUpdater.wrap({
  updateStrategy: "appVersion",
})(App);
