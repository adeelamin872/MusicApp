import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, Entypo } from "@expo/vector-icons";
import colors from "../../config/colors";

const FavoriteItem = ({ item, onPress, onToggleSaved }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <Image source={item.image} style={styles.albumArt} />

      <View style={styles.infoContainer}>
        <Text style={styles.songTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.artistName}>{item.artist}</Text>

        <View style={styles.metaRow}>
          <View style={styles.stars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons
                key={i}
                name={i < Math.floor(item.rating) ? "star" : "star-outline"}
                size={16}
                color="#FFD700"
              />
            ))}
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>

          <View style={styles.comments}>
            <Ionicons name="chatbubble-outline" size={16} color="#1877F2" />
            <Text style={styles.commentCount}>{item.comments}</Text>
          </View>
        </View>
      </View>

      <View style={styles.rightButtons}>
        <TouchableOpacity style={styles.saveButton} onPress={onToggleSaved}>
          <Ionicons
            name={item.saved ? "heart" : "heart-outline"}
            size={18}
            color={item.saved ? colors.primary : "#888"}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton}>
          <Entypo name="dots-three-vertical" size={16} color="#888" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default FavoriteItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#f5f2f2",
    padding: 10,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  albumArt: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  songTitle: {
    fontWeight: "600",
    fontSize: 14,
    color: "#1E1E1E",
  },
  artistName: {
    fontSize: 13,
    color: "#999",
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },
  ratingText: {
    fontSize: 13,
    color: "#555",
    marginLeft: 4,
  },
  comments: {
    flexDirection: "row",
    alignItems: "center",
  },
  commentCount: {
    marginLeft: 4,
    fontSize: 13,
    color: "#444",
  },
  menuButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  rightButtons: {
    alignItems: "center",
    justifyContent: "center",
  },
  saveButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 6,
  },
});
