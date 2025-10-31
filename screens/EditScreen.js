import React from "react";
import { View, StyleSheet } from "react-native";
import AppHeader from "../components/Header";
import AppProfile from "../components/Profile";
import FollowersInfo from "../components/Followers";
import Navigators from "../components/Navigators";
import TrackTab from "../components/Track/Tab";

export default function Track() {
  return (
    <View style={styles.container}>
      <AppHeader title="Profile" />
      <AppProfile
        showImage={true}
        imageSource={require("../assets/mosh.jpg")}
        rightType="edit"
        onEditPress={() => {}}
      />
      <FollowersInfo></FollowersInfo>
      <Navigators></Navigators>
      <TrackTab></TrackTab>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
});
