import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
      <Text>HELLO WORLD!!!</Text>
      <View style={styles.box} />
      <Image
        source={require("@/assets/images/icon.png")}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "red",
    borderRadius: 10,
    borderWidth: 4,
    borderColor: "black",
    margin: 10,
  },
});
