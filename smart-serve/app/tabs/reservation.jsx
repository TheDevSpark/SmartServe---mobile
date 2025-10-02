import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { useState } from "react";
import { router } from "expo-router";

const dates = [
  { day: "Tue", date: "Sep 30" },
  { day: "Wed", date: "Oct 1" },
  { day: "Thu", date: "Oct 2" },
  { day: "Fri", date: "Oct 3" },
  { day: "Sat", date: "Oct 4" },
  { day: "Sun", date: "Oct 5" },
];
const times = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];
const partySizes = [
  { value: 1, label: "1 person" },
  { value: 2, label: "2 people" },
  { value: 3, label: "3 people" },
  { value: 4, label: "4 people" },
  { value: 5, label: "5 people" },
  { value: 6, label: "6 people" },
  { value: 7, label: "7 people" },
  { value: 8, label: "8 people" },
  { value: 9, label: "9 people" },
  { value: 10, label: "10 people" },
];

export default function ReservationScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedParty, setSelectedParty] = useState(0);
  const [partyItems, setPartyItems] = useState([
    { label: "1 person", value: 1 },
    { label: "2 people", value: 2 },
    { label: "3 people", value: 3 },
    { label: "4 people", value: 4 },
    { label: "5 people", value: 5 },
    { label: "6 people", value: 6 },
    { label: "7 people", value: 7 },
    { label: "8 people", value: 8 },
    { label: "9 people", value: 9 },
    { label: "10 people", value: 10 },
  ]);

  const canContinue =
    selectedDate !== null && selectedTime !== null && selectedParty !== 0;

  return (
    <ScrollView
      className="flex-1 bg-[#f8fafc] py-6"
      contentContainerStyle={{ alignItems: "center" }}
    >
      {/* Heading */}
      <View className="w-full max-w-md flex-row items-center mb-4 px-4">
        {/* Back arrow icon */}
        <View style={{ marginRight: 8 }}>
          <Text style={{ color: "#334f3b", fontSize: 22 }}>{"‹"}</Text>
        </View>
        <Text className="text-2xl font-medium text-[#334f3b]">
          Make a Reservation
        </Text>
      </View>

      {/* Stepper */}
      <View className="w-full max-w-md flex-row items-center mb-6 px-4">
        <View className="flex-row items-center flex-1">
          <View className="w-7 h-7 rounded-full bg-[#21c24f] items-center justify-center flex">
            <Text className="text-white font-bold">1</Text>
          </View>
          <View className="flex-1 h-1 bg-gray-200 mx-2" />
          <View className="w-7 h-7 rounded-full bg-gray-200 items-center justify-center flex">
            <Text className="text-[#334f3b] font-bold">2</Text>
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
              📅
            </Text>
            <Text className="font-semibold text-[#334f3b]">
              Select Date & Time
            </Text>
          </View>
          <Text className="mb-2 font-medium text-[#334f3b]">Choose Date</Text>
          <View className="grid grid-cols-3 mb-4">
            {dates.map((d, i) => (
              <TouchableOpacity
                key={i}
                className={`border rounded-lg py-3 px-3 m-1 items-center justify-center ${selectedDate === i ? "bg-[#334f3b] border-[#334f3b]" : "bg-white border-[#334f3b]"}`}
                activeOpacity={0.7}
                onPress={() => setSelectedDate(i)}
              >
                <Text
                  className={`text-xs ${selectedDate === i ? "text-white" : "text-[#334f3b]"}`}
                >
                  {d.day}
                </Text>
                <Text
                  className={`text-sm font-semibold ${selectedDate === i ? "text-white" : "text-[#334f3b]"}`}
                >
                  {d.date}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text className="mb-2 font-medium text-[#334f3b]">Select Time</Text>
          <View className="grid grid-cols-3 mb-4">
            {times.map((t, i) => (
              <TouchableOpacity
                key={i}
                className={`border rounded-lg py-3 px-3 m-1 items-center justify-center ${selectedTime === i ? "bg-[#334f3b] border-[#334f3b]" : "bg-white border-[#334f3b]"}`}
                activeOpacity={0.7}
                onPress={() => setSelectedTime(i)}
              >
                <Text
                  className={`font-medium ${selectedTime === i ? "text-white" : "text-[#334f3b]"}`}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text className="mb-2 font-medium text-[#334f3b]">Party Size</Text>
          <DropDownPicker
            open={open}
            value={selectedParty === 0 ? null : selectedParty}
            items={partyItems}
            setOpen={setOpen}
            setValue={setSelectedParty}
            setItems={setPartyItems}
            placeholder="Number of guests"
            iconContainerStyle={{ top: 10, right: 12 }}
            style={{
              borderColor: "#334f3b",
              borderRadius: 8,
              marginBottom: 16,
              backgroundColor: "white",
            }}
            dropDownContainerStyle={{
              borderColor: "#334f3b",
              borderRadius: 8,
              backgroundColor: "white",
            }}
            textStyle={{ color: selectedParty === 0 ? "#a0aec0" : "#334f3b" }}
            placeholderStyle={{ color: "#a0aec0" }}
            activeItemStyle={{ backgroundColor: "#6e2f5c" }}
            activeLabelStyle={{ color: "white", fontWeight: "bold" }}
            selectedItemLabelStyle={{ color: "#334f3b", fontWeight: "bold" }}
            labelStyle={{ color: selectedParty === 0 ? "#a0aec0" : "#334f3b" }}
            zIndex={1000}
          />
          <TouchableOpacity
            className={`w-full rounded-lg py-3 items-center ${canContinue ? "bg-[#21c24f]" : "bg-gray-300"}`}
            activeOpacity={canContinue ? 0.7 : 1}
            disabled={!canContinue}
            onPress={() => canContinue && router.push('../reservation/table-selection')}
          >
            <Text className="font-semibold text-white">
              Continue to Table Selection
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
