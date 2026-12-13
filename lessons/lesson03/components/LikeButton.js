import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "./AppButton";

const BASE_LIKES = 24;

function LikeButton() {
  const [liked, setLiked] = useState(false);

  const likes = BASE_LIKES + (liked ? 1 : 0);

  function toggle() {
    setLiked(prev => !prev);
  }

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Post</Text>
      <Text style={styles.likes}>{likes} likes</Text>
      <AppButton
        title={liked ? "Unlike" : "Like"}
        onPress={toggle}
        color={liked ? "#e0245e" : "#e0245e"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "85%",
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  likes: {
    fontSize: 16,
    marginVertical: 12,
  },
});

export default LikeButton;