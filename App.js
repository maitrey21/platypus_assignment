import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/context/AuthContext";
import { EventProvider } from "./src/context/EventContext";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </EventProvider>
    </AuthProvider>
  );
}
