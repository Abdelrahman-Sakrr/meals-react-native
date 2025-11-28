import { useNavigation } from "@react-navigation/native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function OneMeal({ meal, showMealDetails = false }) {
  const { navigate } = useNavigation();

  function handleMealPress() {
    navigate("oneMeal", { mealId: meal.id });
  }

  return (
    <Pressable onPress={handleMealPress}>
      <View style={styles.container}>
        <Image source={{ uri: meal.imageUrl }} style={styles.image} />
        <Text style={styles.title}>{meal.title}</Text>

        {showMealDetails && (
          <View style={styles.detailsBox}>
            <View style={styles.tagsRow}>
              <Text style={styles.tag}>{meal.affordability}</Text>
              <Text style={styles.tag}>{meal.complexity}</Text>
              <Text style={styles.tag}>{meal.duration} min</Text>
            </View>

            <Text style={styles.sectionTitle}>Ingredients</Text>
            {meal.ingredients?.map((item, idx) => (
              <Text key={idx} style={styles.listItem}>
                • {item}
              </Text>
            ))}

            <Text style={styles.sectionTitle}>Steps</Text>
            {meal.steps?.map((step, idx) => (
              <Text key={idx} style={styles.stepItem}>
                {idx + 1}. {step}
              </Text>
            ))}
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 16,
  },
  detailsBox: {
    backgroundColor: "#f7f7f7ff",
    padding: 16,
    borderRadius: 12,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: "#2f3dffff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    textTransform: "capitalize",
    color:"white"
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
  },
  listItem: {
    fontSize: 14,
    marginBottom: 4,
  },
  stepItem: {
    fontSize: 14,
    marginBottom: 6,
    opacity: 0.9,
  },
});
