
import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#FF6B35",
  background: "#FAFAFA",
  white: "#FFFFFF",
  black: "#222222",
  text: "#444444",
  muted: "#888888",
  light: "#F0F0F0",
  success: "#219653",
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
    backgroundColor: COLORS.light,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  heading: {
    fontSize: 29,
    fontWeight: "800",
    color: COLORS.black,
    marginTop: 28,
    lineHeight: 37,
  },

  search: {
    height: 55,
    backgroundColor: COLORS.light,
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
    backgroundColor: COLORS.primary,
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
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 8,
  },

  bannerSub: {
    color: COLORS.white,
    fontSize: 13,
    marginTop: 4,
  },

  orderButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 15,
  },

  orderText: {
    color: COLORS.primary,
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
    color: COLORS.black,
  },

  seeAll: {
    color: COLORS.primary,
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
    backgroundColor: COLORS.white,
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
    color: COLORS.text,
  },

  restaurant: {
    backgroundColor: COLORS.white,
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
    color: COLORS.black,
  },

  restaurantType: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },

  restaurantMeta: {
    flexDirection: "row",
    marginTop: 9,
  },

  rating: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: "800",
  },

  time: {
    color: COLORS.muted,
    fontSize: 12,
  },
  scrollList: {
    width: "100%",
    flexGrow: 0,
  },
  scrollContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
});
