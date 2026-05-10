import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MealsList from "../screens/MealsList";
import MealDetails from "../screens/MealDetails";

const Stack = createNativeStackNavigator();

const MealsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MealsList" component={MealsList} />
      <Stack.Screen
        name="MealDetails"
        component={MealDetails}
        options={{
          headerShown: true,
          headerTitle: "Details",
          headerTransparent: true,
          headerTintColor: "#f97316",
          headerTitleStyle: {
            color: "#111827",
          },
        }}
      />
    </Stack.Navigator>
  );
};

export default MealsStack;
