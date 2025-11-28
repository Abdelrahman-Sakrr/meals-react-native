import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function OneMeal({ meal }) {
  const { navigate } = useNavigation();
  function handleMealPress() {
    navigate("oneMeal", { mealId: meal.id });
  }
  return (
    <Pressable onPress={handleMealPress}>
      <View style={{ flex: 1 }}>
        <Image
          source={{ uri: meal.imageUrl }}
          style={{ width: "100%", height: 200 }}
        />
        <Text style={styles.text}>{meal.title}</Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    margin: 20,
  },
});
