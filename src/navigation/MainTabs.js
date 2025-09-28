import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BusUpdateScreen from '../screens/BusUpdateScreen';
import BusInfoScreen from '../screens/BusInfoScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Update Stops" component={BusUpdateScreen} />
      <Tab.Screen name="Bus Info & QR" component={BusInfoScreen} />
    </Tab.Navigator>
  );
}
