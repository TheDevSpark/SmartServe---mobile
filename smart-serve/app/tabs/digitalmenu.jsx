import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Feather from "@expo/vector-icons/Feather";

const categories = [
  "All",
  "Appetizers",
  "Main Courses",
  "Seafood",
  "Pasta",
  "Steaks",
  "Desserts",
  "Beverages",
];

const dishes = [
  {
    id: 1,
    title: "Grilled Atlantic Salmon",
    description:
      "Fresh Atlantic salmon with lemon herb butter, served with roasted vegetables",
    image: require("../../assets/images/machli.jpeg"),
    price: 28,
    category: "Seafood",
    time: 25,
    rating: 4.8,
    badges: ["Seafood"],
    tag: "Popular",
    tagColor: "#6e2f5c",
    dietary: "Gluten-Free",
  },
  {
    id: 2,
    title: "Truffle Pasta Primavera",
    description:
      "Handmade pasta with seasonal vegetables and black truffle oil",
    image: require("../../assets/images/pestry.jpeg"),
    price: 24,
    category: "Pasta",
    time: 20,
    rating: 4.9,
    badges: ["Pasta"],
    tag: "Vegetarian",
    tagColor: "#21c24f",
    dietary: "Vegetarian",
  },
  {
    id: 3,
    title: "Classic Filet Mignon",
    description:
      "Tender filet mignon with creamy mashed potatoes and seasonal vegetables",
    image: require("../../assets/images/kekra.jpeg"),
    price: 38,
    category: "Steaks",
    time: 30,
    rating: 4.7,
    badges: ["Steaks"],
    tag: "Chef's Special",
    tagColor: "#334f3b",
    dietary: "Gluten-Free",
  },
  {
    id: 4,
    title: "Thai Chicken Soup",
    description: "Aromatic Thai soup with chicken, lemongrass, and fresh herbs",
    image: require("../../assets/images/background.jpeg"),
    price: 18,
    category: "Appetizers",
    time: 15,
    rating: 4.6,
    badges: ["Appetizers"],
    tag: "Popular",
    tagColor: "#6e2f5c",
    dietary: "Gluten-Free",
  },
  {
    id: 5,
    title: "Seafood Spaghetti Marinara",
    description: "Spaghetti tossed with fresh seafood in a rich tomato sauce",
    image: require("../../assets/images/partial-react-logo.png"),
    price: 26,
    category: "Seafood",
    time: 22,
    rating: 4.9,
    badges: ["Seafood"],
    tag: "Popular",
    tagColor: "#6e2f5c",
    dietary: "Gluten-Free",
  },
];

