import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
  Image,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const aspects = [
  "Food Quality",
  "Service",
  "Ambiance",
  "Value for Money",
  "Cleanliness",
  "Wait Time",
];

function StarRating({ rating, onChange, size = 32 }) {
  return (
    <View className="flex-row items-center">
      {[1, 2, 3, 4, 5].map((i) => (
        <TouchableOpacity
          key={i}
          onPress={() => onChange(i)}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name={i <= rating ? "star" : "star-outline"}
            size={size}
            color={i <= rating ? "#21c24f" : "#cbd5e1"}
            style={{ marginHorizontal: 2 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function FeedbackScreen() {
  const [overall, setOverall] = useState(0);
  const [aspectRatings, setAspectRatings] = useState({});
  const [feedback, setFeedback] = useState("");
  const [date, setDate] = useState("");
  const [photo, setPhoto] = useState(null);

  const canSubmit = overall > 0 && aspects.every((a) => aspectRatings[a] > 0);

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <View
        className="flex-row mb-4"
        style={{ elevation: 3 }}
      >
        <TouchableOpacity>
          <Text style={{ fontSize: 22, color: "#334f3b" }}>‹</Text>
        </TouchableOpacity>
        <Text className="ml-2 text-lg font-semibold text-[#334f3b]">
          Share Your Experience
        </Text>
      </View>

      {/* Overall Rating Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4 items-center"
        style={{ elevation: 2 }}
      >
        <Text className="text-lg font-semibold text-[#334f3b] mb-4 text-center">
          How was your experience at Bella Vista?
        </Text>
        <StarRating rating={overall} onChange={setOverall} size={38} />
      </View>

      {/* Aspect Ratings Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 2 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-3">
          Rate Specific Aspects
        </Text>
        {aspects.map((aspect) => (
          <View key={aspect} className="flex-row items-center mb-3">
            <View className="flex-1">
              <Text className="text-[#334f3b] font-semibold mb-1">
                {aspect}
              </Text>
              <StarRating
                rating={aspectRatings[aspect] || 0}
                onChange={(r) =>
                  setAspectRatings((prev) => ({ ...prev, [aspect]: r }))
                }
                size={28}
              />
            </View>
            <TouchableOpacity className="ml-2 px-3 py-1 rounded bg-[#f3f4f6]">
              <Text className="text-xs text-[#334f3b] font-semibold">
                Rate this
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Optional Feedback Card */}
      <View
        className="bg-white rounded-2xl shadow-md p-5 mb-4"
        style={{ elevation: 1 }}
      >
        <Text className="text-base font-semibold text-[#334f3b] mb-2">
          Tell us more (Optional)
        </Text>
        <Text className="text-xs text-[#6b7280] mb-1">
          What did you think of your experience?
        </Text>
        <TextInput
          className="bg-[#f3f4f6] rounded-lg px-3 py-2 mb-3 text-[#334f3b]"
          placeholder="Share your thoughts about the food, service, ambiance, or anything else..."
          value={feedback}
          onChangeText={setFeedback}
          multiline
          numberOfLines={3}
          style={{ minHeight: 60, textAlignVertical: "top" }}
        />
        <Text className="text-xs text-[#6b7280] mb-1">When did you visit?</Text>
        <TextInput
          className="bg-[#f3f4f6] rounded-lg px-3 py-2 mb-3 text-[#334f3b]"
          placeholder="mm/dd/yyyy"
          value={date}
          onChangeText={setDate}
          keyboardType={
            Platform.OS === "ios" ? "numbers-and-punctuation" : "numeric"
          }
        />
        <View className="flex-row items-center bg-[#f3f4f6] rounded-lg px-3 py-3 mb-2">
          <MaterialCommunityIcons
            name="camera-outline"
            size={24}
            color="#334f3b"
          />
          <View className="flex-1 ml-3">
            <Text className="text-xs text-[#334f3b] font-semibold">
              Add photos of your experience
            </Text>
            <Text className="text-xs text-[#6b7280]">
              Help other diners by sharing pictures
            </Text>
          </View>
          <TouchableOpacity className="border border-[#334f3b] rounded px-4 py-1 ml-2">
            <Text className="text-[#334f3b] font-semibold">Upload</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        className={`w-full rounded-lg py-3 items-center mb-4 ${canSubmit ? "bg-[#21c24f]" : "bg-gray-300"}`}
        disabled={!canSubmit}
        activeOpacity={canSubmit ? 0.7 : 1}
      >
        <Text className="font-semibold text-white text-base">
          Submit Feedback
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
