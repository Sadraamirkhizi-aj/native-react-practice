import { View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import ProfileCard from "./components/ProfileCard";

export default function Lesson02() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ProfileCard
        name="Sadra Amirkhizi"
        role="Computer Engineering Student"
        avatar="https://i.pravatar.cc/150?img=12"
        followers={120}
        online={true}
      />
      <ProfileCard
        name="Sara Karimi"
        role="UI Designer"
        avatar="https://i.pravatar.cc/150?img=47"
        followers={860}
        online={false}
      />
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

