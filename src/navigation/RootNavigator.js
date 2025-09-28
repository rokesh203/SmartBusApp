import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import MainTabs from './MainTabs';
import QRScanScreen from '../screens/QRScanScreen';
import UserBusInfoScreen from '../screens/UserBusInfoScreen';

const Stack = createStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="QRScan" component={QRScanScreen} />
      <Stack.Screen name="UserBusInfo" component={UserBusInfoScreen} />
    </Stack.Navigator>
  );
}
