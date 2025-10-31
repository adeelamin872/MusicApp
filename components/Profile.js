import React from "react";
import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../config/colors";

export default function AppProfile({
  iconName,
  iconsSize,
  showImage,
  imageSource,
  rightType = "cog",
  onEditPress,
}) {
  return (
    <View style={styles.mainContainer}>
      {showImage ? (
        <Image source={imageSource} style={styles.imageIcon} />
      ) : (
        <MaterialCommunityIcons
          name="account-circle"
          size={40}
          style={styles.imageIcon}
        />
      )}

      <View style={styles.textContainer}>
        <Text style={styles.title}>Good Morning!</Text>
        <Text style={styles.subtitle}>Jonathan E.</Text>
      </View>

      {rightType === "cog" ? (
        <MaterialCommunityIcons
          name={iconName}
          size={iconsSize}
          style={styles.icon}
        />
      ) : (
        <TouchableOpacity style={styles.editBtn} onPress={onEditPress}>
          <MaterialCommunityIcons name="pencil-outline" size={15} />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    height: 130,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },
  imageIcon: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    padding: 15,
    textAlign: "center",
    width: 80,
    height: 80,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 20,
    color: colors.primary,
    marginTop: 4,
    fontWeight: "700",
  },
  icon: {
    marginLeft: 16,
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#dbdbdb",
    borderRadius: 10,
  },
  editText: {
    fontWeight: "bold",
    marginLeft: 4,
    fontSize: 12,
  },
});
