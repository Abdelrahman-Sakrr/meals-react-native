import { useNavigation, useRoute } from "@react-navigation/native";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { useLayoutEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { MEALS } from "../dummy-data";
import OneMeal from "../Components/OneMeal";

export default function CusinieMeals() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const cusinieId = params.id;
  const categoryMeals = MEALS.filter((category) =>
    category.categoryIds.includes(cusinieId)
  );
  console.log(categoryMeals);
  useLayoutEffect(() => {
    navigation.setOptions({
      title: categoryMeals.title,
      // headerRight: () => <Ionicons name="star" size={24} color="white" />,
    });
  }, []);
  return (
    <View>
      <FlatList
        data={categoryMeals}
        renderItem={(item) => <OneMeal meal={item.item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
});
