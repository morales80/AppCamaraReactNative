import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity
} from "react-native";

import ScanbotBarcodeSDK from "react-native-scanbot-barcode-scanner-sdk";
import { db } from "../bd/firebaseConfig";
import { ref, get } from "firebase/database";

export default function Buscar({ navigation }) {

  const [modalVisible, setModalVisible] = useState(false);
  const [producto, setProducto] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const escanear = async () => {
    try {
      const result = await ScanbotBarcodeSDK.startBarcodeScanner({
        finderTextHint: "Escanea el código...",
        orientationLockMode: "PORTRAIT"
      });

      if (result?.status === "OK" && result.barcodeItems.length > 0) {
        const code = result.barcodeItems[0].text;

        const productoRef = ref(db, "productos/" + code);
        const snap = await get(productoRef);

        if (snap.exists()) {
          setProducto(snap.val());
          setMensaje("");
        } else {
          setProducto(null);
          setMensaje("El producto no está registrado");
        }

        setModalVisible(true);
      }

    } catch (e) {
      console.log("Error al escanear:", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar producto</Text>

      <Button title="Escanear código" onPress={escanear} />

      <Modal transparent={true} visible={modalVisible} animationType="fade">
        <View style={styles.modalFondo}>
          <View style={styles.modalCaja}>

            {producto ? (
              <>
                <Text style={styles.label}>Producto encontrado:</Text>
                <Text>Nombre: {producto.nombre}</Text>
                <Text>Marca: {producto.marca}</Text>
                <Text>Proveedor: {producto.proveedor}</Text>
                <Text>Precio de venta: ${producto.precioVenta}</Text>
                <Text>Stock: {producto.stock}</Text>

                <TouchableOpacity
                  style={styles.boton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.txtBoton}>Cerrar</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={{ fontSize: 18, marginBottom: 20 }}>{mensaje}</Text>

                <TouchableOpacity
                  style={styles.boton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.txtBoton}>Cerrar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.boton, { backgroundColor: "#007bff" }]}
                  onPress={() => {
                    setModalVisible(false);
                    navigation.navigate("Registrar");
                  }}
                >
                  <Text style={styles.txtBoton}>Registrar producto</Text>
                </TouchableOpacity>
              </>
            )}

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center" },
  titulo: { fontSize:22, marginBottom:20 },
  modalFondo: {
    flex:1,
    backgroundColor:"rgba(0,0,0,0.5)",
    justifyContent:"center",
    alignItems:"center"
  },
  modalCaja: {
    backgroundColor:"#fff",
    width:"80%",
    padding:20,
    borderRadius:10,
    alignItems:"center"
  },
  label: {
    fontWeight:"bold",
    marginBottom:5,
    fontSize:16
  },
  boton: {
    backgroundColor:"black",
    padding:10,
    borderRadius:5,
    marginTop:15,
    width:"80%",
    alignItems:"center"
  },
  txtBoton: {
    color:"white",
    fontSize:16
  }
});
