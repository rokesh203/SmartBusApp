import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text } from 'react-native';
import { addBusStops } from '../services/api';

export default function BusUpdateScreen() {
  const [stopName, setStopName] = useState('');
  const [stopTime, setStopTime] = useState('');
  const [stops, setStops] = useState([]);

  const handleAddStop = () => {
    setStops([...stops, { stop: stopName, time: stopTime }]);
    setStopName('');
    setStopTime('');
  };

  const handleSubmit = async () => {
    // Send to backend
    await addBusStops(stops);
    alert('Stops updated!');
  };

  return (
    <View style={{flex:1, padding:10}}>
      <Text>Add/Update Bus Stops</Text>
      <TextInput placeholder="Stop Name" value={stopName} onChangeText={setStopName} />
      <TextInput placeholder="Time (e.g., 08:00 AM)" value={stopTime} onChangeText={setStopTime} />
      <Button title="Add Stop" onPress={handleAddStop} />
      <FlatList data={stops} keyExtractor={(_, i) => i+''} renderItem={({item}) =>
        <View><Text>{item.stop} - {item.time}</Text></View>
      }/>
      <Button title="Submit Stops" onPress={handleSubmit} />
    </View>
  );
}
