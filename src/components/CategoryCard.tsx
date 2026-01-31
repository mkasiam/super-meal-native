import { useState } from "react";
import { Image, TouchableOpacity, View, StyleSheet } from "react-native";
import { Text, IconButton } from "react-native-paper";

interface Props {
  title: string;
  description: string;
  image: string;
  onPress: () => void;
}

export default function CategoryCard({
  title,
  description,
  image,
  onPress,
}: Props) {
  const [favourite, setFavourite] = useState(false);
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: image }} style={styles.image} />
      <IconButton
        icon={favourite ? "heart" : "heart-outline"}
        size={20}
        iconColor="#fff"
        style={styles.favIcon}
        onPress={() => setFavourite(!favourite)}
      />
      <View style={styles.content}>
        <Text variant="titleMedium">{title}</Text>
        <Text variant="bodySmall">
          {description.length > 40 ? description.slice(0, 40) : description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
  },
  image: {
    height: 120,
    width: "100%",
  },
  favIcon: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  content: {
    padding: 8,
  },
});
