import HeaderGreeting from '@/components/statusGreeting';
import axios from 'axios';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const Role = () => {
  const [roleName, setRoleName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter(); // ✅ moved here (not inside handler)

  const handleRoleCreation = async () => {
    if (!roleName || !description) {
      setError("❌ All fields are required.");
      return;
    }

    setLoading(true);

    try {
      const token = await SecureStore.getItemAsync("token");
      if (!token) {
        setError("No auth token found. Please log in again.");
      
        router.push("/");
        setLoading(false);
        return;
      }

      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_BACKEND_URL}/roles`,
        { name: roleName.trimEnd(),
           description },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (![200, 201].includes(response.status)) {
        throw new Error("Failed to create role");
      }

      setRoleName("");
      setDescription("");
      setSuccess("✅ Role created successfully!");
    } catch (err:any) {
      if (err.response) {
    setError(err.response.data?.error || "Request failed");
  } else {
    setError(err.message || "Something went wrong");
  }
    } finally {
      setLoading(false); // ✅ always stop loader
    }
  };

  // Auto hide messages after 3 seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccess(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  return (
    <SafeAreaView>
      <HeaderGreeting userName="Doe" />
      <View className="bg-[#D9D9D9] z-50 w-[80%] h-auto border border-black rounded-lg p-4 mx-auto mt-4">
        <Text className="text-[#096549] text-lg font-bold text-left mb-8">
          Create Role
        </Text>

        <View>
          <Text className="mb-3 text-[#8d6508] text-sm text-right font-medium">
            Role Name
          </Text>
          <TextInput
            value={roleName}
            onChangeText={setRoleName}
            placeholder="Enter Role Name"
            className="border border-black mb-4 rounded-lg p-2 w-full bg-white"
          />

          <Text className="mb-3 text-[#8d6508] text-sm text-right font-medium">
            Description
          </Text>
          <TextInput 
            value={description}
            onChangeText={setDescription}
            placeholder="Enter Description"
            className="border border-black mb-4 rounded-lg p-2 w-full bg-white"
          />

          <TouchableOpacity
            className={`rounded-lg p-3 items-center ${loading ? "bg-gray-400" : "bg-[#096549]"}`}
            onPress={handleRoleCreation}
            disabled={loading}
          >
             {loading ? (
                        <>
                          <ActivityIndicator size="small" color="#fff" />
                          <Text className="text-white font-bold text-lg ml-2">
                            creating...
                          </Text>
                        </>
                      ) : (
                        <Text className="text-white font-bold text-lg">Create Role</Text>
                      )}
          </TouchableOpacity>
        </View>
      </View>

     
                {/* Toast Messages */}
          {error ? (
       <View className="w-[80%] mx-auto my-1 ">
         <Text className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg text-center">
           {error}
         </Text>
       </View>
     ) : null}
     
     {success ? (
       <View className="w-[80%] mx-auto my-1">
         <Text className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-center">
           {success}
         </Text>
       </View>
     ) : null}
    </SafeAreaView>
  );
};

export default Role;
