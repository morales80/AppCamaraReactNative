import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

import { db } from "../bd/firebaseConfig";
import { ref, set } from "firebase/database";

export default function Registrar({ navigation, route }) {
  const [nombre, setNombre] = useState("");
  const [marca, setMarca] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [precioCompra, setPrecioCompra] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");
  const [fechaCompra, setFechaCompra] = useState(new Date());
  const [fechaCaducidad, setFechaCaducidad] = useState(new Date());
  const [codigoBarras, setCodigoBarras] = useState("");
  const [stock, setStock] = useState("");

  const [showFechaCompra, setShowFechaCompra] = useState(false);
  const [showFechaCaducidad, setShowFechaCaducidad] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState("");

  const { codigo } = route?.params || {};

  useEffect(() => {
    if (codigo) {
      setCodigoBarras(codigo);
    }
  }, [codigo]);

  const guardar = () => {
    if (
      nombre.trim() === "" ||
      marca.trim() === "" ||
      proveedor.trim() === "" ||
      precioCompra.trim() === "" ||
      precioVenta.trim() === "" ||
      codigoBarras.trim() === "" ||
      stock.trim() === ""
    ) {
      setError("Faltan campos por llenar");
      setModalVisible(true);
      return;
    }

    const productoRef = ref(db, "productos/" + codigoBarras);

    set(productoRef, {
      nombre,
      marca,
      proveedor,
      precioCompra,
      precioVenta,
      fechaCompra: fechaCompra.toISOString(),
      fechaCaducidad: fechaCaducidad.toISOString(),
      codigoBarras,
      stock,
    })
      .then(() => {
        setError(""); 
        setModalVisible(true);
      })
      .catch(() => {
        setError("Error al guardar");
        setModalVisible(true);
      });
  };

  return (
    <ScrollView style={{ padding: 20 }} contentContainerStyle={{ paddingBottom: 80 }}>

      <Text style={styles.label}>Nombre del producto</Text>
      <TextInput style={styles.input} value={nombre} onChangeText={setNombre} />

      <Text style={styles.label}>Marca</Text>
      <TextInput style={styles.input} value={marca} onChangeText={setMarca} />

      <Text style={styles.label}>Proveedor (nombre)</Text>
      <TextInput style={styles.input} value={proveedor} onChangeText={setProveedor} />

      <Text style={styles.label}>Precio de compra</Text>
      <TextInput
        style={styles.input}
        value={precioCompra}
        onChangeText={setPrecioCompra}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Precio de venta</Text>
      <TextInput
        style={styles.input}
        value={precioVenta}
        onChangeText={setPrecioVenta}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Fecha de compra</Text>
      <TouchableOpacity
        style={styles.fechaBtn}
        onPress={() => setShowFechaCompra(true)}
      >
        <Text>{fechaCompra.toLocaleDateString("es-MX")}</Text>
      </TouchableOpacity>

      {showFechaCompra && (
        <DateTimePicker
          value={fechaCompra}
          mode="date"
          onChange={(e, d) => {
            setShowFechaCompra(false);
            if (d) setFechaCompra(d);
          }}
        />
      )}

      <Text style={styles.label}>Fecha de caducidad</Text>
      <TouchableOpacity
        style={styles.fechaBtn}
        onPress={() => setShowFechaCaducidad(true)}
      >
        <Text>{fechaCaducidad.toLocaleDateString("es-MX")}</Text>
      </TouchableOpacity>

      {showFechaCaducidad && (
        <DateTimePicker
          value={fechaCaducidad}
          mode="date"
          onChange={(e, d) => {
            setShowFechaCaducidad(false);
            if (d) setFechaCaducidad(d);
          }}
        />
      )}

      <Text style={styles.label}>Código de barras</Text>
      <TextInput
        style={styles.input}
        value={codigoBarras}
        onChangeText={setCodigoBarras}
      />

      <Button
        title="Escanear Código de Barras"
        onPress={() => navigation.navigate("Buscar")}
      />

      <Text style={styles.label}>Cantidad en stock</Text>
      <TextInput
        style={styles.input}
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
      />

      <View style={{ marginTop: 20 }}>
        <Button title="Guardar" onPress={guardar} />
      </View>

      <Modal transparent={true} visible={modalVisible} animationType="fade">
        <View style={styles.modalFondo}>
          <View style={styles.modalCaja}>
            {error ? (
              <Text style={{ color: "red", fontSize: 18 }}>{error}</Text>
            ) : (
              <Text style={{ fontSize: 18 }}>Guardado correctamente</Text>
            )}

            <Button title="Cerrar" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 15, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 8,
    borderRadius: 5,
  },
  fechaBtn: {
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
  },
  modalFondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCaja: {
    backgroundColor: "#fff",
    padding: 25,
    width: "80%",
    borderRadius: 10,
    alignItems: "center",
  },
});
