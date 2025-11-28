import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { useContext } from "react";
import { FavouriteMealsContext } from "../store/context/FavouritesContext";
import { MEALS } from "../dummy-data";
import OneMeal from "../Components/OneMeal";

export default function Favorites() {
  const { ids } = useContext(FavouriteMealsContext);
  const allFavoriteMeals = MEALS.filter((meal) => ids.includes(meal.id));
  console.log(allFavoriteMeals, "all favorites ids");

  return (
    <ScrollView>
      <FlatList
        data={allFavoriteMeals}
        renderItem={(item) => <OneMeal meal={item.item} />}
        keyExtractor={(item) => item.id}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
