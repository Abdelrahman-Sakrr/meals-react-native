import { FlatList, View } from "react-native";
import CusinieCard from "../Components/CusinieCard";
import { CATEGORIES } from "../dummy-data";

function HomeScreen() {
  const cuisinesCategories = CATEGORIES;
  console.log(cuisinesCategories);
  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={cuisinesCategories}
        renderItem={(item) => <CusinieCard cuisine={item?.item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />
    </View>
  );
}
export default HomeScreen;
