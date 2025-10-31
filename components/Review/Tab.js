import React from "react";
import { FlatList, View, StyleSheet } from "react-native";
import ReviewCard from "../Review/Card";

const reviewData = [
  {
    id: "1",
    user: "Kierra Culhane",
    time: "2 days ago",
    description:
      "This track is a burst of energy. Chappell's vocals are fiery, and the message is empowering. Instantly hooked.",
    images: [
      require("../../assets/couch.jpg"),
      require("../../assets/jacket.jpg"),
      require("../../assets/favicon.png"),
    ],
    concertTitle: "Farewell Yellow Brick Road Tour",
    artist: "Elton John",
    likes: 213,
    comments: 56,
    avatar: require("../../assets/mosh.jpg"),
  },
  {
    id: "2",
    user: "Lincoln Bator",
    time: "1 day ago",
    description:
      "An unforgettable concert experience. Electrifying vibes and a crowd that felt every beat.",
    images: [
      require("../../assets/couch.jpg"),
      require("../../assets/jacket.jpg"),
      require("../../assets/favicon.png"),
    ],
    concertTitle: "Rocking Summer Fest",
    artist: "Imagine Dragons",
    likes: 120,
    comments: 40,
    avatar: require("../../assets/mosh.jpg"),
  },
];

export default function ReviewsTab() {
  return (
    <FlatList
      data={reviewData}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ReviewCard {...item} />}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingBottom: 30,
  },
});
