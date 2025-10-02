import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

const tables = [
  { id: 1, name: "Window", capacity: 2, status: "available" },
  { id: 2, name: "Garden View", capacity: 4, status: "available" },
  { id: 3, name: "Private Booth", capacity: 6, status: "unavailable" },
  { id: 4, name: "Bar Counter", capacity: 2, status: "available" },
  { id: 5, name: "Family", capacity: 8, status: "available" },
];

export default function TableSelectionScreen({ route }) {
  const [selectedTable, setSelectedTable] = useState(null);
  const router = useRouter();
  // Get previous reservation details from route.params
  const { date, time, partySize } = route?.params || {};

  return (
    <ScrollView
      className="flex-1 bg-[#f8fafc] py-6"
      contentContainerStyle={{ alignItems: "center" }}
    >
      {/* Heading & Stepper */}
      <View className="w-full max-w-md flex-row items-center mb-4 px-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginRight: 8 }}
        >
          <Text style={{ color: "#334f3b", fontSize: 22 }}>{"‹"}</Text>
        </TouchableOpacity>
        <Text className="text-2xl font-medium text-[#334f3b]">
          Make a Reservation
        </Text>
      </View>
      <View className="w-full max-w-md flex-row items-center mb-6 px-4">
        <View className="flex-row items-center flex-1">
          <View className="w-7 h-7 rounded-full bg-[#21c24f] items-center justify-center flex">
            <Text className="text-white font-bold">1</Text>
          </View>
          <View className="flex-1 h-1 bg-[#21c24f] mx-2" />
          <View className="w-7 h-7 rounded-full bg-[#21c24f] items-center justify-center flex">
            <Text className="text-white font-bold">2</Text>
          </View>
          <View className="flex-1 h-1 bg-gray-200 mx-2" />
          <View className="w-7 h-7 rounded-full bg-gray-200 items-center justify-center flex">
            <Text className="text-[#334f3b] font-bold">3</Text>
          </View>
        </View>
      </View>
      {/* Card */}
      <View className="w-full max-w-md px-4">
        <View
          className="w-full bg-white rounded-2xl shadow-lg p-6 mb-8"
          style={{ elevation: 4 }}
        >
          <View className="flex-row items-center mb-4">
            <Text style={{ color: "#334f3b", fontSize: 20, marginRight: 8 }}>
              👤
            </Text>
            <Text className="font-semibold text-[#334f3b]">
              Choose Your Table
            </Text>
          </View>
          <View className="grid grid-cols-1 w-full justify-between">
            {tables.map((table) => (
              <TouchableOpacity
                key={table.id}
                className={`w-full mb-4 border rounded-2xl p-4 ${selectedTable === table.id ? "border-[#21c24f]" : "border-[#e5e7eb]"} ${table.status === "unavailable" ? "opacity-50" : ""}`}
                disabled={table.status === "unavailable"}
                onPress={() => setSelectedTable(table.id)}
                activeOpacity={table.status === "unavailable" ? 1 : 0.7}
              >
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="font-semibold text-[#334f3b]">
                    Table {table.id}
                  </Text>
                  <View
                    className={`px-2 py-0.5 rounded-full ${table.status === "available" ? "bg-[#21c24f]" : "bg-gray-400"}`}
                  >
                    <Text className="text-xs text-white font-bold">
                      {table.status === "available"
                        ? "Available"
                        : "Unavailable"}
                    </Text>
                  </View>
                </View>
                <Text className="text-xs text-[#334f3b] mb-1">
                  {table.name}
                </Text>
                <Text className="text-xs text-[#334f3b]">
                  Up to {table.capacity} guests
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            className={`w-full rounded-lg py-3 items-center mt-2 ${selectedTable ? "bg-[#21c24f]" : "bg-gray-300"}`}
            activeOpacity={selectedTable ? 0.7 : 1}
            disabled={!selectedTable}
            onPress={() => {
              if (selectedTable) {
                router.push({
                  pathname: "/reservation/reservation-confirmed",
                  params: {
                    date,
                    time,
                    partySize,
                    table: selectedTable,
                  },
                });
              }
            }}
          >
            <Text className="font-semibold text-white">
              Confirm Reservation
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
