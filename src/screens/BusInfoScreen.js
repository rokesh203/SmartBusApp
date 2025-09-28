import React, { useState } from 'react';
import { View, TextInput, Button, Text, Image } from 'react-native';
import { createBusWithQR } from '../services/api';

export default function BusInfoScreen() {
  const [busNo, setBusNo] = useState('');
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [qr, setQR] = useState(null);

  const handleSave = async () => {
    const data = await createBusWithQR({ busNo, source, destination });
    setQR(data.qr); // backend returns qr image url or base64
  };

  return (
    <View style={{padding:10}}>
      <Text>Bus Info & QR</Text>
      <TextInput placeholder="Bus Number" value={busNo} onChangeText={setBusNo} />
      <TextInput placeholder="Source" value={source} onChangeText={setSource} />
      <TextInput placeholder="Destination" value={destination} onChangeText={setDestination} />
      <Button title="Save Bus Info & Generate QR" onPress={handleSave} />
      {qr && <Image style={{width:150,height:150}} source={{uri: qr}} />}
    </View>
  );
}
