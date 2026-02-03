import { ScrollView, StyleSheet, View } from "react-native";

export default function MealDetailsSkeleton() {
  return (
    <ScrollView>
      {/* Hero */}
      <View style={{ height: 320, backgroundColor: "#e0e0e0" }} />

      {/* Meta */}
      <View style={{ padding: 16 }}>
        <View style={styles.skeletonLine} />
        <View style={[styles.skeletonLine, { width: "60%" }]} />
      </View>

      {/* Ingredients */}
      <View style={{ padding: 16 }}>
        <View style={styles.skeletonLine} />
        <View style={styles.skeletonBox} />
      </View>

      {/* Instructions */}
      <View style={{ padding: 16 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <View key={i} style={styles.skeletonLine} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  skeletonLine: {
    height: 14,
    backgroundColor: "#ddd",
    borderRadius: 4,
    marginBottom: 10,
  },
  skeletonBox: {
    height: 120,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
  },
});
