
// import { Picker } from "@react-native-picker/picker";
// import { createClient } from "@supabase/supabase-js"; // Add this import
// import axios from "axios";
// import * as DocumentPicker from "expo-document-picker";
// import * as ImagePicker from "expo-image-picker";
// import { useRouter } from "expo-router";
// import React, { useEffect, useState } from "react";
// import { Alert, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
// // Initialize Supabase client (place this outside the component, ideally in a separate file for reuse)
// const supabase = createClient(
//   process.env.EXPO_PUBLIC_SUPABASE_URL || "",
//   process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ""
// );

// // Replace 'your-bucket-name' with the actual name of the bucket you created in Supabase
// const BUCKET_NAME = "paw"; // e.g., 'user-uploads'

// const SignUpForm = () => {
//   // text fields
//   const [username, setUsername] = useState<string | null>(null);
//   const [password, setPassword] = useState("");
//   const [phone1, setPhone1] = useState("");
//   const [phone2, setPhone2] = useState("");
//   const [email, setEmail] = useState("");
//   const [address, setAddress] = useState("");
// const [rolesFetched, setrolesFetched] = useState<[]>([])
// const router = useRouter();
// useEffect(()=>{
//   const fetchRoles = async()=>{
    
//     try{

//       const response = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_URL}/roles`);
//       const data = await response.json();
//       setrolesFetched(data);
//     }catch(err){
//       console.log("Error fetching roles:", err);
//     }
//   }
//   fetchRoles();
// },[])
//   // files (these will now store the Supabase public URLs after upload)
//   const [picture, setPicture] = useState<string | null>(null);
//   const [cv, setCv] = useState<string | null>(null);
//   const [otherDocs, setOtherDocs] = useState<string | null>(null);

//   // picker
//   const [selectedRole, setSelectedRole] = useState("staff");

//   // handlers
// const handlePickImage = async () => {
//   const result = await ImagePicker.launchImageLibraryAsync({
//     mediaTypes: ImagePicker.MediaTypeOptions.Images,
//     allowsEditing: true,
//     quality: 1,
//   });

//   if (!result.canceled) {
//     const asset = result.assets[0];
//     const uri = asset.uri;
//     const fileName = asset.fileName || `picture_${Date.now()}.jpg`;
//     const mimeType = asset.mimeType || "image/jpeg";

//     try {
//       // Convert to FormData
//       const formData = new FormData();
//       formData.append("file", {
//         uri,
//         name: fileName,
//         type: mimeType,
//       } as any);

//       // Supabase upload expects raw file, so pass the `formData._parts[0][1]`
//       const file = formData.get("file") as any;

//       const { data, error } = await supabase.storage
//         .from(BUCKET_NAME)
//         .upload(`pictures/${fileName}`, file, {
//           contentType: mimeType,
//           upsert: true,
//         });

//       if (error) {
//         console.error("Upload error:", error.message);
//         Alert.alert("Upload Failed", error.message);
//         return;
//       }

//       const { data: publicUrlData } = supabase.storage
//         .from(BUCKET_NAME)
//         .getPublicUrl(`pictures/${fileName}`);

//       setPicture(publicUrlData.publicUrl);
//       console.log("File uploaded successfully:", publicUrlData.publicUrl);
      
//     } catch (err: any) {
//       console.error("Image upload error:", err);
//       Alert.alert("Error", err.message);
//     }
//   }
// };


// const handlePickDocument = async (setFile: (url: string) => void) => {
//   try {
//     const result = await DocumentPicker.getDocumentAsync({
//       type: [
//         "application/pdf",
//         "application/msword",
//         "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//       ],
//     });

//     if (!result.canceled && result.assets && result.assets.length > 0) {
//       const asset = result.assets[0];
//       const uri = asset.uri;
//       const originalName = asset.name || `document_${Date.now()}.pdf`;
//       const fileName = `${Date.now()}_${originalName}`;
//       const mimeType = asset.mimeType || "application/pdf";

