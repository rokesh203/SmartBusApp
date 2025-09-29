import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { StopsContext } from "../contexts/StopsContext";

export default function BusUpdateScreen() {
  const { trip, setTrip } = useContext(StopsContext);
  const stops = trip.stops;

  const markDeparted = (index) => {
    const updatedStops = stops.map((s, i) =>
      i === index ? { ...s, departed: true } : s
    );
    setTrip({ ...trip, stops: updatedStops });
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.row}>
      <View style={[styles.dot, item.departed && styles.dotActive]} />
      {index !== stops.length - 1 && <View style={styles.line} />}
      <View style={styles.info}>
        <Text style={[styles.stopName, item.departed && styles.departed]}>{item.stop}</Text>
        <Text style={styles.time}>{item.time}</Text>
        {!item.departed ? (
          <TouchableOpacity style={styles.button} onPress={() => markDeparted(index)}>
            <Text style={styles.btnText}>Mark as Departed</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.departedLabel}>Departed</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tripHeader}>
        <Text style={styles.tripRoute}>{trip.from} ➔ {trip.to}</Text>
      </View>
      <FlatList
        data={stops}
        renderItem={renderItem}
        keyExtractor={(_, idx) => idx.toString()}
        contentContainerStyle={{ paddingVertical: 20 }}
      />
    </View>
  );
}

const DOT_SIZE = 16;

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, backgroundColor: "#f8fafd" },
  tripHeader: {
    padding: 17, backgroundColor: "#fff", borderRadius: 10, marginBottom: 12,
    shadowColor: "#bbb", shadowOpacity: 0.1, elevation: 2,
  },
  tripRoute: { fontSize: 20, color: "#2067ca", fontWeight: "bold", letterSpacing: 0.5, alignSelf: "center" },
  row: { flexDirection: "row", marginBottom: 26, alignItems: "flex-start" },
  dot: {
    width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE/2,
    backgroundColor: "#c3dafe", marginBottom: 3, borderWidth: 2, borderColor: "#fff"
  },
  dotActive: { backgroundColor: "#1876d2" },
  line: { width: 3, flex: 1, backgroundColor: "#1876d2", marginLeft: 6, marginRight: 12, minHeight: 44 },
  info: {
    flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: 18,
    elevation: 3, shadowColor: "#1876d2", shadowOpacity: 0.12, shadowRadius: 8,
  },
  stopName: { fontSize: 18, fontWeight: "600", color: "#2a3140" },
  departed: { color: "#1876d2", fontWeight: "bold" },
  time: { marginTop: 8, color: "#606883", fontSize: 15 },
  button: {
    marginTop: 10, backgroundColor: "#e4f0fe", paddingVertical: 7, paddingHorizontal: 12,
    borderRadius: 7, alignSelf: "flex-start",
  },
  btnText: { color: "#1876d2", fontWeight: "bold", fontSize: 14 },
  departedLabel: {
    marginTop: 10, fontSize: 15, color: "#1876d2", fontWeight: "bold"
  },
});
