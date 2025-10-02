
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const inventoryStats = [
  {
    label: "Total Items",
    value: 6,
    icon: "cube-outline",
    color: "#334f3b",
    bg: "#f3f4f6",
  },
  {
    label: "Critical Items",
    value: 3,
    icon: "alert-circle-outline",
    color: "#ef4444",
    bg: "#fee2e2",
  },
  {
    label: "Low Stock",
    value: 2,
    icon: "trending-down",
    color: "#fbbf24",
    bg: "#fef9c3",
  },
  {
    label: "Total Value",
    value: "$1338",
    icon: "trending-up",
    color: "#21c24f",
    bg: "#dcfce7",
  },
];

const inventoryItems = [
  {
    name: "Atlantic Salmon",
    category: "Seafood",
    stock: "15 lbs",
    updated: "24/09/2024",
  },
  {
    name: "Truffle Oil",
    category: "Pantry",
    stock: "8 bottles",
    updated: "23/09/2024",
  },
  {
    name: "Wagyu Beef",
    category: "Meat",
    stock: "3 lbs",
    updated: "24/09/2024",
  },
  {
    name: "Fresh Pasta",
    category: "Pantry",
    stock: "25 portions",
    updated: "24/09/2024",
  },
  {
    name: "Red Wine",
    category: "Beverages",
    stock: "18 bottles",
    updated: "22/09/2024",
  },
  { name: "Eggs", category: "Dairy", stock: "5 dozen", updated: "24/09/2024" },
];

export default function Inventory() {
  // Chart data for inventory value trend (placeholder, matches screenshot style)
  const inventoryTrendData = {
    labels: ["Jan", "Feb", "Apr", "Jun", "Jul", "Sep"],
    datasets: [
      {
        label: "Inventory Value",
        data: [40000, 50000, 60000, 70000, 75000, 80000],
        fill: true,
        backgroundColor: ctx => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "#e5f9ed");
          gradient.addColorStop(1, "#fff");
          return gradient;
        },
        borderColor: "#334f3b",
        tension: 0.4,
      },
    ],
  };
  const inventoryTrendOptions = {
    plugins: { legend: { display: false } },
    scales: { x: { grid: { display: false } }, y: { grid: { color: "#e5e7eb" } } },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <Text className="text-2xl font-bold text-[#334f3b] mb-1">
        Inventory Tracking
      </Text>
      <Text className="text-base text-[#6b7280] mb-4">
        Monitor stock levels and manage supplies
      </Text>

      {/* Add Item Button */}
      <TouchableOpacity className="w-full rounded-lg py-3 items-center mb-5 bg-[#21c24f] flex-row justify-center">
        <Text className="text-white font-bold text-lg mr-2">+</Text>
        <Text className="text-white font-semibold text-lg">Add Item</Text>
      </TouchableOpacity>

      {/* Stats Cards */}
      <View className="flex-row flex-wrap mb-5">
        {inventoryStats.map((stat, i) => (
          <View key={i} className="w-1/2 p-2">
            <View
              className="bg-white rounded-2xl shadow-md p-5 flex-row items-center"
              style={{ elevation: 2 }}
            >
              <View className="mr-4">
                <Text
                  className={`text-2xl font-bold ${stat.label === "Total Value" ? "text-[#21c24f]" : stat.label === "Critical Items" ? "text-[#ef4444]" : stat.label === "Low Stock" ? "text-[#fbbf24]" : "text-[#334f3b]"}`}
                >
                  {stat.value}
                </Text>
                <Text className="text-xs text-[#334f3b] mt-1">
                  {stat.label}
                </Text>
              </View>
              <View
                className="ml-auto rounded-full p-2"
                style={{ backgroundColor: stat.bg }}
              >
                <MaterialCommunityIcons
                  name={stat.icon}
                  size={24}
                  color={stat.color}
                />
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Filters/Search */}
      <View
        className="bg-white rounded-2xl shadow-md p-4 mb-5 flex-row items-center"
        style={{ elevation: 2 }}
      >
        <View className="flex-1 flex-row items-center bg-[#f3f4f6] rounded-lg px-2 mr-2">
          <Feather name="search" size={18} color="#6b7280" />
          <TextInput
            placeholder=""
            className="flex-1 py-2 px-2 text-[#334f3b] outline-none"
            placeholderTextColor="#6b7280"
          />
        </View>
        <View className="flex-row">
          <TouchableOpacity className="bg-[#f3f4f6] rounded-lg px-4 py-2 mr-2">
            <Text className="text-[#334f3b]">All</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#f3f4f6] rounded-lg px-4 py-2">
            <Text className="text-[#334f3b]">All Status</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Inventory Items Table */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-5"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Inventory Items (6)
        </Text>
        <View className="flex-row border-b border-[#e5e7eb] pb-2 mb-2">
          <Text className="flex-1 font-semibold text-[#334f3b]">Item</Text>
          <Text className="w-24 font-semibold text-[#334f3b]">Category</Text>
          <Text className="w-28 font-semibold text-[#334f3b]">
            Current Stock
          </Text>
        </View>
        {inventoryItems.map((item, i) => (
          <View
            key={i}
            className="flex-row items-start py-2 border-b border-[#f3f4f6]"
          >
            <View className="flex-1">
              <Text className="text-[#334f3b] font-semibold">{item.name}</Text>
              <Text className="text-xs text-[#6b7280]">
                Updated: {item.updated}
              </Text>
            </View>
            <Text className="w-24 text-[#334f3b]">{item.category}</Text>
            <Text className="w-28 text-[#334f3b]">{item.stock}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-8"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Quick Actions
        </Text>
        <View className="flex-row mb-3">
          <TouchableOpacity className="flex-1 bg-[#ef4444] rounded-lg py-3 mr-2 flex-row items-center justify-center">
            <MaterialCommunityIcons
              name="alert-circle-outline"
              size={20}
              color="#fff"
            />
            <Text className="text-white font-semibold ml-2">
              Reorder Critical Items
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-[#21c24f] rounded-lg py-3 ml-2 flex-row items-center justify-center">
            <MaterialCommunityIcons
              name="cube-outline"
              size={20}
              color="#fff"
            />
            <Text className="text-white font-semibold ml-2">
              Generate Report
            </Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row">
          <TouchableOpacity className="flex-1 border border-[#334f3b] rounded-lg py-3 mr-2 flex-row items-center justify-center">
            <Feather name="trending-up" size={20} color="#334f3b" />
            <Text className="text-[#334f3b] font-semibold ml-2">
              View Trends
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 border border-[#6e2f5c] rounded-lg py-3 ml-2 flex-row items-center justify-center">
            <Feather name="edit-3" size={20} color="#6e2f5c" />
            <Text className="text-[#6e2f5c] font-semibold ml-2">
              Bulk Update
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
