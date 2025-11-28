import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Routes from "./Routes";

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Routes />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dfdfdfff",
    width:"100%",
  },
});
