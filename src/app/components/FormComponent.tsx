import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const FormComponent = () => {
  console.log("FormComponent");

  const [text, setText] = useState("");

  const changeName = (text: string) => {
    setText(
      text
        .split(" ")
        .map((word: string) => word && "🔥")
        .join(" "),
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        onChangeText={changeName}
      />
      <Text style={styles.text}>{text}</Text>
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
  },
  input: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
    borderRadius: 5,
    width: "100%",
    height: 40,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
  },
});

export default FormComponent;