//       // Create file object for Supabase
//       const file = {
//         uri,
//         name: fileName,
//         type: mimeType,
//       } as any;

//       console.log("Uploading document:", fileName, mimeType);

//       // Upload to Supabase
//       const { error } = await supabase.storage
//         .from(BUCKET_NAME)
//         .upload(`docs/${fileName}`, file, {
//           contentType: mimeType,
//           upsert: true,
//         });

//       if (error) {
//         console.error("Upload error:", error.message);
//         Alert.alert("Upload Failed", error.message);
//         return;
//       }

//       // Get public URL
//       const { data: publicUrlData } = supabase.storage
//         .from(BUCKET_NAME)
//         .getPublicUrl(`docs/${fileName}`);

//       setFile(publicUrlData.publicUrl);
//       console.log("Document uploaded successfully:", publicUrlData.publicUrl);
//     } else {
//       console.log("Document selection canceled.");
//     }
//   } catch (err: any) {
//     console.error("Document pick error:", err);
//     Alert.alert("Error", err.message || "An error occurred during document upload.");
//   }
// };

// const [error, setError] = useState<any>("")
// const [success, setSuccess] = useState<string>("")

// const [loading, setLoading] = useState(false);

// const handleSubmit = async () => {
//   if (!username || !password || !email) {
//     setError("Please fill in all required fields (username, password, email).");
//     return
//   }
 

//   // Basic email format check
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (email && !emailRegex.test(email)) {
//     setError("Please enter a valid email address.");
//     return;
//   }
//   // Phone number length check (if provided)

//   if (phone1 && phone1.length !== 10) {
//     setError("Phone 1 must be exactly 10 digits.");
//     return;
//   }
//   if (phone2 && phone2.length !== 10) {
//     setError("Phone 2 must be exactly 10 digits.");
//     return;
//   }





//   setLoading(true); // 🚀 block multiple submits
//   setError("");
//   setSuccess("");

//   try {
//     // const token = await SecureStore.getItemAsync("token");
//     // if (!token) {
//     //   setError("No auth token found. Please log in again.");
//     //   router.push("/");
//     //   return;
//     // }

//       // {
//       //   headers: { Authorization: `Bearer ${token}` },
//       // }
//     const response = await axios.post(
//       `${process.env.EXPO_PUBLIC_BACKEND_URL}/user`,
//       {
//         username:username.trim(),
//         password:password.trim(),
//         phone1:phone1.trim(),
//         phone2:phone2.trim(),
//         email:email.trim(),
//         address,
//         picture,
//         cv,
//         otherDocs,
//         role: selectedRole,
//       },
//       // {
//       //   headers: { Authorization: `Bearer ${token}` },
//       // }
//     );

//     console.log("Backend response:", response.data);
//     setSuccess("User created successfully!");
//     // reset form here
//     setUsername("");
//     setPassword("");
//     setPhone1("");
//     setPhone2("");
//     setEmail("");
//     setAddress("");
//     setPicture(null);
//     setCv(null);
//     setOtherDocs(null);
//     setSelectedRole("staff");
   
    
//   } catch (err: any) {
//     console.error("Submit error:", err.response?.data || err.message);
//     setError(err.response?.data?.error || "An error occurred while creating the user.");
//   } finally {
//     setLoading(false); // ✅ re-enable button
//   }
// };


// useEffect(()=>{
//   let timer:ReturnType<typeof setTimeout>;
//   if (error || success) {
//     timer = setTimeout(() => {
//       setError("");
//       setSuccess("");
//     }, 3000);
//   } 
//   return () => clearTimeout(timer);
// }
// , [error, success]);


//   return (
//     <ScrollView className="flex-1 bg-white/50">
//       <View className="bg-[#D9D9D9] w-[80%] border border-black rounded-lg p-4 mx-auto mt-4">
//         <Text className="text-[#096549] text-lg font-bold text-left mb-8">
//           Sign Up Form
//         </Text>

//         {/* Username */}
//         <Text className="mb-1 text-sm text-right font-medium">Username</Text>
//         <TextInput
//           value={username}
//           onChangeText={setUsername}
//           placeholder="Enter your username"
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Password */}
//         <Text className="mb-1 text-sm text-right font-medium">Password</Text>
//         <TextInput
//           value={password}
//           onChangeText={setPassword}
//           placeholder="Enter your password"
//           secureTextEntry
          
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Phone 1 */}
//         <Text className="mb-1 text-sm text-right font-medium">Phone 1</Text>
//         <TextInput
//           value={phone1}
//           onChangeText={setPhone1}
//           placeholder="07......"
//           keyboardType="phone-pad"
//           maxLength={10}
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Phone 2 */}
//         <Text className="mb-1 text-sm text-right font-medium">Phone 2</Text>
//         <TextInput
//           value={phone2}
//           onChangeText={setPhone2}
//           placeholder="07......"
//           keyboardType="phone-pad"
//           maxLength={10}
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Email */}
//         <Text className="mb-1 text-sm text-right font-medium">Email</Text>
//         <TextInput
//           value={email}
//           onChangeText={setEmail}
//           placeholder="Enter your email"
//           keyboardType="email-address"
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Address */}
//         <Text className="mb-1 text-sm text-right font-medium">Address</Text>
//         <TextInput
//           value={address}
//           onChangeText={setAddress}
//           placeholder="Enter your address"
//           className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
//         />

