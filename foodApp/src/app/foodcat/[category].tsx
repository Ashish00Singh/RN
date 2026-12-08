import { View, Text, StyleSheet, Pressable, FlatList, TouchableOpacity, Image } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { foodItems } from "../../data/menudata";
import { Ionicons } from "@expo/vector-icons";
import { styles, COLORS } from "../../style/globalStyles";

export default function CategoryList() {
    const { category } = useLocalSearchParams();

    const filteredFood = foodItems.filter(
        (item) => item.category === category
    );

    if (!filteredFood) {
        return (
            <View style={styles.container}>
                <Text>Food not found</Text>
            </View>
        );
    }

    return (
       <FlatList
      data={filteredFood}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
          <TouchableOpacity key={item.name}
          onPress={() => router.push(`/food/${item.id}`)}
           style={styles.restaurant}>
            <Image
              source={{ uri: item.image }}
              style={styles.restaurantImage}
            />
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{item.name}</Text>
              <Text style={styles.restaurantType}>{item.category}</Text>
              <View style={styles.restaurantMeta}>
                <Text style={styles.rating}>★ {item.rating}</Text>
                <Text style={styles.time}> • {item.time}</Text>
              </View>
            </View>
            <Ionicons name="heart-outline" size={22} color="#555" />
          </TouchableOpacity>
        )}
    />
    );
}

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         padding: 20,
//         backgroundColor: "#FAFAFA",
//     },
//     title: {
//         fontSize: 25,
//         fontWeight: "bold",
//     },
//     price: {
//         fontSize: 20,
//         marginVertical: 15,
//         color: "#FF6B35",
//     },
// });