import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import FavoriteItem from "../Favorite/Item";

const favoriteData = [
  {
    id: "1",
    title: "Birds of a Feather",
    artist: "Billie Eilish",
    rating: 4.6,
    comments: "26k",
    image: require("../../assets/music.png.png"),
  },
  {
    id: "2",
    title: "That's So True",
    artist: "Gracie Abrams",
    rating: 3.1,
    comments: "214",
    image: require("../../assets/music.png.png"),
  },

  {
    id: "3",
    title: "All I want for christmas is y...",
    artist: "Mariah Carey",
    rating: 2.1,
    comments: "15k",
    image: require("../../assets/music.png.png"),
  },

  {
    id: "4",
    title: "God Luck, Babe!",
    artist: "Chappell Roan",
    rating: 4.6,
    comments: "26k",
    image: require("../../assets/music.png.png"),
  },

  {
    id: "5",
    title: "peekaboo (Feat. AzChike)",
    artist: "Kendrick Lamar, AzChike",
    rating: 4.6,
    comments: "26k",
    image: require("../../assets/music.png.png"),
  },
  {
    id: "6",
    title: "Sticky (Feat. GoRilla, Se...)",
    artist: "The Weeknd & Playboi Carti",
    rating: 4.6,
    comments: "26k",
    image: require("../../assets/music.png.png"),
  },
];

const FavoritesTab = () => {
  // keep local state so tapping can toggle "saved" for each item
  const [favorites, setFavorites] = useState(
    favoriteData.map((f) => ({ ...f, saved: f.saved || false }))
  );

  const toggleSaved = (id) => {
    setFavorites((prev) => prev.map((it) => (it.id === id ? { ...it, saved: !it.saved } : it)));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FavoriteItem item={item} onToggleSaved={() => toggleSaved(item.id)} />
        )}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default FavoritesTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f2f2",
    minHeight: 300,
  },
  content: {
    paddingVertical: 10,
    paddingBottom: 30,
  },
});
