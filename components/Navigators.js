import React, { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../config/colors";

export default function Navigators({ onTabChange }) {
  const [selected, setSelected] = useState("Reviews");

  const handlePress = (tab) => {
    setSelected(tab);
    if (onTabChange) onTabChange(tab);
  };

  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        style={[styles.button, selected === "Reviews" && styles.selectedButton]}
        onPress={() => handlePress("Reviews")}
      >
        <Text style={styles.buttonText}>Reviews</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          selected === "Favorites" && styles.selectedButton,
        ]}
        onPress={() => handlePress("Favorites")}
      >
        <Text style={styles.buttonText}>Favorites</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, selected === "Tracks" && styles.selectedButton]}
        onPress={() => handlePress("Tracks")}
      >
        <Text style={styles.buttonText}>Tracks</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.secondary,
    flexDirection: "row",
    width: "90%",
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
  },
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "90%",
    marginLeft: 2,
    marginRight: 2,
    borderRadius: 10,
  },
  selectedButton: {
    backgroundColor: "white",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
