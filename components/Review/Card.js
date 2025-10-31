import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome, Feather } from "@expo/vector-icons";

export default function ReviewCard({
  user,
  time,
  description,
  images,
  concertTitle,
  artist,
  likes,
  comments,
  avatar,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/mosh.jpg")}
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.username}>{user}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
        <Feather name="more-horizontal" size={20} color="#777" />
      </View>

      <Text style={styles.description}>{description}</Text>

      <View style={styles.imageGrid}>
        <Image source={images[0]} style={styles.largeImage} />
        <View style={styles.smallImages}>
          <Image source={images[1]} style={styles.smallImage} />
          <Image source={images[2]} style={styles.smallImage} />
        </View>
      </View>

      <TouchableOpacity style={styles.concertCard}>
        <Image source={images[0]} style={styles.concertImage} />
        <View style={{ flex: 1, paddingHorizontal: 10 }}>
          <Text style={styles.concertTitle}>{concertTitle}</Text>
          <Text style={styles.concertSubtitle}>
            Concert by <Text style={styles.artist}>{artist}</Text>
          </Text>
        </View>
        <Feather name="chevron-right" size={24} color="#888" />
      </TouchableOpacity>

      <View style={styles.actions}>
        <View style={styles.actionItem}>
          <FontAwesome name="heart" size={20} color="#e74c3c" />
          <Text style={styles.actionText}>{likes}</Text>
        </View>
        <View style={styles.actionItem}>
          <Feather name="message-circle" size={20} color="#3498db" />
          <Text style={styles.actionText}>{comments}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#dbdbdb",
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  username: {
    fontWeight: "600",
    fontSize: 15,
  },
  time: {
    fontSize: 12,
    color: "#888",
  },
  description: {
    color: "#444",
    fontSize: 14,
    marginBottom: 10,
  },
  imageGrid: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 15,
  },
  largeImage: {
    width: "65%",
    height: 100,
    borderRadius: 10,
  },
  smallImages: {
    flex: 1,
    justifyContent: "space-between",
    marginLeft: 5,
  },
  smallImage: {
    width: "100%",
    height: 48,
    borderRadius: 10,
  },
  concertCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 7,
    marginBottom: 15,
  },
  concertImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  concertTitle: {
    fontWeight: "600",
    fontSize: 14,
  },
  concertSubtitle: {
    color: "#888",
    fontSize: 12,
  },
  artist: {
    color: "#000",
    fontWeight: "500",
  },
  actions: {
    flexDirection: "row",
    gap: 20,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    fontWeight: "500",
    fontSize: 13,
  },
});
