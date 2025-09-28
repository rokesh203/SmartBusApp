import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { fetchBusDetails } from '../services/api';

export default function UserBusInfoScreen({ route }) {
  const { busId } = route.params;
  const [bus, setBus] = useState(null);

  useEffect(() => {
    // Fetch from backend
    fetchBusDetails(busId).then(setBus);
    // Optionally: use setInterval or websockets for realtime updates
  }, [busId]);

  if (!bus) return <Text>Loading bus details...</Text>;

  return (
    <View style={{flex:1}}>
      <Text>Bus Number: {bus.busNo}</Text>
      <Text>Route: {bus.source} → {bus.destination}</Text>
      <Text>Stops:</Text>
      <FlatList data={bus.stops} keyExtractor={(_, i) => i+''} renderItem={({item}) =>
        <Text>{item.stop} at {item.time}</Text>
      } />
      {/* Optionally: Live bus location and route map */}
      {bus.routeGeo && (
        <MapView style={{flex:1, minHeight:250}}
          initialRegion={{
            latitude: bus.routeGeo[0].lat,
            longitude: bus.routeGeo[0].lng,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}>
          <Polyline coordinates={bus.routeGeo} strokeWidth={4} strokeColor="blue" />
          <Marker coordinate={bus.currentPos} title="Current Bus Location" />
          {bus.stops.map((s,i)=>(
            <Marker key={i} coordinate={{latitude:s.lat,longitude:s.lng}} title={s.stop} />
          ))}
        </MapView>
      )}
    </View>
  );
}
