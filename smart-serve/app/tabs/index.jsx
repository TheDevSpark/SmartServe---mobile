import "../../global.css";
import { Text, View, ImageBackground, ScrollView, TouchableOpacity } from "react-native";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import { router } from "expo-router";
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1737138472958-636bebdca9ab";

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="relative h-[340px] w-full rounded-b-[32px] overflow-hidden">
        <ImageBackground
          source={{ uri: HERO_IMAGE }}
          className="absolute inset-0 w-full h-full"
          resizeMode="cover"
        >
          <View
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(51,79,59,0.8) 0%, rgba(33,194,79,0.6) 100%)",
              opacity: 0.95,
              zIndex: 1,
            }}
          />
          <View className="absolute inset-0 flex items-center justify-center px-6 z-10">
            <Text className="text-white text-4xl font-bold mb-2 text-center">
              Bella Vista
            </Text>
            <Text className="text-white text-base text-center mb-4">
              Experience culinary excellence with{"\n"}our farm-to-table dining
            </Text>
            <View className="flex-row items-center justify-center mb-3">
              <Text className="text-white text-sm ml-1 flex gap-2 items-center">
                <SimpleLineIcons name="location-pin" size={16} color="white" />
                Downtown • Open until 11 PM
              </Text>
            </View>
          </View>
        </ImageBackground>
      </View>
      <View className="mt-5 items-center z-20">
        <View className="w-4/5 mb-4">
          <View
            className="rounded-xl py-4 items-center justify-center shadow-md bg-[#21c24f]"
          >
            <Text className="text-white font-bold text-lg"
            onPress={() =>{
              router.push('/tabs/reservation')
            }}
            >
              Make Reservation
            </Text>
          </View>
        </View>
        <View className="w-4/5 mb-4">
          <TouchableOpacity
          onPress={() => router.push('/tabs/digitalmenu')}
            className="rounded-xl py-4 items-center justify-center shadow-md"
            style={{  
              background:
                "linear-gradient(135deg, #334f3b 0%, #21c24f 50%, #6e2f5c 100%)",
            }}
          >
            <Text className="text-white font-bold text-lg">Order Now</Text>
          </TouchableOpacity>
        </View>
        <View className="w-4/5">
          <TouchableOpacity onPress={() => router.push('/tabs/ordertracking')} className="flex-row items-center justify-center rounded-xl py-4 border border-[#334f3b] bg-white">
            {/* Star icon SVG */}
            <View className="mr-2">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#334f3b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </View>
            <Text className="text-[#334f3b] font-semibold text-lg">
              Track Order
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Dishes Section */  }
      <View className="mt-8 px-4">
        <Text className="text-xl font-semibold mb-4">
          Today's Featured Dishes
        </Text>
        {/* Card 1: Grilled Atlantic Salmon */}
        <View className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden">
          <View className="relative">
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1684568519320-8c6b14f7e65f",
              }}
              className="h-36 w-full"
              resizeMode="cover"
            >
              <View className="absolute top-2 left-2 bg-[#6e2f5c] px-2 py-1 rounded-full">
                <Text className="text-xs text-white font-bold">Seafood</Text>
              </View>
              <View className="absolute top-2 right-2 flex-row items-center bg-white/90 px-2 py-1 rounded-full">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#facc15">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <Text className="text-xs font-bold text-[#334f3b] ml-1">
                  4.8
                </Text>
              </View>
            </ImageBackground>
          </View>
          <View className="p-4">
            <Text className="font-semibold text-base mt-5">
              Grilled Atlantic Salmon
            </Text>
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-bold mr-2">$28</Text>
              <View className="flex-row items-center ml-auto">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#334f3b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <Text className="text-xs text-[#334f3b] ml-1">25 min</Text>
              </View>
            </View>
            <View className="rounded-lg bg-[#21c24f] py-2 items-center mt-1">
              <Text className="text-white font-bold">Add to Cart</Text>
            </View>
          </View>
        </View>

        {/* Card 2: Truffle Pasta Primavera */}
        <View className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden">
          <View className="relative">
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1682377651820-0234f2abec85",
              }}
              className="h-36 w-full"
              resizeMode="cover"
            >
              <View className="absolute top-2 left-2 bg-[#6e2f5c] px-2 py-1 rounded-full">
                <Text className="text-xs text-white font-bold">Pasta</Text>
              </View>
              <View className="absolute top-2 right-2 flex-row items-center bg-white/90 px-2 py-1 rounded-full">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#facc15">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <Text className="text-xs font-bold text-[#334f3b] ml-1">
                  4.9
                </Text>
              </View>
            </ImageBackground>
          </View>
          <View className="p-4">
            <Text className="font-semibold text-base mt-5">
              Truffle Pasta Primavera
            </Text>
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-bold mr-2">$24</Text>
              <View className="flex-row items-center ml-auto">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#334f3b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <Text className="text-xs text-[#334f3b] ml-1">20 min</Text>
              </View>
            </View>
            <View className="rounded-lg bg-[#21c24f] py-2 items-center mt-1">
              <Text className="text-white font-bold">Add to Cart</Text>
            </View>
          </View>
        </View>

        {/* Card 3: Wagyu Beef Tenderloin */}
        <View className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden">
          <View className="relative">
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1705755402973-009b7877a0f9",
              }}
              className="h-36 w-full"
              resizeMode="cover"
            >
              <View className="absolute top-2 left-2 bg-[#6e2f5c] px-2 py-1 rounded-full">
                <Text className="text-xs text-white font-bold">Steak</Text>
              </View>
              <View className="absolute top-2 right-2 flex-row items-center bg-white/90 px-2 py-1 rounded-full">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#facc15">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <Text className="text-xs font-bold text-[#334f3b] ml-1">5</Text>
              </View>
            </ImageBackground>
          </View>
          <View className="p-4">
            <Text className="font-semibold text-base mt-5">
              Wagyu Beef Tenderloin
            </Text>
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-bold mr-2">$45</Text>
              <View className="flex-row items-center ml-auto">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#334f3b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <Text className="text-xs text-[#334f3b] ml-1">30 min</Text>
              </View>
            </View>
            <View className="rounded-lg bg-[#21c24f] py-2 items-center mt-1">
              <Text className="text-white font-bold">Add to Cart</Text>
            </View>
          </View>
        </View>

        {/* Stats Cards Section */}
        <TouchableOpacity onPress={() => router.push('/tabs/feedback')} className="flex-row flex-wrap justify-between mt-2 mb-8">
          <View className="w-[48%] py-10 bg-white rounded-2xl shadow-md mb-4 p-4 items-center">
            <Text className="text-[#21c24f] text-xl font-bold mb-1">4.8★</Text>
            <Text className="text-sm text-[#334f3b]">Customer Rating</Text>
          </View>
          <View className="w-[48%] py-10 bg-white rounded-2xl shadow-md mb-4 p-4 items-center">
            <Text className="text-[#334f3b] text-xl font-bold mb-1">25+</Text>
            <Text className="text-sm text-[#334f3b]">Signature Dishes</Text>
          </View>
          <View className="w-[48%] py-10 bg-white rounded-2xl shadow-md mb-4 p-4 items-center">
            <Text className="text-[#6e2f5c] text-xl font-bold mb-1">10k+</Text>
            <Text className="text-sm text-[#334f3b]">Happy Customers</Text>
          </View>
          <View className="w-[48%] py-10 bg-white rounded-2xl shadow-md mb-4 p-4 items-center">
            <Text className="text-[#21c24f] text-xl font-bold mb-1">
              15 min
            </Text>
            <Text className="text-sm text-[#334f3b]">Avg. Wait Time</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
