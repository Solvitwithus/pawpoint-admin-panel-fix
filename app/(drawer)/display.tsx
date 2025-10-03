import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
const Display = () => {
  const router = useRouter();
  return (
    <View className="flex-1 bg-gray-100 px-5 py-10">
      {/* Header */}
      <Text className="text-2xl font-bold text-gray-800 mb-6">
        User Management
      </Text>

      {/* Card Container */}
      <View className="flex-row gap-2 space-x-4">
        {/* Users Card */}
        <TouchableOpacity
          onPressIn={()=>{router.push("/(screens)/userlist")}}
          activeOpacity={0.85}
          className="flex-1 rounded-2xl overflow-hidden shadow-xl"
        >
          <LinearGradient
            colors={["#4ade80", "#16a34a"]}
            start={[0, 0]}
            end={[1, 1]}
            className="h-44 flex-row items-center justify-center"
          >
            <MaterialCommunityIcons
              name="account-group"
              size={36}
              color="white"
            />
            <Text className="text-white font-semibold text-lg ml-3">
              Users List
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Roles Card */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPressIn={()=>{router.push("/(screens)/rolelist")}}
          className="flex-1 rounded-2xl overflow-hidden shadow-xl"
        >
          <LinearGradient
            colors={["#3b82f6", "#1d4ed8"]}
            start={[0, 0]}
            end={[1, 1]}
            className="h-44 flex-row items-center justify-center"
          >
            <MaterialCommunityIcons
              name="shield-account"
              size={36}
              color="white"
            />
            <Text className="text-white font-semibold text-lg ml-3">
              View Roles
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Display;
