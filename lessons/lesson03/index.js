import { View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import Counter from "./components/Counter";
import LikeButton from "./components/LikeButton";

export default function Lesson03() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Counter />
      <LikeButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f4f8",
  },
});

