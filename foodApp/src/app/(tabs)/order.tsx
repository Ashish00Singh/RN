import { Text, View, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { categories, foodItems } from "../../data/menudata"
import { useState } from "react";
import { styles, COLORS } from "../../style/globalStyles";
import { Ionicons } from "@expo/vector-icons";

export default function Order() {
   const [isEnd, setIsEnd] = useState(false);
  return (
    <View style={styles.container}>
      {/* <Text>My Food App Order.</Text> */}
      <FlatList
        data={foodItems}
        renderItem={({ item }) => (
          <TouchableOpacity key={item.name} style={styles.restaurant}>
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
        keyExtractor={(item) => item.id}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        onEndReached={() => {
          setIsEnd(true)
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
        isEnd ? (
          <Text style={{ fontSize: 30, textAlign: "center" }}>
            End
          </Text>
        ) : undefined
      }
      />
    </View>
  );
}

