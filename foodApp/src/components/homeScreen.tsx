
import React from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const categories = [
  { name: "Pizza", icon: "🍕" },
  { name: "Burger", icon: "🍔" },
  { name: "Biryani", icon: "🍛" },
  { name: "Rolls", icon: "🌯" },
  { name: "Dessert", icon: "🍰" },
  { name: "Drinks", icon: "🥤" },
];

const restaurants = [
  {
    name: "Italian Pizza House",
    type: "Pizza • Italian",
    rating: "4.5",
    time: "25-30 min",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    name: "Burger Junction",
    type: "Burgers • Fast Food",
    rating: "4.3",
    time: "20-25 min",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Location */}
      <View style={styles.header}>
        <View>
          <Text style={styles.delivery}>DELIVER TO</Text>
          <View style={styles.location}>
            <Ionicons name="location" size={20} color="#FF6B35" />
            <Text style={styles.locationText}>Home, Patna</Text>
            <Ionicons name="chevron-down" size={18} />
          </View>
        </View>

        <TouchableOpacity style={styles.profile}>
          <Ionicons name="person-outline" size={22} />
        </TouchableOpacity>
      </View>

      {/* Heading */}
      <Text style={styles.heading}>
        Delicious food,{"\n"}delivered to you.
      </Text>

      {/* Search */}
      <View style={styles.search}>
        <Ionicons name="search" size={22} color="#999" />
        <TextInput
          placeholder="Search food or restaurants"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
        <Ionicons name="options-outline" size={22} color="#FF6B35" />
      </View>

      {/* Offer Banner */}
      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.offer}>SPECIAL OFFER</Text>
          <Text style={styles.bannerTitle}>Get 30% OFF</Text>
          <Text style={styles.bannerSub}>
            On your first order
          </Text>
          <TouchableOpacity style={styles.orderButton}>
            <Text style={styles.orderText}>Order Now</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.bannerEmoji}>🍔</Text>
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <View style={styles.categories}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.category}
          >
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Restaurants */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      {restaurants.map((item) => (
        <TouchableOpacity key={item.name} style={styles.restaurant}>
          <Image
            source={{ uri: item.image }}
            style={styles.restaurantImage}
          />
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{item.name}</Text>
            <Text style={styles.restaurantType}>{item.type}</Text>
            <View style={styles.restaurantMeta}>
              <Text style={styles.rating}>★ {item.rating}</Text>
              <Text style={styles.time}> • {item.time}</Text>
            </View>
          </View>
          <Ionicons name="heart-outline" size={22} color="#555" />
        </TouchableOpacity>
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  delivery: {
    color: "#999",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  locationText: {
    fontSize: 16,
    fontWeight: "700",
  },
  profile: {
    backgroundColor: "#F0F0F0",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 29,
    fontWeight: "800",
    color: "#222",
    marginTop: 28,
    lineHeight: 37,
  },
  search: {
    height: 55,
    backgroundColor: "#F0F0F0",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 22,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  banner: {
    backgroundColor: "#FF6B35",
    borderRadius: 20,
    padding: 20,
    marginTop: 25,
    flexDirection: "row",
    alignItems: "center",
  },
  offer: {
    color: "#FFE2D5",
    fontSize: 11,
    fontWeight: "800",
  },
  bannerTitle: {
    color: "#FFF",
    fontSize: 25,
    fontWeight: "900",
    marginTop: 8,
  },
  bannerSub: {
    color: "#FFF",
    fontSize: 13,
    marginTop: 4,
  },
  orderButton: {
    backgroundColor: "#FFF",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 15,
  },
  orderText: {
    color: "#FF6B35",
    fontWeight: "800",
  },
  bannerEmoji: {
    fontSize: 75,
    marginLeft: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#222",
  },
  seeAll: {
    color: "#FF6B35",
    fontWeight: "700",
    fontSize: 13,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 15,
  },
  category: {
    width: "30%",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingVertical: 15,
    borderRadius: 15,
  },
  categoryIcon: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 8,
    color: "#444",
  },
  restaurant: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 12,
  },
  restaurantImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#222",
  },
  restaurantType: {
    color: "#888",
    fontSize: 12,
    marginTop: 5,
  },
  restaurantMeta: {
    flexDirection: "row",
    marginTop: 9,
  },
  rating: {
    color: "#219653",
    fontSize: 12,
    fontWeight: "800",
  },
  time: {
    color: "#888",
    fontSize: 12,
  },
});
