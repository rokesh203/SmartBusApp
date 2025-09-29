import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import { StopsProvider } from "./src/contexts/StopsContext";

export default function App() {
  return (
    <StopsProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </StopsProvider>
  );
}
