import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { StopsContext } from "../contexts/StopsContext";

export default function BusInfoScreen({ navigation }) {
  const { setTrip } = useContext(StopsContext);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [currStop, setCurrStop] = useState("");
  const [currTime, setCurrTime] = useState("");
  const [pendingStops, setPendingStops] = useState([]);

  const addStop = () => {
    if (currStop.trim() && currTime.trim()) {
      setPendingStops([...pendingStops, { stop: currStop.trim(), time: currTime.trim(), departed: false }]);
      setCurrStop("");
      setCurrTime("");
    }
  };

  const submitTrip = () => {
    setTrip({
      from: from.trim(),
      to: to.trim(),
      stops: pendingStops,
    });
    // Optionally navigate immediately
    navigation.navigate("BusUpdateScreen");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.heading}>Set Up Your Bus Route</Text>
      <View style={styles.inputBox}>
        <Text style={styles.inputLabel}>From</Text>
        <TextInput
          style={styles.textField}
          placeholder="Enter starting point"
          value={from}
          onChangeText={setFrom}
        />
      </View>
      <View style={styles.inputBox}>
        <Text style={styles.inputLabel}>To</Text>
        <TextInput
          style={styles.textField}
          placeholder="Enter destination"
          value={to}
          onChangeText={setTo}
        />
      </View>

      <Text style={styles.addStopsTitle}>Add In-between Stops</Text>
      <View style={styles.stopsInputRow}>
        <TextInput
          style={[styles.textField, {flex: 2, marginRight: 8}]}
          placeholder="Stop name"
          value={currStop}
          onChangeText={setCurrStop}
        />
        <TextInput
          style={[styles.textField, {flex: 1}]}
          placeholder="Time (e.g., 08:00 AM)"
          value={currTime}
          onChangeText={setCurrTime}
        />
        <TouchableOpacity style={styles.addStopBtn} onPress={addStop}>
          <Text style={styles.addStopBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stopsList}>
        {pendingStops.map((item, idx) => (
          <View key={idx} style={styles.stopItem}>
            <Text style={styles.stopName}>{item.stop}</Text>
            <Text style={styles.stopTime}>{item.time}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={submitTrip}>
        <Text style={styles.submitBtnText}>Submit Route</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f8fd", padding: 22 },
  heading: { fontSize: 22, fontWeight: "700", color: "#2a60c9", marginBottom: 18, alignSelf: "center" },
  inputBox: { marginBottom: 18 },
  inputLabel: { fontWeight: "600", fontSize: 16, marginBottom: 6, color: "#225" },
  textField: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#c3dafe",
    paddingHorizontal: 15,
    fontSize: 16,
    height: 46,
    color: "#222"
  },
  addStopsTitle: { fontSize: 17, fontWeight: "700", color: "#444", marginBottom: 10 },
  stopsInputRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  addStopBtn: {
    width: 39, height: 39, borderRadius: 20, marginLeft: 12,
    backgroundColor: "#3a86ff", justifyContent: "center", alignItems: "center"
  },
  addStopBtnText: { color: "#fff", fontWeight: "bold", fontSize: 22 },
  stopsList: { marginBottom: 18, backgroundColor: "#fff", borderRadius: 11, padding: 14 },
  stopItem: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  stopName: { fontSize: 16, color: "#1a2a59", fontWeight: "600" },
  stopTime: { color: "#6885b7", fontSize: 14 },
  submitBtn: {
    backgroundColor: "#1876d2", marginTop: 16, borderRadius: 10, alignItems: "center", paddingVertical: 15,
    shadowColor: "#1876d2", shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  submitBtnText: { color: "#fff", fontWeight: "700", fontSize: 18 },
});
