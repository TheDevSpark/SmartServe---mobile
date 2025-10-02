import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function ReservationConfirmedScreen() {
  const router = useRouter();
  // Get reservation details from search params (expo-router)
  const { date, time, partySize, table } = useLocalSearchParams();

  return (
    <ScrollView
      className="flex-1 bg-[#f8fafc] py-6"
      contentContainerStyle={{ alignItems: "center" }}
    >
      {/* Heading & Stepper */}
      <View className="w-full max-w-md flex-row items-center mb-4 px-4">
        <TouchableOpacity
          onPress={() => router.back()}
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
            <Text className="text-white font-bold">✓</Text>
          </View>
          <View className="flex-1 h-1 bg-[#21c24f] mx-2" />
          <View className="w-7 h-7 rounded-full bg-[#21c24f] items-center justify-center flex">
            <Text className="text-white font-bold">✓</Text>
          </View>
          <View className="flex-1 h-1 bg-[#21c24f] mx-2" />
          <View className="w-7 h-7 rounded-full bg-[#21c24f] items-center justify-center flex">
            <Text className="text-white font-bold">3</Text>
          </View>
        </View>
      </View>
      {/* Card */}
      <View className="w-full max-w-md px-4">
        <View
          className="w-full bg-white rounded-2xl shadow-lg p-6 mb-8 items-center"
          style={{ elevation: 4 }}
        >
          <View className="w-16 h-16 rounded-full bg-[#21c24f] items-center justify-center mb-4">
            <Text style={{ color: "white", fontSize: 36 }}>✓</Text>
          </View>
          <Text className="text-xl font-semibold text-[#334f3b] mb-4">
            Reservation Confirmed!
          </Text>
          <View className="bg-[#f3f4f6] rounded-xl px-4 py-3 mb-4 w-full">
            <View className="flex-row justify-between mb-1">
              <Text className="text-[#334f3b]">Date:</Text>
              <Text className="font-semibold text-[#334f3b]">
                {date || "-"}
              </Text>
            </View>
            <View className="flex-row justify-between mb-1">
              <Text className="text-[#334f3b]">Time:</Text>
              <Text className="font-semibold text-[#334f3b]">
                {time || "-"}
              </Text>
            </View>
            <View className="flex-row justify-between mb-1">
              <Text className="text-[#334f3b]">Party Size:</Text>
              <Text className="font-semibold text-[#334f3b]">
                {partySize
                  ? `${partySize} ${partySize === 1 ? "person" : "people"}`
                  : "-"}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-[#334f3b]">Table:</Text>
              <Text className="font-semibold text-[#334f3b]">
                {table ? `Table ${table}` : "-"}
              </Text>
            </View>
          </View>
          <Text className="text-[#334f3b] text-center mb-4">
            We've sent a confirmation to your email. See you soon!
          </Text>
          <TouchableOpacity
            className="w-full rounded-lg py-3 items-center mb-3 bg-[#21c24f]"
            onPress={() => router.push("/tabs")}
          >
            <Text className="font-semibold text-white">Back to Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="w-full rounded-lg py-3 items-center border border-[#334f3b]"
            onPress={() => router.push("/reservation")}
          >
            <Text className="font-semibold text-[#334f3b]">
              Make Another Reservation
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
