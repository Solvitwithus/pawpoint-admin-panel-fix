import NetInfo from "@react-native-community/netinfo";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

const HeaderGreeting = ({ userName = "User" }) => {
  const [greeting, setGreeting] = useState("");
  const [online, setOnline] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    // Check time for greeting
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) {
        setGreeting("Good Morning");
      } else if (hour < 18) {
        setGreeting("Good Afternoon");
      } else {
        setGreeting("Good Evening");
      }

      setTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    updateGreeting();

    // Update time every minute
    const timer = setInterval(updateGreeting, 60000);

    // Subscribe to network state
    const unsubscribe = NetInfo.addEventListener((state) => {
      setOnline(state.isConnected);
    });

    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);

  return (
    <View className="flex-row items-center justify-between bg-white px-4 py-2 shadow-sm">
      {/* Online status dot + Greeting */}
      <View className="flex-row items-center">
        <View
          className={`w-2 h-2 rounded-full mr-2 ${
            online ? "bg-green-500" : "bg-red-500"
          }`}
        />
        <Text className="text-base font-semibold text-gray-800">
          {greeting}
        </Text>
      </View>

      {/* Time */}
      <Text className="text-sm text-gray-500">{time}</Text>
    </View>
  );
};

export default HeaderGreeting;
