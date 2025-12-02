import React, { useState } from "react";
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

export default function Registrar() {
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
      setError("Faltan campos por llenar o hay espacios vacíos");
      setModalVisible(true);
      return;
    }

    if (isNaN(precioCompra) || isNaN(precioVenta)) {
      setError("Los precios deben ser números");
      setModalVisible(true);
      return;
    }

    if (isNaN(stock) || parseInt(stock) < 0) {
      setError("El stock debe ser un número válido");
      setModalVisible(true);
      return;
    }

    if (codigoBarras.length < 5) {
      setError("El código de barras es muy corto");
      setModalVisible(true);
      return;
    }

    if (fechaCaducidad <= fechaCompra) {
      setError("La fecha de caducidad debe ser después de la fecha de compra");
      setModalVisible(true);
      return;
    }

    setError("");
    setModalVisible(true);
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

      <Button title="Escanear Codigo de Barras" onPress={() => {}} />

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
