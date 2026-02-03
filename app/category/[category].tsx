import MealCard from "@/src/components/MealCard";
import MealCardSkeleton from "@/src/components/MealCardSkeleton";
import { useMealsByCategory } from "@/src/services/meal.queries";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { FlatList, View } from "react-native";
import { Text } from "react-native-paper";

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { data, isLoading, error } = useMealsByCategory(category);

  if (!category) {
    return <Text>Invalid Category</Text>;
  }

  if (isLoading) {
    return (
      <FlatList
        data={Array.from({ length: 6 })}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={() => <MealCardSkeleton />}
      />
    );
  }

  if (!data?.meals?.length) {
    return (
      <View style={{ padding: 24, alignItems: "center" }}>
        <Text>No meals found 🍽️</Text>
      </View>
    );
  }

  if (error) {
    return <Text>Something Went Wrong..</Text>;
  }

  return (
    <>
      <Stack.Screen options={{ title: category }} />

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
    </>
  );
}
