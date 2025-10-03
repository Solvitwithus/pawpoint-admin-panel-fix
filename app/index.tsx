// import axios from "axios";
// import { useRouter } from "expo-router";
// import * as SecureStore from "expo-secure-store";
// import React, { useEffect, useState } from "react";
// import { ActivityIndicator, Image, Pressable, StatusBar, Text, TextInput, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// // 👇 Define shape of login form values
// type LoginProps = {
//   username: string;
//   password: string;
// };

// const Login: React.FC = () => 
//   {
//     const router = useRouter();
//     const [username, setUsername] = useState<string>("");
//     const [password, setPassword] = useState<string>("");
//     const [loading, setLoading] = useState(false);
//     // 👇 Initialize form state
// const [error, setError] = useState<string>("")



//     // 👇 Handle form submission
//  const handleLogin = async () => {
//     try {
//            if (!username || !password) {
//         setError( "Please enter both username and password.");
//         return;
//       }
      
      

//       const response = await axios.post("https://pawpoint-endpoint.vercel.app/api/auth/login", {
//         username,
//         password,
//       });
//       setLoading(true);
// if(response.status !== 200){
//   throw new Error("Login failed");
// }

// else{
// const { token, user } = response.data;

//       // ✅ Save token securely in AsyncStorage
//       await SecureStore.setItemAsync("token", token);
      
      
      
// setUsername("");
// setPassword("");
//      router.push("/(drawer)"); // Navigate to tabs after login
// }

      
//     } catch (error: any) {
      
      
//       setError("Invalid username or password. Please try again.");
//     }
//   };
   

//   useEffect(()=>{
//     let timer: NodeJS.Timeout;
//     if (error) {
//       timer = setTimeout(() => {
//         setError("");
//       }, 3000);
//     }
//     return () => clearTimeout(timer);
//   }, [error]);
//   return (
//     <SafeAreaView className="bg-[#F1EDE3] flex-1">
//       <StatusBar hidden={true} />

//       {/* Logo & Title */}
//       <View className="flex justify-center items-center mt-6">
//         <Image
//           source={require("@/assets/images/StarIcon.png")}
//           className="h-24 w-24 mb-0 pb-0"
//         />
//         <Text className="text-[#222222] text-base font-bold -mt-2">Paw Point Admin Panel</Text>
//       </View>

//       {/* Card */}
//       <View className="bg-[#D9D9D9] z-50 w-[80%] h-auto border border-black rounded-lg p-4 mx-auto mt-4">
//         <Text className="text-[#096549] text-lg font-bold text-left mb-8">Sign In</Text>

//         {/* Username */}
//         <Text className="mb-3 text-sm text-right font-medium">Username</Text>
//         <TextInput
//           value={username}
//           onChangeText={(text: string) => setUsername(text)}
//           placeholder="Enter your username or email"
//           className="border border-black text-black mb-2 rounded-lg p-2 w-full bg-white"
//         />

//         {/* Password */}
//         <Text className="mt-1 mb-1 text-sm text-right font-medium">Password</Text>
//         <TextInput
//           value={password}
//           onChangeText={(text: string) => setPassword(text)}
//           placeholder="Enter your password"
//           secureTextEntry
//           className="border border-black text-black rounded-lg mb-3 p-2 w-full bg-white"
//         />

//         {/* Submit Button */}
//         <Pressable

//         disabled={loading}

//           className="bg-[#145A32] p-3 rounded-lg active:scale-95 mt-5"
//           onPress={handleLogin}
//         >
//           <Text className="text-white text-center font-bold text-lg">
//             {loading ? (
//     <View className="flex flex-row justify-center items-center gap-1">
//       <ActivityIndicator size="small" color="#fff" />
//       <Text className="text-white text-center py-1 ml-2">Submitting...</Text>
//     </View>
//   ) : (
//     <Text className="text-white text-center p-3">Submit</Text>
//   )}
//           </Text>
//         </Pressable>
//       </View>

//       {/* Green background */}
//       <View className="absolute z-0 bg-[#145A32] bottom-0 left-0 right-0 h-[80%] rounded-t-[30px]" />

//       {
//         error ? (
//           <View className="absolute bottom-10 left-0 right-0 items-center">
//             <Text className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
//               {error}
//             </Text>
//           </View>
//         ) : null
//       }
//     </SafeAreaView>
//   );
// };

// export default Login;




import axios from "axios";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Login: React.FC = () => {
  const router = useRouter();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  // 👇 Handle form submission
  const handleLogin = async () => {
    
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_BACKEND_URL}/auth/login`,
        {
          username,
          password,
        }
      );

      if (response.status !== 200) {
        throw new Error("Login failed");
      }

      const { token } = response.data;

      // ✅ Save token securely
      await SecureStore.setItemAsync("token", token);

      // reset form
      setUsername("");
      setPassword("");

      // ✅ Navigate after login
      router.push("/(drawer)");
    } catch (err: any) {
      console.error("Login error:", err.message);
      setError("Invalid username or password. Please try again.");
    } finally {
      setLoading(false); // ✅ always reset loading
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (error) {
      timer = setTimeout(() => {
        setError("");
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [error]);

  return (
    <SafeAreaView className="bg-[#F1EDE3] flex-1">
      <StatusBar hidden={true} />

      {/* Logo & Title */}
      <View className="flex justify-center items-center mt-6">
        <Image
          source={require("@/assets/images/StarIcon.png")}
          className="h-24 w-24 mb-0 pb-0"
        />
        <Text className="text-[#222222] text-base font-bold -mt-2">
          Paw Point Admin Panel
        </Text>
      </View>

      {/* Card */}
      <View className="bg-[#D9D9D9] z-50 w-[80%] h-auto border border-black rounded-lg p-4 mx-auto mt-4">
        <Text className="text-[#096549] text-lg font-bold text-left mb-8">
          Sign In
        </Text>

        {/* Username */}
        <Text className="mb-3 text-sm text-right font-medium">Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Enter your username or email"
          placeholderTextColor={"black"}
          className="border border-black text-black mb-2 rounded-lg p-2 w-full bg-white"
        />

        {/* Password */}
        <Text className="mt-1 mb-1 text-sm text-right font-medium">Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          placeholderTextColor={"black"}
          className="border border-black text-black rounded-lg mb-3 p-2 w-full bg-white"
        />

        {/* Submit Button */}
        <Pressable
          disabled={loading}
          className={`p-3 rounded-lg mt-5 flex-row justify-center items-center ${
            loading ? "bg-gray-400" : "bg-[#145A32]"
          }`}
          onPress={handleLogin}
        >
          {loading ? (
            <>
              <ActivityIndicator size="small" color="#fff" />
              <Text className="text-white font-bold text-lg ml-2">
                Submitting...
              </Text>
            </>
          ) : (
            <Text className="text-white font-bold text-lg">Submit</Text>
          )}
        </Pressable>

     
      </View>

      {/* Green background */}
      <View className="absolute z-0 bg-[#145A32] bottom-0 left-0 right-0 h-[80%] rounded-t-[30px]" />

      {/* Error Toast */}
      {error ? (
        <View className="absolute bottom-10 left-0 right-0 items-center">
          <Text className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
            {error}
          </Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default Login;
