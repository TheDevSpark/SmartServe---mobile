import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

const stats = [
  {
    label: "Monthly Revenue",
    value: "$74,000",
    icon: "currency-usd",
    iconBg: "#e5f9ed",
    iconColor: "#21c24f",
    change: "+8.8%",
    changeColor: "#21c24f",
    sub: "vs last month",
  },
  {
    label: "Total Orders",
    value: 525,
    icon: "calendar",
    iconBg: "#e5f6f9",
    iconColor: "#334f3b",
    change: "+5.2%",
    changeColor: "#21c24f",
    sub: "vs last month",
  },
  {
    label: "Unique Customers",
    value: 460,
    icon: "account-group",
    iconBg: "#f3e5f9",
    iconColor: "#6e2f5c",
    change: "+3.5%",
    changeColor: "#21c24f",
    sub: "vs last month",
  },
  {
    label: "Avg. Order Value",
    value: "$141",
    icon: "star-outline",
    iconBg: "#f9fbe5",
    iconColor: "#334f3b",
    change: "+2.1%",
    changeColor: "#21c24f",
    sub: "vs last month",
  },
];

// Chart data (placeholder)
const revenueOrdersData = {
  labels: ["Jan", "Feb", "Apr", "Jun", "Jul", "Sep"],
  datasets: [
    {
      label: "Revenue",
      data: [45000, 52000, 60000, 70000, 75000, 80000],
      fill: true,
      backgroundColor: (ctx) => {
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
const revenueOrdersOptions = {
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: "#e5e7eb" } },
  },
  responsive: true,
  maintainAspectRatio: false,
};

const customerSegmentsData = {
  labels: ["Regular Customers", "First Time", "VIP Members", "Corporate"],
  datasets: [
    {
      data: [45, 30, 15, 10],
      backgroundColor: ["#21c24f", "#334f3b", "#6e2f5c", "#fbbf24"],
      borderWidth: 0,
    },
  ],
};

const dailyOrderData = {
  labels: ["1 PM", "4 PM", "7 PM", "10 PM"],
  datasets: [
    {
      label: "Orders",
      data: [15, 70, 95, 80],
      backgroundColor: "#21c24f",
      borderRadius: 6,
    },
  ],
};

const weekComparisonData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      label: "This Week",
      data: [1200, 1400, 1600, 1800, 2100, 2500, 2200],
      borderColor: "#334f3b",
      backgroundColor: "rgba(51,79,59,0.1)",
      fill: false,
      tension: 0.4,
    },
    {
      label: "Last Week",
      data: [1000, 1200, 1400, 1600, 1900, 2200, 2000],
      borderColor: "#9ca3af",
      borderDash: [5, 5],
      fill: false,
      tension: 0.4,
    },
  ],
};

