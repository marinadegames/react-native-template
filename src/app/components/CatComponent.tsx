import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { StyleSheet, Text, View } from "react-native";

const CatComponent = ({ animals }: { animals: string[] }) => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(1);
  const [count3, setCount3] = useState(2);

  const maxIndex = animals.length - 1;

  useEffect(() => {
    const tick = (setCountFunction: Dispatch<SetStateAction<number>>) => {
      setCountFunction((c) => (c < maxIndex ? c + 1 : 0));
    };
    const id1 = setInterval(() => tick(setCount1), 1000);
    const id2 = setInterval(() => tick(setCount2), 1000);
    const id3 = setInterval(() => tick(setCount3), 1000);
    return () => {
      clearInterval(id1);
      clearInterval(id2);
      clearInterval(id3);
    };
  }, [maxIndex]);

  return (
    <View style={styles.container}>
      <Text numberOfLines={1} style={styles.text}>
        Hello, {animals[count1]}!
      </Text>
      <Text numberOfLines={1} style={styles.text}>
        Hello, {animals[count2]}!
      </Text>
      <Text numberOfLines={1} style={styles.text}>
        Hello, {animals[count3]}!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default CatComponent;
