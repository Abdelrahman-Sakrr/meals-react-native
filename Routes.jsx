import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./Screens/HomeScreen";
import SettingsScreen from "./Screens/SettingsScreen";
import { Ionicons } from "@expo/vector-icons";
import CusinieMeals from "./Screens/CusinieMeals";
import Meal from "./Screens/Meal";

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
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
        name="Settings"
        component={SettingsScreen}
      />
    </BottomTab.Navigator>
  );
}

export default function Routes() {
  return (
    <NavigationContainer>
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
        <Stack.Screen
          name="Meals"
          component={CusinieMeals}
        />
        <Stack.Screen
          name="oneMeal"
          component={Meal}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