export default function DigitalMenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Cart counter for each dish
  const [cart, setCart] = useState({}); // {dishId: count}

  const addToCart = (dishId) => {
    setCart((prevCart) => ({
      ...prevCart,
      [dishId]: (prevCart[dishId] || 0) + 1,
    }));
  };

  const filteredDishes = dishes.filter(
    (dish) =>
      (selectedCategory === "All" || dish.category === selectedCategory) &&
      (dish.title.toLowerCase().includes(search.toLowerCase()) ||
        dish.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View
        className="flex-row items-center bg-white px-3 py-2 shadow-2xl"
        style={{ elevation: 3 }}
      >
        <TouchableOpacity>
          <Text style={{ fontSize: 22, color: "#334f3b" }}>‹</Text>
        </TouchableOpacity>
        <Text className="ml-2 text-lg font-semibold text-[#334f3b]">Menu</Text>
      </View>
      <ScrollView
        style={{ backgroundColor: "#fff" }}
        contentContainerStyle={{ paddingBottom: 24, backgroundColor: "#fff" }}
      >
        {/* Search & Filter */}
        <View className="flex-row items-center px-4 mb-3">
          <View className="flex-1 mr-2">
            <View className="flex-row items-center bg-[#f3f4f6] rounded-lg px-3 py-2">
              <Text style={{ fontSize: 18, color: "#b0b0b0", marginRight: 6 }}>
                <EvilIcons name="search" size={24} color="black" />
              </Text>
              <TextInput
                className="flex-1 text-base"
                placeholder="Search dishes..."
                value={search}
                onChangeText={setSearch}
                placeholderTextColor="#b0b0b0"
                style={{
                  paddingVertical: 0,
                  color: "#334f3b",
                  outlineWidth: "none",
                }}
              />
            </View>
          </View>
          <TouchableOpacity className="border border-[#334f3b] rounded-lg px-2 py-2 bg-white">
            <Text className="text-[#334f3b] flex items-center gap-4 w-full font-semibold">
              <Feather name="filter" size={18} color="#334f3b" />
              Filter
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mb-4"
        >
          <View className="flex-row bg-[#f3f4f6] rounded-xl py-2 px-2">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                className={`px-4 py-1 rounded-lg mr-2 ${selectedCategory === cat ? "bg-[#21c24f]" : ""}`}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  className={`font-semibold ${selectedCategory === cat ? "text-white" : "text-[#334f3b]"}`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Dishes */}
        <View className="px-4">
          {filteredDishes.map((dish) => (
            <View
              key={dish.id}
              className="bg-white rounded-2xl shadow-md mb-6"
              style={{ elevation: 3, overflow: "hidden" }}
            >
              {/* Image with overlays */}
              <View className="relative">
                <Image
                  source={dish.image}
                  className="w-full h-40"
                  style={{ resizeMode: "cover", width: "100%", height: 160 }}
                />

                {/* Tag badge */}
                {dish.tag && (
                  <View
                    className="absolute top-2 left-2 px-2 py-0.5 rounded bg-opacity-90"
                    style={{ backgroundColor: dish.tagColor }}
                  >
                    <Text className="text-xs text-white font-bold">
                      {dish.tag}
                    </Text>
                  </View>
                )}

                {/* Dietary badge */}
                {dish.dietary && (
                  <View
                    className="absolute top-2 left-24 px-2 py-0.5 rounded bg-[#fff]"
                    style={{ backgroundColor: "#fff", opacity: 0.95 }}
                  >
                    <Text className="text-xs text-[#334f3b] font-semibold">
                      {dish.dietary}
                    </Text>
                  </View>
                )}

                {/* Rating badge */}
                <View
                  className="absolute top-2 right-2 flex-row items-center bg-white rounded-full px-2 py-0.5"
                  style={{ opacity: 0.95 }}
                >
                  <Text className="text-xs font-bold text-[#fbbf24] mr-1">
                    ★
                  </Text>
                  <Text className="text-xs font-bold text-[#334f3b]">
                    {dish.rating}
                  </Text>
                </View>
              </View>

              {/* Card content */}
              <View className="px-4 pt-5 pb-2">
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="font-semibold text-lg text-[#334f3b]">
                    {dish.title}
                  </Text>
                  <Text className="font-semibold text-[#334f3b] text-lg">
                    ${dish.price}
                  </Text>
                </View>
                <Text className="text-sm text-[#6b7280] mb-2" numberOfLines={2}>
                  {dish.description}
                </Text>

                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center">
                    {dish.badges.map((badge) => (
                      <View
                        key={badge}
                        className="px-2 py-0.5 rounded-xl border mr-2"
                      >
                        <Text className="text-xs text-[#334f3b] font-semibold">
                          {badge}
                        </Text>
                      </View>
                    ))}
                  </View>
                  <Text className="text-xs text-[#6b7280]">
                    {dish.time} min
                  </Text>
                </View>

                {/* Add to Cart button with counter */}
                <TouchableOpacity
                  className="w-full rounded-lg py-3 items-center mb-1 bg-[#21c24f]"
                  onPress={() => addToCart(dish.id)}
                >
                  <Text className="font-semibold text-white text-base">
                    + Add to Cart {cart[dish.id] ? `(${cart[dish.id]})` : ""}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
