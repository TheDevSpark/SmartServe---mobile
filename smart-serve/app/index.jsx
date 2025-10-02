import { Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <TouchableOpacity
        className="w-56 py-3 mb-4 rounded-lg bg-[#334f3b] items-center"
        onPress={() => router.push("/admins")}
      >
        <Text className="text-white font-semibold text-lg">Go to Admin</Text>
      </TouchableOpacity>
      <TouchableOpacity
        className="w-56 py-3 rounded-lg bg-[#21c24f] items-center"
        onPress={() => router.push("/tabs")}
      >
        <Text className="text-white font-semibold text-lg">Go to Tabs</Text>
      </TouchableOpacity>
    </View>
  );
}
