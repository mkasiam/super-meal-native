import MealCard from "@/src/components/MealCard";
import { useMealsByCategory } from "@/src/services/meal.queries";
import { router, useLocalSearchParams } from "expo-router";
import { View, StyleSheet, FlatList } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { data, isLoading, error } = useMealsByCategory(category);

  if (!category) {
    return <Text>Invalid Category</Text>;
  }

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <FlatList
      data={data?.meals}
      keyExtractor={(item) => item.idMeal}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <MealCard
          meal={item}
          onPress={() => router.push(`/meal/${item.idMeal}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
