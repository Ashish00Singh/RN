import { View, Text, StyleSheet, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { foodItems } from "../../data/menudata";
import { Ionicons } from "@expo/vector-icons";

export default function FoodDetails() {
    const { id } = useLocalSearchParams();

    const food = foodItems.find(
        (item) => item.id === id
    );

    if (!food) {
        return (
            <View style={styles.container}>
                <Text>Food not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{food.name}</Text>

            <Text style={styles.price}>
                ₹{food.price}
            </Text>

            <Text>Rating: {food.rating} ⭐</Text>

            <Text>Delivery: {food.time}</Text>

            <Pressable onPress={() => router.back()} >
                <Ionicons name="arrow-back" size={24} color="#000" />
                <Text>Back</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#FAFAFA",
    },
    title: {
        fontSize: 25,
        fontWeight: "bold",
    },
    price: {
        fontSize: 20,
        marginVertical: 15,
        color: "#FF6B35",
    },
});