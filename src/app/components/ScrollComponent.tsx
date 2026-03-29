import { ScrollView, StyleSheet, Text, View } from "react-native";

const ScrollComponent = () => {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
        <Text style={styles.text}>ScrollComponent</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
    marginTop: 50,
    borderWidth: 1,
    borderColor: "black",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "left",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "black",
    padding: 20,
    borderRadius: 10,
  },
  scrollView: {
    width: "100%",
    height: "100%",
    borderWidth: 1,
    borderColor: "black",
    padding: 20,
    flexDirection: "column",
  },
});

export default ScrollComponent;
