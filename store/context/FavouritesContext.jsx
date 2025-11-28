import { createContext, useState } from "react";

export const FavouriteMealsContext = createContext({
  ids: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
});

export default function FavoritesContextProvider({ children }) {
  const [favoriteMealsIds, setFavoriteMealsIds] = useState([]);
  function addToFavorites(id) {
    setFavoriteMealsIds((prev) => [...prev, id]);
  }
  function removeFromFavorites(id) {
    setFavoriteMealsIds((prev) => prev.filter((mealId) => mealId !== id));
  }
  const values = {
    ids: favoriteMealsIds,
    addToFavorites,
    removeFromFavorites,
  };
  return (
    <FavouriteMealsContext.Provider value={values}>
      {children}
    </FavouriteMealsContext.Provider>
  );
}
