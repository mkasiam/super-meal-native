import { StyleSheet, View } from "react-native";
import { Card } from "react-native-paper";

export default function MealCardSkeleton() {
  return (
    <Card style={styles.card}>
      <View style={styles.image} />
      <View style={styles.overlay}>
        <View style={styles.line} />
        <View style={[styles.line, { width: "40%" }]} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    height: 220,
    backgroundColor: "#e0e0e0",
  },
  overlay: {
    padding: 12,
    backgroundColor: "#f2f2f2",
  },
  line: {
    height: 14,
    width: "70%",
    backgroundColor: "#ddd",
    borderRadius: 4,
    marginBottom: 8,
  },
});
