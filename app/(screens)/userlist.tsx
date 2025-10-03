import { MaterialCommunityIcons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const UserList = () => {
  const router = useRouter();
  const [userData, setUserData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");
      if (!token) {
        await SecureStore.deleteItemAsync("token");
        await SecureStore.deleteItemAsync("user");
        router.push("/");
        return;
      }

      const response = await axios.get(
        `${process.env.EXPO_PUBLIC_BACKEND_URL}/user`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (![200, 201].includes(response.status)) {
        throw new Error("Failed to fetch users");
      }

      setUserData(response.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this user?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const token = await SecureStore.getItemAsync("token");
            await axios.delete(
           `${process.env.EXPO_PUBLIC_BACKEND_URL}/user?id=${id}`,
              {
                headers: { Authorization: `Bearer ${token}` },
              }
            );
            // refresh list
            setUserData((prev) => prev.filter((u) => u.id !== id));
          } catch (err) {
            console.error("Error deleting user:", err);
            Alert.alert("Error", "Failed to delete user");
          }
        },
      },
    ]);
  };

  const renderUser = ({ item }: { item: any }) => (
    <View className="bg-white flex-row items-center p-4 rounded-xl shadow mb-4">
      {/* Profile Picture */}
      <Image
        source={{
          uri: item.picture || "https://ui-avatars.com/api/?name=" + item.username,
        }}
        className="w-14 h-14 rounded-full mr-4"
      />

      {/* User Info */}
      <View className="flex-1">
        <Text className="text-lg font-semibold text-gray-800">{item.username}</Text>
        <Text className="text-gray-600">{item.email}</Text>
        <Text className="text-sm text-blue-600 font-medium">
          {item.role?.name || "No Role"}
        </Text>
      </View>

      {/* Delete Icon */}
      <TouchableOpacity onPress={() => handleDelete(item.id)}>
        <MaterialCommunityIcons name="delete" size={20} color="red" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-100 px-5 py-10">
      <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />
      <Text className="text-2xl font-bold text-gray-800 mb-6">Users List</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" className="mt-10" />
      ) : userData.length === 0 ? (
        <Text className="text-gray-600">No users found.</Text>
      ) : (
        <FlatList
          data={userData}
          keyExtractor={(item) => item.id}
          renderItem={renderUser}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default UserList;
