import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./Screens/HomeScreen";
import SettingsScreen from "./Screens/SettingsScreen";
import { Ionicons } from "@expo/vector-icons";
import CusinieMeals from "./Screens/CusinieMeals";
import Meal from "./Screens/Meal";
import FavoritesContextProvider from "./store/context/FavouritesContext";
import Favorites from "./Screens/Favorites";

const Stack = createNativeStackNavigator();
const BottomTab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <BottomTab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#02398dff" },
        headerTintColor: "white",
        tabBarStyle: { backgroundColor: "#02398dff" },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#4169E1f",
      }}
    >
      <BottomTab.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
        name="Home"
        component={HomeScreen}
      />
      <BottomTab.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          ),
          title:"Favorites"
        }}
        name="favorites"
        component={Favorites}
      />
    </BottomTab.Navigator>
  );
}

export default function Routes() {
  return (
    <NavigationContainer>
      <FavoritesContextProvider>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#02398dff" },
            headerTintColor: "white",
          }}
        >
          <Stack.Screen
            name="Main"
            component={BottomTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Meals" component={CusinieMeals} />
          <Stack.Screen name="oneMeal" component={Meal} />
        </Stack.Navigator>
      </FavoritesContextProvider>
    </NavigationContainer>
  );
}
