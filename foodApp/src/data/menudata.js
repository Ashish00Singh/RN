
export const categories = [
  { category: "Pizza", id: "1", name: "All", icon: "🍽️" },
  { category: "Pizza", id: "2", name: "Pizza", icon: "🍕" },
  { category: "Pizza", id: "3", name: "Burgers", icon: "🍔" },
  { category: "Pizza", id: "4", name: "Biryani", icon: "🍛" },
  { category: "Pizza", id: "5", name: "South Indian", icon: "🥞" },
  { id: "6", name: "Chinese", icon: "🍜" },
  { id: "7", name: "Desserts", icon: "🍰" },
  { id: "8", name: "Drinks", icon: "🥤" },
];

export const foodItems = [
  // Pizza
  {
    id: "1",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 199,
    rating: 4.5,
    time: "25-30 min",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498",
    description: "Classic pizza topped with mozzarella cheese and fresh basil."
  },
  {
    id: "2",
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.7,
    time: "30 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    description: "Loaded with capsicum, onion, tomato and mushrooms."
  },
  {
    id: "3",
    name: "Paneer Tikka Pizza",
    category: "Pizza",
    price: 279,
    rating: 4.6,
    time: "25 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47",
    description: "Spicy paneer tikka with cheese and special pizza sauce."
  },

  // Burgers
  {
    id: "4",
    name: "Classic Veg Burger",
    category: "Burgers",
    price: 99,
    rating: 4.3,
    time: "15 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    description: "Crispy vegetable patty with lettuce and creamy sauce."
  },
  {
    id: "5",
    name: "Chicken Cheese Burger",
    category: "Burgers",
    price: 169,
    rating: 4.7,
    time: "20 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    description: "Juicy chicken patty topped with melted cheese."
  },
  {
    id: "6",
    name: "Paneer Burger",
    category: "Burgers",
    price: 139,
    rating: 4.5,
    time: "15 min",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a",
    description: "Spicy grilled paneer patty with fresh vegetables."
  },

  // Biryani
  {
    id: "7",
    name: "Chicken Dum Biryani",
    category: "Biryani",
    price: 199,
    rating: 4.8,
    time: "30 min",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c",
    description: "Aromatic basmati rice cooked with chicken and traditional spices."
  },
  {
    id: "8",
    name: "Veg Biryani",
    category: "Biryani",
    price: 149,
    rating: 4.4,
    time: "25 min",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    description: "Fragrant basmati rice with fresh vegetables and spices."
  },
  {
    id: "9",
    name: "Mutton Biryani",
    category: "Biryani",
    price: 279,
    rating: 4.8,
    time: "35 min",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c",
    description: "Slow-cooked mutton with aromatic rice and rich spices."
  },

  // South Indian
  {
    id: "10",
    name: "Masala Dosa",
    category: "South Indian",
    price: 99,
    rating: 4.6,
    time: "20 min",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
    description: "Crispy dosa filled with spiced potato masala."
  },
  {
    id: "11",
    name: "Idli Sambar",
    category: "South Indian",
    price: 69,
    rating: 4.4,
    time: "15 min",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
    description: "Soft steamed idlis served with hot sambar and chutney."
  },
  {
    id: "12",
    name: "Medu Vada",
    category: "South Indian",
    price: 79,
    rating: 4.5,
    time: "15 min",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84",
    description: "Crispy lentil doughnuts served with coconut chutney."
  },

  // Chinese
  {
    id: "13",
    name: "Veg Hakka Noodles",
    category: "Chinese",
    price: 129,
    rating: 4.4,
    time: "20 min",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
    description: "Stir-fried noodles with crunchy vegetables and sauces."
  },
  {
    id: "14",
    name: "Veg Manchurian",
    category: "Chinese",
    price: 139,
    rating: 4.5,
    time: "20 min",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027",
    description: "Crispy vegetable balls tossed in spicy Manchurian sauce."
  },
  {
    id: "15",
    name: "Chicken Fried Rice",
    category: "Chinese",
    price: 169,
    rating: 4.6,
    time: "20 min",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    description: "Fried rice with chicken, vegetables and Chinese sauces."
  },

  // Desserts
  {
    id: "16",
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 119,
    rating: 4.7,
    time: "10 min",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
    description: "Rich chocolate brownie with a soft and fudgy centre."
  },
  {
    id: "17",
    name: "Chocolate Cake",
    category: "Desserts",
    price: 149,
    rating: 4.6,
    time: "10 min",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    description: "Moist chocolate cake layered with creamy chocolate frosting."
  },
  {
    id: "18",
    name: "Ice Cream",
    category: "Desserts",
    price: 79,
    rating: 4.5,
    time: "10 min",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    description: "Creamy and delicious vanilla ice cream."
  },

  // Drinks
  {
    id: "19",
    name: "Cold Coffee",
    category: "Drinks",
    price: 89,
    rating: 4.5,
    time: "10 min",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
    description: "Chilled creamy coffee blended with milk and ice."
  },
  {
    id: "20",
    name: "Fresh Lime Soda",
    category: "Drinks",
    price: 59,
    rating: 4.3,
    time: "5 min",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4",
    description: "Refreshing lime soda with a sweet and tangy taste."
  },
  {
    id: "21",
    name: "Mango Shake",
    category: "Drinks",
    price: 99,
    rating: 4.6,
    time: "10 min",
    image: "https://images.unsplash.com/photo-1570696516188-ade861b84a49",
    description: "Thick mango milkshake made with fresh mangoes."
  },
];
