import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AppHeader(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{props.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 50,
  },
  text: {
    fontSize: 20,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 10,
  },
});
