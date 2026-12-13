import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "./AppButton";

function Counter() {
    const [count, setCount] = useState(0);

    const isEven = count % 2 === 0

    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => (prev > 0 ? prev -1 : 0));
    }
     function reset() {
    setCount(0);
  }

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Counter</Text>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.parity}>{isEven ? "Even" : "Odd"}</Text>
      <View style={styles.row}>
        <AppButton title="-" onPress={decrease} color="#c0392b" />
        <AppButton title="Reset" onPress={reset} color="#667085" />
        <AppButton title="+" onPress={increase} color="#1a9e4b" />
      </View>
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
    marginBottom: 16,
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
  count: {
    fontSize: 56,
    fontWeight: "800",
    marginVertical: 8,
  },
  parity: {
    fontSize: 14,
    color: "#667085",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
  },
});

export default Counter;

