import { MaterialIcons } from "@expo/vector-icons";
import { DrawerContentScrollView, DrawerItem, DrawerItemList } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import * as SecureStore from "expo-secure-store";
import React from "react";
const CustomDrawerContent = (props: any) => {
  const router = useRouter();

  return (
    <DrawerContentScrollView {...props}>
      {/* Default drawer items */}
      <DrawerItemList {...props} />

      {/* Logout button */}
     <DrawerItem
  label="Logout"
  labelStyle={{ fontSize: 16, color: "red" }}
  icon={({ color, size }) => (
    <MaterialIcons name="logout" size={size} color={color} />
  )}
  onPress={async () => {
    try {
      // Clear tokens
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("user");
      console.log("Logged out: token & user deleted");

      // Navigate back to login/home
      router.replace("/"); // replace() so user can’t go back with back button
    } catch (err) {
      console.error("Logout failed", err);
    }
  }}
/>

    </DrawerContentScrollView>
  );
};

const Layout = () => {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: "#145A32" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
        drawerActiveBackgroundColor: "#145A32",
        drawerActiveTintColor: "#fff",
        drawerInactiveTintColor: "#000",
        drawerLabelStyle: { fontSize: 16 },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "User Creation",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="person-add" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="role"
        options={{
          title: "Create Role",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="supervisor-account" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="permissions"
        options={{
          title: "Permissions",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="security" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="display"
        options={{
          title: "Display Panel",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="dashboard" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
};

export default Layout;
