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

export default function SignInScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [employeeNo, setEmployeeNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    navigation.replace("MainTabs");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>Triptechies</Text>
        <Text style={styles.heading}>Bus Conductor Sign In</Text>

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
          placeholder="Enter your Employee No"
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

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Not registered? <Text style={styles.link}>Create an account</Text>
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
    letterSpacing: 1,
  },
  heading: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "600",
    color: "#333",
  },
  label: {
    fontWeight: "600",
    fontSize: 15,
    marginTop: 12,
    marginBottom: 2,
    color: "#444",
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#cad6cf",
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 7,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#249e57",
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    color: "#555",
    marginTop: 18,
    fontSize: 14,
    textAlign: "center",
  },
  link: {
    color: "#1CB968",
    fontWeight: "bold",
  },
});
