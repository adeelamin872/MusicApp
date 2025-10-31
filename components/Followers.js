import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FollowersInfo() {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.infoBox}>
        <Text style={styles.number}>2M</Text>
        <Text style={styles.label}>Followers</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.number}>2000</Text>
        <Text style={styles.label}>Followings</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.number}>1200</Text>
        <Text style={styles.label}>Reviews</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "80%",
    height: 70,
    backgroundColor: "white",
    alignSelf: "center",
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    marginVertical: 12,
    paddingHorizontal: 16,
  },
  infoBox: {
    alignItems: "center",
    flex: 1,
  },
  number: {
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 2,
  },
  label: {
    fontWeight: "400",
    fontSize: 10,
    color: "#555",
    marginTop: 3,
  },
});
