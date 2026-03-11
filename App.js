import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, Button, TextInput, FlatList, } from "react-native";
import { ref, push, onValue, remove } from "firebase/database";
import { database } from "./firebaseConfig";

export default function App() {
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState("");
  const [ostoslista, setOstoslista] = useState([]);

  useEffect(() => {
    const itemsRef = ref(database, "shopping");

    onValue(itemsRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const list = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setOstoslista(list);
      } else {
        setOstoslista([]);
      }
    });
  }, []);

  const handleAdd = () => {
    const itemsRef = ref(database, "shopping");

    push(itemsRef, {
      product: product,
      amount: amount,
    });

    setProduct("");
    setAmount("");
  };

  const deleteItem = (id) => {
    const itemRef = ref(database, `shopping/${id}`);

    remove(itemRef);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="product"
        value={product}
        onChangeText={setProduct}
      />

      <TextInput
        style={styles.input}
        placeholder="amount"
        value={amount}
        onChangeText={setAmount}
      />

      <View style={styles.buttonContainer}>
        <Button title="SAVE" onPress={handleAdd} />
      </View>

      <Text style={styles.otsikko}>Ostoslista</Text>

      <FlatList
        data={ostoslista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>
              {item.product} {item.amount}
            </Text>

            <Text style={styles.delete} onPress={() => deleteItem(item.id)}>
              bought
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 180,
    padding: 20,
  },

  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    textAlign: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
  },

  otsikko: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    paddingBottom: 10,
  },

  row: {
    flexDirection: "row",
    gap: 20,
    marginTop: 5,
  },

  delete: {
    color: "red",
  },
});