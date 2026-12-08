import { Text, View, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { categories, foodItems } from "../../data/menudata"
import { styles, COLORS } from "../../style/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
export default function Menu() {
  return (
    <View style={styles.container}>


      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollList}
      >

        {categories.map((item, index) => (

          <TouchableOpacity
            key={index}
            style={styles.category}
            onPress={() =>
              router.push({
                pathname: "/foodcat/[category]",
                params: { category: item.category },
              })
            }
            // onPress={() => console.log("Food ID:", item.id)}
          >
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>

        ))}
      </ScrollView>

      <ScrollView
      showsVerticalScrollIndicator={false}
      >
        {foodItems.map((item) => (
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
        ))}
      </ScrollView>
    </View>
  );
}
