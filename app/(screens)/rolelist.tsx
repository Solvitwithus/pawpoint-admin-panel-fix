import { MaterialCommunityIcons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const RoleList = () => {
  const router = useRouter();
  const [roles, setRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRoles = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");
      if (!token) {
        router.push("/");
        return;
      }

      const response = await axios.get(`${process.env.EXPO_PUBLIC_BACKEND_URL}/roles`, 
        {
        headers: { Authorization: `Bearer ${token}` },
      }
    
    );

      setRoles(response.data);
    } catch (err) {
      console.error("Error fetching roles:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleDelete = async (id: string) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this role?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const token = await SecureStore.getItemAsync("token");
            await axios.delete(`${process.env.EXPO_PUBLIC_BACKEND_URL}/roles?id=${id}`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            setRoles((prev) => prev.filter((r) => r.id !== id));
          } catch (err) {
            console.error("Error deleting role:", err);
            Alert.alert("Error", "Failed to delete role");
          }
        },
      },
    ]);
  };

  const renderRole = ({ item }: { item: any }) => (
    <View className="bg-white flex-row items-center p-4 rounded-xl shadow mb-4">
      {/* Role Info */}
      <View className="flex-1">
        <Text className="text-lg font-semibold text-gray-800">{item.name}</Text>
        {item.description && (
          <Text className="text-gray-600 text-sm">{item.description}</Text>
        )}
      </View>

      {/* Delete Icon */}
      <TouchableOpacity onPress={() => handleDelete(item.id)}>
        <MaterialCommunityIcons name="delete" size={28} color="red" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-100 px-5 py-10">
      <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />
      <Text className="text-2xl font-bold text-gray-800 mb-6">Roles</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" className="mt-10" />
      ) : roles.length === 0 ? (
        <Text className="text-gray-600">No roles found.</Text>
      ) : (
        <FlatList
          data={roles}
          keyExtractor={(item) => item.id}
          renderItem={renderRole}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default RoleList;
