import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { Feather } from "@expo/vector-icons";

const statusList = [
  { label: "Pending", color: "#6e2f5c" },
  { label: "Preparing", color: "#334f3b" },
  { label: "Ready", color: "#21c24f" },
  { label: "Served", color: "#21c24f" },
  { label: "Cancelled", color: "#e53935" },
];

const orders = [
  {
    id: "BV-001234",
    table: 5,
    customer: "John Smith",
    items: "Grilled Salmon, Truffle Pasta x2, Wine",
    status: "Preparing",
  },
  {
    id: "BV-001235",
    table: 12,
    customer: "Sarah Johnson",
    items: "Wagyu Steak, Dessert",
    status: "Pending",
  },
  {
    id: "BV-001236",
    table: 8,
    customer: "Mike Wilson",
    items: "Mediterranean Mezze x2, Beverages",
    status: "Ready",
  },
  {
    id: "BV-001237",
    table: 3,
    customer: "Emma Brown",
    items: "Duck Breast, Chocolate Cake, Coffee",
    status: "Served",
  },
  {
    id: "BV-001238",
    table: 15,
    customer: "David Lee",
    items: "Salmon, Pasta, Appetizer x2",
    status: "Cancelled",
  },
];

export default function Order() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Orders");

  // Count for each status
  const filterOptions = ["All Orders", ...statusList.map((s) => s.label)];
  const statusCounts = statusList.map((s) => ({
    ...s,
    count: orders.filter((o) => o.status === s.label).length || 1,
  }));

  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <Text className="text-2xl font-bold text-[#334f3b] mb-1">
        Orders Management
      </Text>
      <Text className="text-base text-[#6b7280] mb-4">
        Track and manage all restaurant orders
      </Text>

      {/* Search & Filters */}
      <View
        className="flex-row items-center bg-white rounded-2xl px-4 py-3 mb-6 shadow-md"
        style={{ elevation: 2 }}
      >
        <Feather name="search" size={20} color="#6b7280" />
        <TextInput
          className="flex-1 ml-2 text-base"
          placeholder="Search by order, table, customer..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#b0b0b0"
        />
      </View>
      {/* Search & Filters */}
      <View
        className="flex-row items-center mb-6 px-1"
        style={{ zIndex: 2000 }}
      >
        <View
          className="border border-[#e5e7eb] rounded-lg ml-2 bg-white"
          style={{ minWidth: 140, zIndex: 3000 }}
        >
          <DropDownPicker
            open={open}
            value={filter}
            items={filterOptions.map((opt) => ({ label: opt, value: opt }))}
            setOpen={setOpen}
            setValue={setFilter}
            setItems={() => {}}
            style={{ borderColor: "#e5e7eb", backgroundColor: "#fff" }}
            textStyle={{ color: "#334f3b", fontWeight: "bold" }}
            dropDownContainerStyle={{
              borderColor: "#e5e7eb",
              backgroundColor: "#fff",
              zIndex: 4000,
              elevation: 4000, // Android ke liye
            }}
            listItemLabelStyle={{ color: "#334f3b" }}
            placeholder="All Orders"
            showTickIcon={false}
            arrowIconStyle={{ tintColor: "#334f3b" }}
            selectedItemLabelStyle={{ color: "#21c24f", fontWeight: "bold" }}
            labelStyle={{ color: "#334f3b", fontWeight: "bold" }}
            maxHeight={180}
            zIndex={3000}
            zIndexInverse={1000}
          />
        </View>
        <TouchableOpacity className="flex-row items-center border border-[#334f3b] rounded-lg px-3 py-2 ml-2 bg-white">
          <Feather name="filter" size={18} color="#334f3b" />
          <Text className="text-[#334f3b] font-semibold ml-2">
            More Filters
          </Text>
        </TouchableOpacity>
      </View>

      {/* Status Summary Cards */}
      <View className="flex-row justify-between mb-6" style={{ zIndex: 1000 }}>
        {statusCounts.map((s, i) => (
          <View
            key={s.label}
            className="flex-1 bg-white rounded-2xl shadow p-4 mx-1 items-center"
            style={{ elevation: 1 }}
          >
            <Text className="text-xl font-bold" style={{ color: s.color }}>
              {s.count}
            </Text>
            <Text className="text-xs text-[#334f3b] mt-1">{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Status Summary Cards */}
      <View className="flex-row justify-between mb-6">
        {statusCounts.map((s, i) => (
          <View
            key={s.label}
            className="flex-1 bg-white rounded-2xl shadow p-4 mx-1 items-center"
            style={{ elevation: 1 }}
          >
            <Text className="text-xl font-bold" style={{ color: s.color }}>
              {s.count}
            </Text>
            <Text className="text-xs text-[#334f3b] mt-1">{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Orders Table */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-8 overflow-x-auto"
        style={{ elevation: 2, minWidth: 320 }}
      >
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-base font-semibold text-[#334f3b]">
            Orders ({orders.length})
          </Text>
          <TouchableOpacity className="bg-[#21c24f] px-4 py-2 rounded-lg">
            <Text className="text-white font-semibold">Refresh</Text>
          </TouchableOpacity>
        </View>
        {/* Table Header */}
        <View className="flex-row border-b border-[#e5e7eb] pb-2 mb-2">
          <Text className="flex-1 font-semibold text-[#6b7280]">Order ID</Text>
          <Text className="w-12 font-semibold text-[#6b7280]">Table</Text>
          <Text className="flex-1 font-semibold text-[#6b7280]">Customer</Text>
          <Text className="flex-2 font-semibold text-[#6b7280]">Items</Text>
        </View>
        {/* Table Rows */}
        {orders.map((o, i) => (
          <View
            key={o.id}
            className="flex-row items-center py-2 border-b border-[#f3f4f6] last:border-b-0"
          >
            <Text className="flex-1 whitespace-nowrap text-[#334f3b]">
              {o.id}
            </Text>
            <Text className="w-12 whitespace-nowrap text-[#334f3b]">
              {o.table}
            </Text>
            <Text className="flex-1 whitespace-nowrap text-[#334f3b]">
              {o.customer}
            </Text>
            <Text className="flex-2 whitespace-nowrap text-[#6b7280]">
              {o.items}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
