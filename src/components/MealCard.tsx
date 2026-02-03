import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Card, IconButton } from "react-native-paper";
import { MealSummary } from "../types/meal";

interface Props {
  meal: MealSummary;
  onPress: () => void;
}

export default function MealCard({ meal, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <Card style={styles.card}>
        <ImageBackground
          source={{ uri: meal.strMealThumb }}
          resizeMode="cover"
          style={styles.image}
        >
          <IconButton
            icon={"heart-outline"}
            size={22}
            style={styles.favIcon}
            onPress={() => {}}
          />

          {/* Overlay Content  */}
          <View style={styles.overlay}>
            <View style={styles.row}>
              <Text style={styles.title}>{meal.strMeal.slice(0, 40)}</Text>
              <IconButton icon="chevron-right" size={24} iconColor="#fff" />
            </View>
          </View>
        </ImageBackground>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    overflow: "hidden",
    borderRadius: 16,
  },
  image: {
    height: 220,
    justifyContent: "space-between",
  },
  favIcon: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.9)",
    margin: 8,
  },
  overlay: {
    padding: 12,
    backgroundColor: "rgba(124, 116, 116, 0.7)",
    borderRadius: 8,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  foodIcon: {
    margin: 0,
    marginRight: 4,
  },
});
