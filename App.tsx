import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Registrar from "./components/Registro";
import Buscar from "./components/Buscar";
import ScanbotBarcodeSDK from "react-native-scanbot-barcode-scanner-sdk";

const Tab = createBottomTabNavigator();

const CLAVE_LICENCIA = "eFu0xfk91oKVj841wRpLBrzZR0ixpUULALQvbUPnAsWiTjfuZfFS7LoghKtXuaiSBGaMnsevkrFMkLKn6rqGgjFgRY0pcWunDDWnOLjHjmi0w3PnsFdsllkQdA1zQHeOgIb3yX5Suq6eiv0SbZLztE9QrxdwrLMOSQ79jIDqM2+TemVW/kRVEH0FKYnEkBiekslxAxqE3BBL2Si7gfvooo8MtoDAehMfmLUW5wtzOyJnhwJUgYlcwscZT25yqjzmAu1hQwkwQ3UoUjZvvbSLSSI1KrvOP13THxNJLYuMlOxrK6rhrE8Dn21hqQet4ecMXS90nkK5XFaLZkHqHgH6Rw==U2NhbmJvdFNESwpjb2RpZ29kZWJhcnJhcwoxNzY1NDExMTk5CjgzODg2MDcKMTk=";


export default function App() {

  useEffect(() => {
    const init = async () => {
      try {
        await ScanbotBarcodeSDK.initializeSdk({
          licenseKey: CLAVE_LICENCIA,
          loggingEnabled: true,
        });
        console.log("SDK inicializado ");
      } catch (err) {
        console.warn("Error inicializando SDK:", err);
      }
    };

    init();
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Registrar" component={Registrar} />
        <Tab.Screen name="Buscar" component={Buscar} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
