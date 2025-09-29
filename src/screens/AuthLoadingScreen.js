import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

export default function AuthLoadingScreen({ navigation }) {
  useEffect(() => {
    // Example check, replace with real auth check like AsyncStorage token
    const checkIfLoggedIn = async () => {
      // Simulate auth check delay
      setTimeout(() => {
        const loggedIn = false; // replace with real check, e.g. await AsyncStorage.getItem('token') !== null
        if (loggedIn) {
          navigation.replace("MainTabs");
        } else {
          navigation.replace("Login");
        }
      }, 1000);
    };

    checkIfLoggedIn();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#249e57" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
