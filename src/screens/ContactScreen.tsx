import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

export default function ContactScreen() {
  const [form, setForm] = useState({ nom: "", message: "" });
  const envoyerBack = async () => {
    try {
      const res = await fetch("http://127.0.0.1:3000/contact", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) Alert.alert("Succès", "Message envoyer avec succés !");
    } catch (e) {
      Alert.alert("Erreur de la serveur ");
    }
  };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      justifyContent: "center",
    },
    input: {
      borderWidth: 1,
      borderColor: "#dd78",
      padding: 10,
      borderRadius: 8,
      marginBottom: 15,
      backgroundColor: "#fff",
    },
    btn: {
      backgroundColor: "#007AFF",
      padding: 5,
      borderRadius: 8,
      alignItems: "center",
    },
    btnText: {
        color:'#fff',
        fontWeight: 'bold'
    },
  });
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <TextInput
        style={styles.input}
        placeholder="Votre Nom"
        onChangeText={(t) => setForm({ ...form, nom: t })}
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Message"
        multiline
        onChangeText={(t) => setForm({ ...form, message: t })}
      />
      <TouchableOpacity style={styles.btn} onPress={envoyerBack}>
        <Text style={styles.btnText}>Envoyer</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