//         {/* Picture Upload */}
//         <Text className="mb-1 text-sm text-right font-medium">Picture</Text>
//         <TouchableOpacity
//           onPress={handlePickImage}
//           className="border border-black rounded-lg p-3 bg-white mb-4"
//         >
//           <Text>{picture ? "Picture Uploaded" : "Choose Picture"}</Text> {/* Updated text for clarity */}
//         </TouchableOpacity>

//         {/* CV Upload */}
//         <Text className="mb-1 text-sm text-right font-medium">Curriculum Vitae</Text>
//         <TouchableOpacity
//           onPress={() => handlePickDocument((url) => setCv(url))}
//           className="border border-black rounded-lg p-3 bg-white mb-4"
//         >
//           <Text>{cv ? "CV Uploaded" : "Choose CV File"}</Text> {/* Updated text for clarity */}
//         </TouchableOpacity>

//         {/* Other Documents */}
//         <Text className="mb-1 text-sm text-right font-medium">Other Documents</Text>
//         <TouchableOpacity
//           onPress={() => handlePickDocument((url) => setOtherDocs(url))}
//           className="border border-black rounded-lg p-3 bg-white mb-4"
//         >
//           <Text>{otherDocs ? "Document Uploaded" : "Choose Document"}</Text> {/* Updated text for clarity */}
//         </TouchableOpacity>

//         {/* Role Picker */}
//         <Text className="mb-1 text-sm text-right font-medium">Select Role Name</Text>
//         <Picker
//           selectedValue={selectedRole}
//           style={{
//             height: 50,
//             width: "100%",
//             backgroundColor: "#fff",
//             borderRadius: 8,
//           }}
//           onValueChange={(itemValue) => setSelectedRole(itemValue)}
//         >
        
//         { rolesFetched.map((role: any) => (
//           <Picker.Item key={role.id} label={role.name} value={role.name} />
//         )) }
           
//         </Picker>
//       </View>

//            {/* Toast Messages */}
//      {error ? (
//   <View className="w-[80%] mx-auto my-1 ">
//     <Text className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg text-center">
//       {error}
//     </Text>
//   </View>
// ) : null}

// {success ? (
//   <View className="w-[80%] mx-auto my-1">
//     <Text className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-center">
//       {success}
//     </Text>
//   </View>
// ) : null}
//     <Pressable
//   onPress={handleSubmit}
//   disabled={loading}
//   className={`w-[80%] mx-auto mt-5 mb-10 rounded-lg ${
//     loading ? "bg-gray-400" : "bg-[#145A32]"
//   }`}
// >
//   <Text className="text-white text-center p-3">
//     {loading ? "Submitting..." : "Submit"}
//   </Text>
// </Pressable>

 

      
//     </ScrollView>
//   );
// };

