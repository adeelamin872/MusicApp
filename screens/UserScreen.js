import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import AppHeader from "../components/Header";
import AppProfile from "../components/Profile";
import FollowersInfo from "../components/Followers";
import Navigators from "../components/Navigators";
import FavoritesTab from "../components/Favorite/Tab";

export default function UserScreen() {
  const [selectedTab, setSelectedTab] = useState("Favorites");

  return (
    <View style={styles.container}>
      <AppHeader title="Profile" />
      <AppProfile
        showImage={true}
        imageSource={require("../assets/mosh.jpg")}
        rightType="edit"
        onEditPress={() => {}}
      />
      <FollowersInfo />
      <Navigators onTabChange={setSelectedTab} />
      {selectedTab === "Favorites" && <FavoritesTab />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
});
