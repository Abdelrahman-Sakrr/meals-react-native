import { useNavigation, useRoute } from "@react-navigation/native";
import { ScrollView } from "react-native";
import { MEALS } from "../dummy-data";
import OneMeal from "../Components/OneMeal";
import { useLayoutEffect, useContext } from "react";
import { Ionicons } from "@expo/vector-icons";
import { FavouriteMealsContext } from "../store/context/FavouritesContext";

export default function Meal() {
  const { ids, addToFavorites, removeFromFavorites } = useContext(FavouriteMealsContext);
  const { setOptions } = useNavigation();
  const { params } = useRoute();
  const mealId = params.mealId;
  const currentMeal = MEALS.find((meal) => meal.id === mealId);
  const mealIsFavorite = ids.includes(mealId);

  function toggleFavourite() {
    if (!mealIsFavorite) {
      addToFavorites(mealId);
    } else {
      removeFromFavorites(mealId);
    }
  }
  useLayoutEffect(() => {
    setOptions({
      title: currentMeal.affordability,
      headerRight: () => {
        return (
          <Ionicons
            name={mealIsFavorite ? "star" : "star-outline"}
            size={24}
            color={"white"}
            onPress={toggleFavourite}
          />
        );
      },
    });
  }, [ids , mealIsFavorite]);
  return (
    <ScrollView>
      <OneMeal meal={currentMeal} showMealDetails />
    </ScrollView>
  );
}
