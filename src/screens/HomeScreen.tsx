import React from "react";
import { View, Text, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
    textestyle: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    Titre: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#33f3",
    },
    subtitel: {
      fontSize: 17,
      color: "#666",
      marginTop: 10,
      textAlign: "center",
    },
  });
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.textestyle}>
        <Text style={styles.Titre}>Tongasoa leka dans notre appli !</Text>
        <Text style={styles.subtitel}>
          La solution moderne pour votre business.
        </Text>
      </View>
    </SafeAreaView>
  );
}