// export default SignUpForm;



import { Picker } from "@react-native-picker/picker";
import { createClient } from "@supabase/supabase-js";
import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

// Initialize Supabase client
const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL || "",
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ""
);

const BUCKET_NAME = "paw";

const SignUpForm = () => {
  // State for form fields
  const [username, setUsername] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [phone1, setPhone1] = useState("");
  const [phone2, setPhone2] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [picture, setPicture] = useState<string | null>(null);
  const [cv, setCv] = useState<string | null>(null);
  const [otherDocs, setOtherDocs] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState("staff");
  const [rolesFetched, setRolesFetched] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // Fetch roles from backend
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_URL}/roles`);
        const data = await response.json();
        if (Array.isArray(data)) {
          setRolesFetched(data);
        } else {
          console.error("Invalid roles data format:", data);
          setRolesFetched([]);
        }
      } catch (err) {
        console.error("Error fetching roles:", err);
        setRolesFetched([]);
      }
    };
    fetchRoles();
  }, []);

  // Handle image upload
  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      const uri = asset.uri;
      const fileName = asset.fileName || `picture_${Date.now()}.jpg`;
      const mimeType = asset.mimeType || "image/jpeg";

      try {
        const file = { uri, name: fileName, type: mimeType } as any;

        const { data, error } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(`pictures/${fileName}`, file, {
            contentType: mimeType,
            upsert: true,
          });

        if (error) {
          console.error("Upload error:", error.message);
          Alert.alert("Upload Failed", error.message);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(`pictures/${fileName}`);

        setPicture(publicUrlData.publicUrl);
        console.log("File uploaded successfully:", publicUrlData.publicUrl);
      } catch (err: any) {
        console.error("Image upload error:", err);
        Alert.alert("Error", err.message);
      }
    }
  };

  // Handle document upload
  const handlePickDocument = async (setFile: (url: string) => void) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ],
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const uri = asset.uri;
        const originalName = asset.name || `document_${Date.now()}.pdf`;
        const fileName = `${Date.now()}_${originalName}`;
        const mimeType = asset.mimeType || "application/pdf";

        const file = { uri, name: fileName, type: mimeType } as any;

        console.log("Uploading document:", fileName, mimeType);

        const { error } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(`docs/${fileName}`, file, {
            contentType: mimeType,
            upsert: true,
          });

        if (error) {
          console.error("Upload error:", error.message);
          Alert.alert("Upload Failed", error.message);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(`docs/${fileName}`);

        setFile(publicUrlData.publicUrl);
        console.log("Document uploaded successfully:", publicUrlData.publicUrl);
      } else {
        console.log("Document selection canceled.");
      }
    } catch (err: any) {
      console.error("Document pick error:", err);
      Alert.alert("Error", err.message || "An error occurred during document upload.");
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!username || !password || !email) {
      setError("Please fill in all required fields (username, password, email).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (phone1 && phone1.length !== 10) {
      setError("Phone 1 must be exactly 10 digits.");
      return;
    }
    if (phone2 && phone2.length !== 10) {
      setError("Phone 2 must be exactly 10 digits.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {

       const token = await SecureStore.getItemAsync("token");
    if (!token) {
      setError("No auth token found. Please log in again.");
      router.push("/");
      return;
    }

      
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_BACKEND_URL}/user`,
        {
          username: username.trim(),
          password: password.trim(),
          phone1: phone1.trim(),
          phone2: phone2.trim(),
          email: email.trim(),
          address,
          picture,
          cv,
          otherDocs,
          role: selectedRole,
        },{
        headers: { Authorization: `Bearer ${token}` },
      }
      );

      console.log("Backend response:", response.data);
      setSuccess("User created successfully!");
      setUsername("");
      setPassword("");
      setPhone1("");
      setPhone2("");
      setEmail("");
      setAddress("");
      setPicture(null);
      setCv(null);
      setOtherDocs(null);
      setSelectedRole("staff");
    } catch (err: any) {
      console.error("Submit error:", err.response?.data || err.message);
      setError(err.response?.data?.error || "An error occurred while creating the user.");
    } finally {
      setLoading(false);
    }
  };

  // Clear toast messages after 3 seconds
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (error || success) {
      timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [error, success]);

  return (
    <ScrollView className="flex-1 bg-white/50">
      <View className="bg-[#D9D9D9] w-[80%] border border-black rounded-lg p-4 mx-auto mt-4">
        <Text className="text-[#096549] text-lg font-bold text-left mb-8">
          Sign Up Form
        </Text>

        {/* Username */}
        <Text className="mb-1 text-sm text-right font-medium">Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Enter your username"
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Password */}
        <Text className="mb-1 text-sm text-right font-medium">Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Phone 1 */}
        <Text className="mb-1 text-sm text-right font-medium">Phone 1</Text>
        <TextInput
          value={phone1}
          onChangeText={setPhone1}
          placeholder="07......"
          keyboardType="phone-pad"
          maxLength={10}
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Phone 2 */}
        <Text className="mb-1 text-sm text-right font-medium">Phone 2</Text>
        <TextInput
          value={phone2}
          onChangeText={setPhone2}
          placeholder="07......"
          keyboardType="phone-pad"
          maxLength={10}
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Email */}
        <Text className="mb-1 text-sm text-right font-medium">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Address */}
        <Text className="mb-1 text-sm text-right font-medium">Address</Text>
        <TextInput
          value={address}
          onChangeText={setAddress}
          placeholder="Enter your address"
          className="border border-black mb-4 text-black rounded-lg p-2 w-full bg-white"
        />

        {/* Picture Upload */}
        <Text className="mb-1 text-sm text-right font-medium">Picture</Text>
        <TouchableOpacity
          onPress={handlePickImage}
          className="border border-black rounded-lg p-3 bg-white mb-4"
        >
          <Text>{picture ? "Picture Uploaded" : "Choose Picture"}</Text>
        </TouchableOpacity>

        {/* CV Upload */}
        <Text className="mb-1 text-sm text-right font-medium">Curriculum Vitae</Text>
        <TouchableOpacity
          onPress={() => handlePickDocument((url) => setCv(url))}
          className="border border-black rounded-lg p-3 bg-white mb-4"
        >
          <Text>{cv ? "CV Uploaded" : "Choose CV File"}</Text>
        </TouchableOpacity>

        {/* Other Documents */}
        <Text className="mb-1 text-sm text-right font-medium">Other Documents</Text>
        <TouchableOpacity
          onPress={() => handlePickDocument((url) => setOtherDocs(url))}
          className="border border-black rounded-lg p-3 bg-white mb-4"
        >
          <Text>{otherDocs ? "Document Uploaded" : "Choose Document"}</Text>
        </TouchableOpacity>

        {/* Role Picker */}
        <Text className="mb-1 text-sm text-right font-medium">Select Role Name</Text>
        <Picker
          selectedValue={selectedRole}
          style={{
            height: 50,
            width: "100%",
            backgroundColor: "#fff",
            borderRadius: 8,
          }}
          onValueChange={(itemValue) => setSelectedRole(itemValue)}
        >
          <Picker.Item label="Select a role" value="" />
          {rolesFetched.length > 0 ? (
            rolesFetched.map((role) => (
              <Picker.Item
                key={role.id}
                label={role.name || "Unnamed Role"}
                value={role.name || ""}
              />
            ))
          ) : (
            <Picker.Item label="No roles available" value="" />
          )}
        </Picker>
      </View>

      {/* Toast Messages */}
      {error ? (
        <View className="w-[80%] mx-auto my-1">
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

      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        className={`w-[80%] mx-auto mt-5 mb-10 rounded-lg ${
          loading ? "bg-gray-400" : "bg-[#145A32]"
        }`}
      >
        <Text className="text-white text-center p-3">
          {loading ? "Submitting..." : "Submit"}
        </Text>
      </Pressable>
    </ScrollView>
  );
};

export default SignUpForm;