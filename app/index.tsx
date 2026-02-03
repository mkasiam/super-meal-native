import CategoryCard from "@/src/components/CategoryCard";
import { useCategories } from "@/src/services/meal.queries";
import { router } from "expo-router";
import { FlatList, StyleSheet } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

export default function HomeScreen() {
  const { data, isLoading, error } = useCategories();

  if (isLoading) return <ActivityIndicator />;
  if (error) return <Text>Error Loading categories</Text>;

  return (
    <FlatList
      data={data?.categories}
      keyExtractor={(item) => item.idCategory}
      numColumns={2}
      contentContainerStyle={{ padding: 8 }}
      renderItem={({ item }) => (
        <CategoryCard
          title={item.strCategory}
          description={item.strCategoryDescription}
          image={item.strCategoryThumb}
          onPress={() => router.push(`/category/${item.strCategory}`)}
        />
      )}
    />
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
