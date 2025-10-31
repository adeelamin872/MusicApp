import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import colors from "../../config/colors";

export default function TracksTab() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/music.png.png")}
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.title}>Connect and Explore Your Music</Text>

      <Text style={styles.description}>
        Sync Your Playlist from spotify or apple music to discover reviews and
        share your favorites tracks.
      </Text>

      <TouchableOpacity style={styles.connectButton} activeOpacity={0.8}>
        <Text style={styles.connectText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f2f2",
    // margin: 5,
    borderRadius: 15,
    padding: 16,
    alignItems: "center",
  },
  image: {
    width: "50%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#222",
    textAlign: "center",
  },
  description: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  connectButton: {
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 110,
    borderRadius: 10,
    alignSelf: "center",
  },
  connectText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
});
