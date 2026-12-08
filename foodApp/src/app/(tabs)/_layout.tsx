import { Ionicons  } from "@expo/vector-icons";
import { Tabs, useIsFocused } from "expo-router";

export default function TabLayout() {
  
  return (
    <Tabs >
      <Tabs.Screen name="index" options={{ headerShown: false,
         tabBarIcon: ({ color, focused:isActive }) => <Ionicons  size={28} name={isActive ? "home" : "home-outline"} color={color} />,
       }}   />
      <Tabs.Screen name="menu" options={{ title: "Menus",
         tabBarIcon: ({ color, focused:isActive }) => <Ionicons  size={28} name={isActive ? "menu" : "menu-outline"} color={color} />
       }} />
      <Tabs.Screen name="order" options={{ title: "Order",
         tabBarIcon: ({ color, focused: isActive }) => <Ionicons  size={28} name={isActive ? "basket" : "basket-outline"} color={color} />
       }} />
    </Tabs>
  );
}