export default function Analytics() {
  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <Text className="text-2xl font-bold text-[#334f3b] mb-1">
        Analytics & Reports
      </Text>
      <Text className="text-base text-[#6b7280] mb-4">
        Comprehensive insights into restaurant performance
      </Text>

      {/* Filter & Export */}
      <View className="flex-row mb-4">
        <TouchableOpacity className="bg-[#f3f4f6] rounded-lg px-4 py-2 mr-2">
          <Text className="text-[#334f3b]">Last 30 Days</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-[#21c24f] rounded-lg px-4 py-2 flex-row items-center">
          <Feather name="download" size={18} color="#fff" />
          <Text className="text-white font-semibold ml-2">Export Report</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View className="flex-row flex-wrap mb-5">
        {stats.map((stat, i) => (
          <View key={i} className="w-1/2 p-2">
            <View
              className="bg-white rounded-2xl shadow-md p-5 flex-row items-center"
              style={{ elevation: 2 }}
            >
              <View className="mr-4">
                <Text className="text-xs text-[#6b7280]">{stat.label}</Text>
                <Text className="text-2xl font-bold text-[#334f3b]">
                  {stat.value}
                </Text>
                <View className="flex-row items-center mt-1">
                  <Text className="text-xs" style={{ color: stat.changeColor }}>
                    {stat.change}
                  </Text>
                  <Text className="text-xs text-[#6b7280] ml-1">
                    {stat.sub}
                  </Text>
                </View>
                <View
                  className="ml-auto rounded-full p-2"
                  style={{ backgroundColor: stat.iconBg }}
                >
                  <MaterialCommunityIcons
                    name={stat.icon}
                    size={24}
                    color={stat.iconColor}
                  />
                </View> 
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Charts Row 1 */}
      <View className="grid grid-cols-1 text-center gap-4 mb-4">
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-4 "
          style={{ elevation: 2, minHeight: 220 }}
        >
          <Text className="text-sm font-semibold text-[#334f3b] mb-2">
            Revenue & Orders Trend
          </Text>
          <View style={{ height: 160 }}>
            <Line data={revenueOrdersData} options={revenueOrdersOptions} />
          </View>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-4"
          style={{ elevation: 2, minHeight: 220 }}
        >
          <View className="flex flex-col items-center ">
            <Text className="text-sm font-semibold text-[#334f3b] mb-2">
              Customer Segments
            </Text>
            <View className="text-center" style={{ height: 160 }}>
              <Doughnut
                data={customerSegmentsData}
                options={{ plugins: { legend: { display: false } } }}
              />
            </View>
          </View>
          <View className="mt-2">
            <View className="flex-row items-center mb-1">
              <View
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: "#21c24f" }}
              />
              <Text className="text-xs text-[#334f3b] flex-1">
                Regular Customers
              </Text>
              <Text className="text-xs text-[#334f3b]">45%</Text>
            </View>
            <View className="flex-row items-center mb-1">
              <View
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: "#334f3b" }}
              />
              <Text className="text-xs text-[#334f3b] flex-1">First Time</Text>
              <Text className="text-xs text-[#334f3b]">30%</Text>
            </View>
            <View className="flex-row items-center mb-1">
              <View
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: "#6e2f5c" }}
              />
              <Text className="text-xs text-[#334f3b] flex-1">VIP Members</Text>
              <Text className="text-xs text-[#334f3b]">15%</Text>
            </View>
            <View className="flex-row items-center">
              <View
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: "#fbbf24" }}
              />
              <Text className="text-xs text-[#334f3b] flex-1">Corporate</Text>
              <Text className="text-xs text-[#334f3b]">10%</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Charts Row 2 */}
      <View className="grid grid-cols-1 gap-4 text-center mb-4">
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-4"
          style={{ elevation: 2, minHeight: 220 }}
        >
          <Text className="text-sm font-semibold text-[#334f3b] mb-2">
            Daily Order Patterns
          </Text>
          <View style={{ height: 160 }}>
            <Bar
              data={dailyOrderData}
              options={{
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#e5e7eb" } },
                },
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
          </View>
        </View>
        <View
          className="flex-1 bg-white rounded-2xl shadow-md p-4"
          style={{ elevation: 2, minHeight: 220 }}
        >
          <Text className="text-sm font-semibold text-[#334f3b] mb-2">
            Week-over-Week Comparison
          </Text>
          <View style={{ height: 160 }}>
            <Line
              data={weekComparisonData}
              options={{
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { grid: { color: "#e5e7eb" } },
                },
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
          </View>
        </View>
      </View>

      {/* Top Performing Dishes */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Top Performing Dishes
        </Text>
        {[
          {
            name: "Grilled Salmon",
            orders: 145,
            value: "$4,060",
            percent: "22%",
          },
          {
            name: "Truffle Pasta",
            orders: 128,
            value: "$3,072",
            percent: "19%",
          },
          { name: "Wagyu Steak", orders: 89, value: "$4,005", percent: "13%" },
          { name: "Duck Breast", orders: 76, value: "$2,432", percent: "11%" },
          {
            name: "Mezze Platter",
            orders: 94,
            value: "$1,692",
            percent: "14%",
          },
        ].map((dish, i) => (
          <View key={i} className="flex-row items-center mb-2">
            <View className="w-6 h-6 rounded-full bg-[#334f3b] items-center justify-center mr-2">
              <Text className="text-white font-bold text-xs text-center">
                {i + 1}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-[#334f3b] font-semibold">{dish.name}</Text>
              <Text className="text-xs text-[#6b7280]">
                {dish.orders} orders
              </Text>
            </View>
            <Text className="text-[#334f3b] font-semibold mr-2">
              {dish.value}
            </Text>
            <Text className="text-xs text-[#21c24f]">{dish.percent}</Text>
          </View>
        ))}
      </View>

      {/* Customer Feedback Summary */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Customer Feedback Summary
        </Text>
        {[
          { label: "Food Quality", value: 4.8, reviews: 245 },
          { label: "Service", value: 4.6, reviews: 238 },
          { label: "Ambiance", value: 4.7, reviews: 198 },
          { label: "Value", value: 4.4, reviews: 201 },
          { label: "Cleanliness", value: 4.9, reviews: 156 },
        ].map((item, i) => (
          <View key={i} className="mb-2">
            <View className="flex-row items-center mb-1">
              <Text className="flex-1 text-[#334f3b]">{item.label}</Text>
              <Text className="text-[#334f3b] font-semibold mr-1">
                {item.value}
              </Text>
              <MaterialCommunityIcons name="star" size={16} color="#fbbf24" />
            </View>
            <View className="w-full h-2 bg-[#e5e7eb] rounded-full mb-1">
              <View
                style={{ width: `${(item.value / 5) * 100}%` }}
                className="h-2 bg-[#21c24f] rounded-full"
              />
            </View>
            <Text className="text-xs text-[#6b7280]">
              {item.reviews} reviews
            </Text>
          </View>
        ))}
        <View className="bg-[#e5f9ed] rounded-lg p-3 mt-3 flex-row items-center">
          <MaterialCommunityIcons
            name="star-outline"
            size={20}
            color="#334f3b"
          />
          <Text className="ml-2 text-[#334f3b] font-semibold">
            Overall Rating: 4.7/5
          </Text>
          <Text className="ml-2 text-xs text-[#334f3b]">
            Based on 1,038 customer reviews this month
          </Text>
        </View>
      </View>

      {/* Key Insights & Recommendations */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-8"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Key Insights & Recommendations
        </Text>
        <View className="flex-row flex-wrap">
          <View className="w-1/2 p-1">
            <View className="bg-[#e5f9ed] rounded-lg p-3">
              <View className="flex-row items-center mb-1">
                <Feather name="trending-up" size={16} color="#21c24f" />
                <Text className="ml-2 text-[#334f3b] font-semibold">
                  Peak Hours
                </Text>
              </View>
              <Text className="text-xs text-[#334f3b]">
                7-8 PM shows highest order volume. Consider staffing
                optimization.
              </Text>
            </View>
          </View>
          <View className="w-1/2 p-1">
            <View className="bg-[#f3f4f6] rounded-lg p-3">
              <View className="flex-row items-center mb-1">
                <Feather name="star" size={16} color="#334f3b" />
                <Text className="ml-2 text-[#334f3b] font-semibold">
                  Menu Performance
                </Text>
              </View>
              <Text className="text-xs text-[#334f3b]">
                Grilled Salmon is your top performer. Consider featuring it more
                prominently.
              </Text>
            </View>
          </View>
          <View className="w-1/2 p-1">
            <View className="bg-[#f3e5f9] rounded-lg p-3">
              <View className="flex-row items-center mb-1">
                <Feather name="users" size={16} color="#6e2f5c" />
                <Text className="ml-2 text-[#334f3b] font-semibold">
                  Customer Retention
                </Text>
              </View>
              <Text className="text-xs text-[#334f3b]">
                45% regular customers. Implement loyalty program to increase
                retention.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
