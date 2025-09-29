import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [employeeNo, setEmployeeNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Direct navigation for now (no validation)
    navigation.replace("MainTabs");
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>Triptechies</Text>
        <Text style={styles.heading}>Bus Conductor Login</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Username"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Employee No</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Employee Number"
          value={employeeNo}
          onChangeText={setEmployeeNo}
          keyboardType="number-pad"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Not registered? <Text style={styles.signUpLink}>Create an account</Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f6f6f6",
  },
  brand: {
    fontSize: 30,
    fontWeight: "700",
    color: "#249e57",
    textAlign: "center",
    marginBottom: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
    color: "#222",
    marginBottom: 24,
    textAlign: "center",
  },
  label: {
    fontWeight: "600",
    fontSize: 16,
    marginTop: 10,
    marginBottom: 6,
    color: "#333",
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: "#cfd8dc",
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 14,
    backgroundColor: "#ffffff",
    fontSize: 16,
    color: "#333",
  },
  button: {
    height: 48,
    backgroundColor: "#249e57",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
    shadowColor: "#249e57",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: 18,
    color: "#fff",
  },
  footer: {
    textAlign: "center",
    color: "#666",
    fontSize: 14,
    marginTop: 16,
  },
  signUpLink: {
    color: "#249e57",
    fontWeight: "600",
  },
});
