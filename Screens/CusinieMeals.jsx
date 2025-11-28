import { useNavigation, useRoute } from "@react-navigation/native";
import { FlatList, View } from "react-native";
import { useLayoutEffect } from "react";
import { MEALS } from "../dummy-data";
import OneMeal from "../Components/OneMeal";

export default function CusinieMeals() {

  const navigation = useNavigation();
  const { params } = useRoute();
  const cusinieId = params.id;
  const categoryMeals = MEALS.filter((category) =>
    category.categoryIds.includes(cusinieId)
  );
  useLayoutEffect(() => {
    navigation.setOptions({
      title: categoryMeals.title,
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
