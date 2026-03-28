import React from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";

export default function FeatureScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 15,
    },
    card: {
      backgroundColor: "white",
      padding: 20,
      marginBottom: 15,
      borderRadius: 10,
      elevation: 3,
    },
    texte: {
      fontWeight: "bold",
      fontSize: 18,
      marginBottom: 5,
    },
    desc: {},
  });
  const DATA = [
    { id: "1", title: "Rapidité", describe: "Optimisé pour mobile." },
    { id: "2", title: "Securité", describe: "Donnée chiffrée." },
  ];
  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.texte}>{item.title}</Text>
            <Text>{item.describe}</Text>
          </View>
        )}
      />
    </View>
  );
}
