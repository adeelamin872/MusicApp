import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import AppHeader from "../components/Header";
import AppProfile from "../components/Profile";
import FollowersInfo from "../components/Followers";
import Navigators from "../components/Navigators";
import ReviewsTab from "../components/Review/Tab";
import FavoritesTab from "../components/Favorite/Tab";
import TracksTab from "../components/Track/Tab";

export default function ProfileScreen() {
  const [selectedTab, setSelectedTab] = useState("Reviews");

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
  {selectedTab === "Reviews" && <ReviewsTab />}
  {selectedTab === "Favorites" && <FavoritesTab />}
  {selectedTab === "Tracks" && <TracksTab />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
});
