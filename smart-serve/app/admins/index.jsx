import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import {
  MaterialCommunityIcons,
  Feather,
  FontAwesome5,
} from "@expo/vector-icons";
import { BarChart, PieChart } from "react-native-chart-kit";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { router } from "expo-router";
const screenWidth = Dimensions.get("window").width;

const barData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      data: [9000, 14000, 17000, 19000, 22000, 26000, 21000],
    },
  ],
};

const pieData = [
  {
    name: "Completed",
    count: 145,
    color: "#21c24f",
    legendFontColor: "#334f3b",
    legendFontSize: 14,
  },
  {
    name: "In Progress",
    count: 23,
    color: "#334f3b",
    legendFontColor: "#334f3b",
    legendFontSize: 14,
  },
  {
    name: "Pending",
    count: 12,
    color: "#6e2f5c",
    legendFontColor: "#334f3b",
    legendFontSize: 14,
  },
  {
    name: "Cancelled",
    count: 5,
    color: "#e53935",
    legendFontColor: "#334f3b",
    legendFontSize: 14,
  },
];

export default function Dashboard() {
  Chart.register(
    BarElement,
    CategoryScale,
    LinearScale,
    ArcElement,
    Tooltip,
    Legend
  );
  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <Text className="text-2xl font-bold text-[#334f3b] mb-1">
        Restaurant Dashboard
      </Text>
      <Text className="text-base text-[#6b7280] mb-4">
        Thursday, October 2, 2025
      </Text>
      <View className="flex-row mb-4">
        <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-[#21c24f] rounded-lg py-3 mr-2">
          <Feather name="calendar" size={20} color="white" />
          <Text className="text-white font-semibold ml-2">
            Today's Schedule
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 flex-row items-center justify-center border border-[#334f3b] rounded-lg py-3 ml-2 bg-white">
          <Feather name="download" size={20} color="#334f3b" />
          <Text className="text-[#334f3b] font-semibold ml-2">
            Export Report
          </Text>
        </TouchableOpacity>
      </View>

      {/* Today's Reservations Card */}

      {/* Quick Actions Card */}
      {/* Stats Cards Row 1 */}
      <View className="flex-row mb-4">
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 mr-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-[#6b7280] mb-1">Today's Revenue</Text>
          <View className="flex-row items-center mb-1">
            <Text className="text-2xl font-bold text-[#334f3b] mr-2">
              $8,247
            </Text>
            <FontAwesome5
              name="dollar-sign"
              size={22}
              color="#21c24f"
              style={{
                backgroundColor: "#e6f9ed",
                borderRadius: 16,
                padding: 4,
              }}
            />
          </View>
          <View className="flex-row items-center">
            <Feather name="trending-up" size={16} color="#21c24f" />
            <Text className="text-xs text-[#21c24f] ml-1">+12.5%</Text>
          </View>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 ml-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-[#6b7280] mb-1">Orders Today</Text>
          <View className="flex-row items-center mb-1">
            <Text className="text-2xl font-bold text-[#334f3b] mr-2">143</Text>
            <MaterialCommunityIcons
              name="chef-hat"
              size={22}
              color="#21c24f"
              style={{
                backgroundColor: "#e6f9ed",
                borderRadius: 16,
                padding: 4,
              }}
            />
          </View>
          <View className="flex-row items-center">
            <Feather name="trending-up" size={16} color="#21c24f" />
            <Text className="text-xs text-[#21c24f] ml-1">+8.2%</Text>
          </View>
        </View>
      </View>

      {/* Stats Cards Row 2 */}
      <View className="flex-row mb-4">
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 mr-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-[#6b7280] mb-1">Active Tables</Text>
          <View className="flex-row items-center mb-1">
            <Text className="text-2xl font-bold text-[#334f3b] mr-2">
              18/24
            </Text>
            <MaterialCommunityIcons
              name="account-group"
              size={22}
              color="#6e2f5c"
              style={{
                backgroundColor: "#f3e6f9",
                borderRadius: 16,
                padding: 4,
              }}
            />
          </View>
          <Text className="text-xs text-[#6b7280]">75% occupied</Text>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-5 ml-2 items-center"
          style={{ elevation: 2 }}
        >
          <Text className="text-[#6b7280] mb-1">Avg Wait Time</Text>
          <View className="flex-row items-center mb-1">
            <Text className="text-2xl font-bold text-[#334f3b] mr-2">
              12 min
            </Text>
            <Feather
              name="clock"
              size={22}
              color="#334f3b"
              style={{
                backgroundColor: "#f3f4f6",
                borderRadius: 16,
                padding: 4,
              }}
            />
          </View>
          <Text className="text-xs text-[#21c24f]">↓ -3 min</Text>
        </View>
      </View>

      {/* Bar Chart Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Weekly Revenue & Orders
        </Text>
        <BarChart
          data={barData}
          width={screenWidth - 48}
          height={180}
          yAxisLabel="$"
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(51, 79, 59, ${opacity})`,
            labelColor: () => "#334f3b",
            style: { borderRadius: 16 },
            propsForBackgroundLines: { stroke: "#e5e7eb" },
          }}
          style={{ borderRadius: 16 }}
          fromZero
          showBarTops={false}
        />
      </View>

      {/* Pie Chart Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Order Status
        </Text>
        <PieChart
          data={pieData.map((d) => ({
            ...d,
            population: d.count,
          }))}
          width={screenWidth - 48}
          height={200}
          chartConfig={{
            color: () => `#334f3b`,
            labelColor: () => "#334f3b",
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft={"0"}
          absolute
        />
        <View className="mt-4">
          {pieData.map((d) => (
            <View key={d.name} className="flex-row items-center mb-1">
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: d.color,
                  marginRight: 8,
                }}
              />
              <Text className="text-[#334f3b] flex-1">{d.name}</Text>
              <Text className="text-[#334f3b] font-semibold">{d.count}</Text>
            </View>
          ))}
        </View>
      </View>
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2, minWidth: 320 }}
      >
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-base font-semibold text-[#334f3b]">
            Today's Reservations
          </Text>
          <Text className="bg-[#21c24f] text-white text-xs px-3 py-1 rounded-full font-semibold">
            5 active
          </Text>
        </View>
        {[
          {
            table: 5,
            name: "Johnson",
            guests: 4,
            time: "7:00 PM",
            status: "confirmed",
          },
          {
            table: 12,
            name: "Smith",
            guests: 2,
            time: "7:30 PM",
            status: "seated",
          },
          {
            table: 8,
            name: "Wilson",
            guests: 6,
            time: "8:00 PM",
            status: "confirmed",
          },
          {
            table: 3,
            name: "Brown",
            guests: 2,
            time: "8:30 PM",
            status: "pending",
          },
          {
            table: 15,
            name: "Davis",
            guests: 8,
            time: "9:00 PM",
            status: "confirmed",
          },
        ].map((r, i) => (
          <View key={i} className="flex-row items-center mb-3">
            <View className="w-8 h-8 rounded-full bg-[#334f3b] items-center justify-center mr-3">
              <Text className="text-white font-bold text-base text-center">
                {r.table}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-[#334f3b] font-semibold">{r.name}</Text>
              <Text className="text-xs text-[#6b7280]">
                {r.guests} guests • {r.time}
              </Text>
            </View>
            <View>
              {r.status === "confirmed" && (
                <Text className="bg-[#f3f4f6] text-[#334f3b] text-xs px-3 py-1 rounded-full font-semibold">
                  confirmed
                </Text>
              )}
              {r.status === "seated" && (
                <Text className="bg-[#21c24f] text-white text-xs px-3 py-1 rounded-full font-semibold">
                  seated
                </Text>
              )}
              {r.status === "pending" && (
                <Text className="bg-[#f3e6f9] text-[#6e2f5c] text-xs px-3 py-1 rounded-full font-semibold">
                  pending
                </Text>
              )}
            </View>
          </View>
        ))}
      </View>

      {/* Recent Orders Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2, minWidth: 320 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Recent Orders
        </Text>
        {[
          {
            id: "BV-001",
            table: 5,
            items: "Salmon, Pasta x2",
            price: 76,
            time: "2:45 PM",
            status: "preparing",
          },
          {
            id: "BV-002",
            table: 12,
            items: "Steak, Wine",
            price: 58,
            time: "2:50 PM",
            status: "ready",
          },
          {
            id: "BV-003",
            table: 8,
            items: "Mezze Platter x2",
            price: 36,
            time: "2:55 PM",
            status: "served",
          },
          {
            id: "BV-004",
            table: 3,
            items: "Duck, Dessert",
            price: 44,
            time: "3:00 PM",
            status: "preparing",
          },
        ].map((o, i) => (
          <View key={i} className="flex-row items-center mb-3">
            <View className="flex-1">
              <Text className="text-[#334f3b] font-semibold">
                {o.id}{" "}
                <Text className="text-xs font-normal">Table {o.table}</Text>
              </Text>
              <Text className="text-xs text-[#6b7280]">{o.items}</Text>
              <Text className="text-xs text-[#6b7280]">{o.time}</Text>
            </View>
            <Text className="text-[#334f3b] font-semibold mr-2">
              ${o.price}
            </Text>
            {o.status === "preparing" && (
              <Text className="bg-[#f3f4f6] text-[#334f3b] text-xs px-3 py-1 rounded-full font-semibold">
                preparing
              </Text>
            )}
            {o.status === "ready" && (
              <Text className="bg-[#f3e6f9] text-[#6e2f5c] text-xs px-3 py-1 rounded-full font-semibold">
                ready
              </Text>
            )}
            {o.status === "served" && (
              <Text className="bg-[#21c24f] text-white text-xs px-3 py-1 rounded-full font-semibold">
                served
              </Text>
            )}
          </View>
        ))}
      </View>
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-8"
        style={{ elevation: 2, minWidth: 320 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Quick Actions
        </Text>
        <View className="flex-row mb-2">
          <TouchableOpacity onPress={() => router.push('/admins/order')} className="flex-1 flex-row items-center justify-center bg-gradient-to-r from-[#334f3b] to-[#21c24f] rounded-lg py-3 mr-2">
            <MaterialCommunityIcons
              name="table-chair"
              size={20}
              color="white"
            />
            <Text className="text-white font-semibold ml-2">Manage Tables</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/admins/inventory')} className="flex-1 flex-row items-center justify-center bg-gradient-to-r from-[#21c24f] to-[#6e2f5c] rounded-lg py-3 ml-2">
            <MaterialCommunityIcons name="chef-hat" size={20} color="white" />
            <Text className="text-white font-semibold ml-2">
              Kitchen Display
            </Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row">
          <TouchableOpacity onPress={() => router.push('/admins/staff-schedule')} className="flex-1 flex-row items-center justify-center border border-[#334f3b] rounded-lg py-3 mr-2 bg-white">
            <Feather name="calendar" size={20} color="#334f3b" />
            <Text className="text-[#334f3b] font-semibold ml-2">
              Staff Schedule
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/admins/analytics')} className="flex-1 flex-row items-center justify-center border border-[#6e2f5c] rounded-lg py-3 ml-2 bg-white">
            <MaterialCommunityIcons
              name="star-outline"
              size={20}
              color="#6e2f5c"
            />
            <Text className="text-[#6e2f5c] font-semibold ml-2">
              View Reviews
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
