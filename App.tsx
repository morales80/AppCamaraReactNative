import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Registrar from "./components/Registro";
import Buscar from "./components/Buscar";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Registrar" component={Registrar} />
        <Tab.Screen name="Buscar" component={Buscar} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
