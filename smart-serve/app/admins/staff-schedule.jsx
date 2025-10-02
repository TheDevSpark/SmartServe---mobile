import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

const staff = [
  { name: "Alice Johnson", role: "Server", color: "#21c24f" },
  { name: "Bob Smith", role: "Server", color: "#334f3b" },
  { name: "Carol Wilson", role: "Server", color: "#6e2f5c" },
  { name: "David Brown", role: "Bartender", color: "#fbbf24" },
  { name: "Emma Davis", role: "Host", color: "#a78bfa" },
  { name: "Frank Miller", role: "Chef", color: "#ef4444" },
  { name: "Grace Lee", role: "Chef", color: "#38bdf8" },
  { name: "Henry Taylor", role: "Manager", color: "#334155" },
];

const weekDays = [
  { day: "Mon", date: 29 },
  { day: "Tue", date: 30 },
  { day: "Wed", date: 1 },
  { day: "Thu", date: 2 },
  { day: "Fri", date: 3 },
  { day: "Sat", date: 4 },
  { day: "Sun", date: 5 },
];

export default function StaffSchedule() {
  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <Text className="text-2xl font-bold text-[#334f3b] mb-1">
        Staff Scheduling
      </Text>
      <Text className="text-base text-[#6b7280] mb-4">
        Manage employee schedules and shifts
      </Text>

      {/* Add Shift Button */}
      <TouchableOpacity className="w-full rounded-lg py-3 items-center mb-5 bg-[#21c24f] flex-row justify-center">
        <Text className="text-white font-bold text-lg mr-2">+</Text>
        <Text className="text-white font-semibold text-lg">Add Shift</Text>
      </TouchableOpacity>

      {/* Week Navigation Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-5 flex flex-col gap-3 items-center justify-between"
        style={{ elevation: 2 }}
      >
        <View className="">
          <View className="flex items-center">
            <Text className="text-lg font-semibold text-[#334f3b]">
              September 29 - October 5, 2025
            </Text>
            <Text className="text-xs text-[#6b7280]">Week Schedule</Text>
          </View>
        </View>
        <View className="flex flex-row space-x-3">
          <TouchableOpacity className="border border-[#334f3b] rounded-lg px-4 py-2 flex-row items-center">
            <Feather name="chevron-left" size={18} color="#334f3b" />
            <Text className="text-[#334f3b] font-semibold ml-1">
              Previous Week
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="border border-[#334f3b] rounded-lg px-4 py-2 flex-row items-center">
            <Text className="text-[#334f3b] font-semibold mr-1">Next Week</Text>
            <Feather name="chevron-right" size={18} color="#334f3b" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Staff Members Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-5"
        style={{ elevation: 2 }}
      >
        <View className="flex-row items-center mb-3">
          <MaterialCommunityIcons
            name="account-group"
            size={20}
            color="#334f3b"
          />
          <Text className="ml-2 text-base font-semibold text-[#334f3b]">
            Staff Members (8)
          </Text>
        </View>
        <View className="flex-row flex-wrap">
          {staff.map((member, i) => (
            <View key={i} className="w-1/2 flex-row items-center mb-3">
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: member.color,
                  marginRight: 8,
                }}
              />
              <View>
                <Text className="text-[#334f3b] font-semibold">
                  {member.name}
                </Text>
                <Text className="text-xs" style={{ color: member.color }}>
                  {member.role}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Weekly Schedule Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-5"
        style={{ elevation: 2 }}
      >
        <View className="flex-row items-center mb-3">
          <Feather name="calendar" size={20} color="#334f3b" />
          <Text className="ml-2 text-base font-semibold text-[#334f3b]">
            Weekly Schedule
          </Text>
        </View>
        <View className="flex-row">
          {weekDays.map((d, i) => (
            <View key={i} className="flex-1 items-center">
              <View className="bg-[#334f3b] w-full rounded-t-lg py-2 items-center mb-2">
                <Text className="text-white font-semibold text-sm">
                  {d.day}
                </Text>
                <Text className="text-white text-xs">{d.date}</Text>
              </View>
              <View className="flex-1 w-full items-center py-6">
                <Text className="text-[#6b7280]">No shifts</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Stats Cards Row */}
      <View className="flex-row mb-8">
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 mr-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-2xl font-bold text-[#334f3b]">0</Text>
          <Text className="text-xs text-[#334f3b] mt-1">Today's Shifts</Text>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 mx-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-2xl font-bold text-[#21c24f]">3</Text>
          <Text className="text-xs text-[#334f3b] mt-1">Servers</Text>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 mx-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-2xl font-bold text-[#6e2f5c]">2</Text>
          <Text className="text-xs text-[#334f3b] mt-1">Chefs</Text>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 ml-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-2xl font-bold text-[#334f3b]">40</Text>
          <Text className="text-xs text-[#334f3b] mt-1">Hours/Week</Text>
        </View>
      </View>
    </ScrollView>
  );
}
