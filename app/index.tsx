import { useCategories } from "@/src/services/meal.queries";
import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

export default function HomeScreen() {
  const { data, isLoading, error } = useCategories();

  if (isLoading) return <Text>Loading..</Text>;
  if (error) return <Text>Error Loading categories</Text>;

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Super Meal 🍽️</Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Discover meals from around the world
        <br />
        Total Categories: {data?.categories.length}
      </Text>

      <Link href="/meal/52772" asChild>
        <Button mode="contained" style={styles.button}>
          View Sample Meal
        </Button>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  subtitle: {
    marginTop: 8,
  },
  button: {
    marginTop: 16,
  },
});
