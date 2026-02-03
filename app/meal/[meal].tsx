import { Stack, useLocalSearchParams } from "expo-router";
import {
  ImageBackground,
  LayoutAnimation,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from "react-native";

import MealDetailsSkeleton from "@/src/components/MealDetailsSkeleton";
import { useMealDetails } from "@/src/services/meal.queries";
import { extractIngradients } from "@/src/services/meal.utils";
import { useState } from "react";
import { Button, Card, Divider, FAB, IconButton } from "react-native-paper";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function MealDetails() {
  const { meal: id } = useLocalSearchParams<{ meal: string }>();
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const { data: item, isLoading, error } = useMealDetails(id);

  if (isLoading) {
    return <MealDetailsSkeleton />;
  }

  if (error || !item) {
    return <Text>Something Went Wrong..</Text>;
  }

  const meal = item?.meals[0];
  const ingredientsWithValue = extractIngradients(meal);

  return (
    <>
      <Stack.Screen
        options={{
          title: meal.strMeal,
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: meal.strMealThumb }}
          resizeMode="cover"
          style={styles.hero}
        >
          <IconButton
            icon={"heart-outline"}
            size={24}
            style={styles.favIcon}
            onPress={() => {}}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.title}>{meal.strMeal}</Text>
            <Text style={styles.subtitle}>{meal.strArea}</Text>
          </View>
        </ImageBackground>
        <View style={styles.metaRow}>
          <Text>🍽 {meal.strCategory}</Text>
          <Text>🌍 {meal.strArea}</Text>

          {meal.strYoutube && (
            <Button
              compact
              mode="outlined"
              onPress={() => Linking.openURL(meal.strYoutube!)}
            >
              Watch Video
            </Button>
          )}
        </View>

        {/* PressAble Button  */}
        <Pressable
          onPress={() => {
            LayoutAnimation.easeInEaseOut();
            setIngredientsOpen(!ingredientsOpen);
          }}
          style={styles.ingredient}
        >
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <IconButton icon={ingredientsOpen ? "chevron-up" : "chevron-down"} />
        </Pressable>
        {ingredientsOpen && (
          <Card style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableHeader}>Ingredient</Text>
              <Text style={styles.tableHeader}>Value</Text>
            </View>

            {ingredientsWithValue.map((item, index) => (
              <View key={index}>
                <Divider />
                <View style={styles.tableRow}>
                  <Text>{item?.ingradient}</Text>
                  <Text>{item?.measure}</Text>
                </View>
              </View>
            ))}
          </Card>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginTop: 16, marginBottom: 12 }]}>Instructions</Text>

          {meal.strInstructions
            .split(".")
            .filter(Boolean)
            .map((step, index) => (
              <Text key={index} style={styles.step}>
                {index + 1}. {step.trim()}
              </Text>
            ))}
        </View>
      </ScrollView>
      <FAB
        icon={"chef-hat"}
        label="Start Cooking"
        style={styles.fab}
        onPress={() => {}}
      />
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 320,
    justifyContent: "space-between",
  },
  favIcon: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.9)",
    margin: 10,
  },
  heroOverlay: {
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },
  subtitle: {
    color: "#ddd",
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    padding: 16,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  table: {
    marginHorizontal: 16,
    padding: 12,
    marginTop: 12,
    backgroundColor: "#f3f3f3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  tableHeader: {
    fontWeight: "600",
  },
  step: {
    marginVertical: 6,
    lineHeight: 22,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,
  },
  ingredient: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 4,
    backgroundColor: "#f3f3f3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
