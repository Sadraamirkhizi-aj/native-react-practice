import {View, Text, Image, StyleSheet} from "react-native";

function ProfileCard({ name, role, avatar, followers, online }) {
    return(
        <View style = {styles.card}>
            <Image source = {{uri: avatar}} style = {styles.avatar} />
            <Text style = {styles.name}> {name} </Text>
            <Text style = {styles.role}> {role} </Text>
             <View style = {styles.statsRow}>
                <Text style = {styles.followers} > {followers} followers </Text>
                <Text style={online ? styles.online : styles.offline}>
                    {online ? "Online" : "Offline"}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  card: {
    width: "85%",
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  role: {
    fontSize: 15,
    color: "#667085",
    marginTop: 4,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "stretch",
    marginTop: 20,
  },
  followers: {
    fontSize: 14,
  },
  online: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a9e4b",
  },
  offline: {
    fontSize: 14,
    fontWeight: "600",
    color: "#c0392b",
  },
});

export default ProfileCard;