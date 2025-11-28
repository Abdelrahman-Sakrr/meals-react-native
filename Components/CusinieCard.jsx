import { useNavigation } from "@react-navigation/native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CusinieCard({ cuisine }) {
  const { navigate } = useNavigation();
  function handleCuisineCardPress() {
    navigate("Meals", { id: cuisine.id });
  }
  return (
    <Pressable
      android_ripple={5}
      onPress={handleCuisineCardPress}
      style={({ pressed }) => [
        styles.cusinieCard,
        pressed && { opacity: 0.5 },
        { backgroundColor: cuisine.color },
      ]}
    >
      <View style={styles.innerContainer}>
        <Text style={styles.cuisineText}>{cuisine?.title}</Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  cusinieCard: {
    width: "40%",
    flex: 1,
    justifyContent: "center",
    margin: 10,
    padding: 10,
    backgroundColor: "#00008B",
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 20,
  },
  innerContainer: {
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cuisineText: {
    color: "white",
    fontSize: 18,
  },
});
