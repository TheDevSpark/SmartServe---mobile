import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
export default function OrderTrackingScreen() {
  return (
    <View className="flex-1 bg-white">
      {/* Fixed Header Bar */}
      <View className="flex-row items-center bg-white px-3 py-2 shadow-2xl">
        <TouchableOpacity>
          <Text style={{ fontSize: 22, color: "#334f3b" }}>‹</Text>
        </TouchableOpacity>
        <View className="ml-2">
          <Text className="text-lg font-semibold text-[#334f3b]">
            Order Tracking
          </Text>
          <Text className="text-xs text-[#6b7280]">Order #BV-2024-001234</Text>
        </View>
      </View>
      <ScrollView
        style={{ backgroundColor: "#fff" }}
        contentContainerStyle={{ paddingBottom: 24, backgroundColor: "#fff" }}
      >
        <View className="p-4">
          {/* Status Card */}
          <View
            className="bg-white rounded-2xl shadow-md p-5 mb-4"
            style={{ elevation: 3 }}
          >
            <View className="items-center mb-2">
              <View className="w-12 h-12 rounded-full bg-gradient-to-br from-[#21c24f] to-[#334f3b] items-center justify-center mb-2">
                <MaterialCommunityIcons
                  name="chef-hat"
                  size={32}
                  color="white"
                />
              </View>
              <Text className="text-lg font-semibold text-[#334f3b] mb-1">
                Your Order is Being Prepared
              </Text>
              <Text className="text-xs text-[#6b7280] mb-2">
                Estimated time: 25 minutes
              </Text>
            </View>
            {/* Progress Bar */}
            <View className="w-full h-2 bg-gray-200 rounded-full mb-2">
              <View
                className="h-2 bg-[#21c24f] rounded-full"
                style={{ width: "50%" }}
              />
            </View>
            <View className="flex-row justify-between items-center">
              <Text className="text-xs text-[#21c24f] font-semibold">
                In Progress
              </Text>
              <Text className="text-xs text-[#334f3b]">50% Complete</Text>
            </View>
          </View>

          {/* Timeline Card */}
          <View
            className="bg-white rounded-2xl shadow-md p-5 mb-4"
            style={{ elevation: 2 }}
          >
            <Text className="text-base font-semibold text-[#334f3b] mb-3">
              Order Timeline
            </Text>
            {/* Timeline Steps */}
            <View className="mb-2 flex-row items-center">
              <View className="w-8 h-8 rounded-full bg-[#21c24f] items-center justify-center mr-3">
                <Text style={{ fontSize: 20, color: "white" }}>
                  <MaterialCommunityIcons
                    name="cube-outline"
                    size={26}
                    color="white"
                  />
                </Text>
              </View>
              <Text className="flex-1 text-[#334f3b]">Order Placed</Text>
              <Text className="bg-green-500 px-2 py-0.5 rounded-xl text-xs text-white mr-2">
                2:30 PM
              </Text>
              <Text className="text-[#21c24f]">
                <Feather name="check-circle" size={20} color="#21c24f" />
              </Text>
            </View>
            <View className="mb-2 flex-row items-center">
              <View className="w-8 h-8 rounded-full bg-[#21c24f] items-center justify-center mr-3">
                <Text style={{ fontSize: 20, color: "white" }}>
                  <MaterialCommunityIcons
                    name="chef-hat"
                    size={20}
                    color="white"
                  />
                </Text>
              </View>
              <Text className="flex-1 text-[#334f3b]">Preparing</Text>
              <Text className="bg-green-500 px-2 py-0.5 rounded-xl text-xs text-white mr-2">
                2:30 PM
              </Text>
              <Text className="text-[#21c24f]">
                <Feather name="check-circle" size={20} color="#21c24f" />
              </Text>
            </View>
            <View className="mb-2 flex-row items-center opacity-60">
              <View className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center mr-3">
                <Text style={{ fontSize: 20, color: "#6b7280" }}>
                  <MaterialCommunityIcons
                    name="check-circle-outline"
                    size={20}
                    color="gray"
                  />
                </Text>
              </View>
              <Text className="flex-1 text-[#334f3b]">Ready for Pickup</Text>
              <Text className="bg-white border px-2 py-0.5 rounded-xl text-xs text-gray-900 mr-2">
                Est. 2:55 PM
              </Text>
            </View>
            <View className="flex-row items-center opacity-60">
              <View className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center mr-3">
                <Text style={{ fontSize: 20, color: "#6b7280" }}>
                  {" "}
                  <MaterialCommunityIcons
                    name="truck-delivery-outline"
                    size={20}
                    color="gray"
                  />
                </Text>
              </View>
              <Text className="flex-1 text-[#334f3b]">Delivered</Text>
              <Text className="bg-white border px-2 py-0.5 rounded-xl text-xs text-gray-900 mr-2">
                Est. 2:55 PM
              </Text>
            </View>
          </View>

          {/* Order Details Card */}
          <View
            className="bg-white rounded-2xl shadow-md p-5 mb-4"
            style={{ elevation: 2 }}
          >
            <Text className="text-base font-semibold text-[#334f3b] mb-3">
              Order Details
            </Text>
            {/* Items */}
            <View className="mb-2">
              <Text className="text-[#334f3b] font-semibold">
                Grilled Atlantic Salmon{" "}
                <Text className="font-normal">$28.00</Text>
              </Text>
              <Text className="text-xs text-[#6b7280]">Quantity: 1</Text>
              <View className="flex-row mt-1 mb-2">
                <Text className="bg-[#e5e7eb] px-2 py-0.5 rounded text-xs text-[#334f3b] mr-2">
                  No vegetables
                </Text>
                <Text className="bg-[#e5e7eb] px-2 py-0.5 rounded text-xs text-[#334f3b]">
                  Extra lemon
                </Text>
              </View>
            </View>
            <View className="mb-2">
              <Text className="text-[#334f3b] font-semibold">
                Truffle Pasta Primavera{" "}
                <Text className="font-normal">$48.00</Text>
              </Text>
              <Text className="text-xs text-[#6b7280]">Quantity: 2</Text>
            </View>
            <View className="mb-2">
              <Text className="text-[#334f3b] font-semibold">
                Chocolate Lava Cake <Text className="font-normal">$12.00</Text>
              </Text>
              <Text className="text-xs text-[#6b7280]">Quantity: 1</Text>
              <View className="flex-row mt-1 mb-2">
                <Text className="bg-[#e5e7eb] px-2 py-0.5 rounded text-xs text-[#334f3b]">
                  Extra ice cream
                </Text>
              </View>
            </View>
            <View className="border-t border-gray-200 mt-2 pt-2 flex-row justify-between">
              <Text className="font-semibold text-[#334f3b]">Total</Text>
              <Text className="font-semibold text-[#334f3b]">$88.00</Text>
            </View>
          </View>

          {/* Live Updates Card */}
          <View
            className="bg-[#e6f9ed] rounded-2xl shadow-sm p-5 mb-4"
            style={{ elevation: 1 }}
          >
            <Text className="text-[#21c24f] font-semibold mb-2">
              ● Live Updates
            </Text>
            <Text className="text-[#334f3b] mb-1">
              • Chef is preparing your Grilled Atlantic Salmon
            </Text>
            <Text className="text-[#334f3b] mb-1">
              • Truffle Pasta Primavera is next in queue
            </Text>
            <Text className="text-[#334f3b]">
              • Dessert will be prepared fresh when mains are ready
            </Text>
          </View>

          {/* Action Buttons */}
          <View className="flex-row mb-4">
            <TouchableOpacity className="flex-1 rounded-lg py-3 items-center border border-[#334f3b] mr-2 bg-white">
              <Text className="font-semibold text-[#334f3b]">
                Contact Restaurant
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 rounded-lg py-3 items-center bg-[#21c24f] ml-2">
              <Text className="font-semibold text-white">Modify Order</Text>
            </TouchableOpacity>
          </View>

          {/* Delivery Info Card */}
          <View
            className="bg-white rounded-2xl shadow-md p-5 mb-4"
            style={{ elevation: 2 }}
          >
            <Text className="text-base font-semibold text-[#334f3b] mb-2">
              Delivery Information
            </Text>
            <Text className="text-xs text-[#6b7280] mb-1">
              Delivery Address
            </Text>
            <Text className="text-[#334f3b] mb-2">
              123 Main Street, Downtown, City 12345
            </Text>
            <Text className="text-xs text-[#6b7280] mb-1">
              Special Instructions
            </Text>
            <Text className="text-[#334f3b] mb-2">
              Leave at door, ring doorbell
            </Text>
            <Text className="text-xs text-[#6b7280] mb-1">Phone Number</Text>
            <Text className="text-[#334f3b]">(555) 123-4567</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
