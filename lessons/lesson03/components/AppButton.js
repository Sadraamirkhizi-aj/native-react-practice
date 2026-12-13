import { Pressable, Text, StyleSheet} from "react-native"

function AppButton({ title, onPress, color = "#2f6fed" }) {
    return(
        <Pressable
            onPress = {onPress}
            style = {({ pressed }) => [
                styles.button,
                {backgroundColor: color},
                pressed && styles.pressed,
            ]}
        >
            <Text style = {styles.label}></Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 6,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default AppButton;
