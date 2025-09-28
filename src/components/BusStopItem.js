import React from 'react';
import { View, Text } from 'react-native';

export default function BusStopItem({ stop, time }) {
  return (
    <View style={{padding:5}}>
      <Text>{stop} - {time}</Text>
    </View>
  );
}
