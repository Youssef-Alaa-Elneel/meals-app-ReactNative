import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import MealsStack from "./MealsStack";
import Profile from "../screens/Profile";
import Cart from "../screens/Cart";

const Tab = createBottomTabNavigator();

const ProfileDummy = () => null;

const BottomTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#f97316", // orange-500
        tabBarInactiveTintColor: "#6b7280", // gray-500
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#ffffff", // bg-white
          borderTopWidth: 1,
          borderTopColor: "#d1d5db", // border-gray-300
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          elevation: 0, // إزالة الشادو العشوائي في الأندرويد عشان يكون فلات ونظيف
          shadowOpacity: 0, // إزالة الشادو في الـ iOS
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="MealsTab"
        component={MealsStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="food-fork-drink"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={Cart}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigation;
