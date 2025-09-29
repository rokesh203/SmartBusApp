import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AuthLoadingScreen from "../screens/AuthLoadingScreen";
import LoginScreen from "../screens/LoginScreen";
import MainTabs from "./MainTabs";
import QRScanScreen from "../screens/QRScanScreen";
import UserBusInfoScreen from "../screens/UserBusInfoScreen";

const Stack = createStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* First check if logged in */}
      <Stack.Screen name="AuthLoading" component={AuthLoadingScreen} />
      {/* If not logged in, go here */}
      <Stack.Screen name="Login" component={LoginScreen} />
      {/* Main app tabs when logged in */}
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="QRScan" component={QRScanScreen} />
      <Stack.Screen name="UserBusInfo" component={UserBusInfoScreen} />
    </Stack.Navigator>
  );
}
