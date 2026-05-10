import { View, Text, Image, ScrollView, Pressable, Alert } from "react-native";
import React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MealDetails = ({ route }) => {
  const { meal } = route.params;

  const addToCart = async () => {
    try {
      const existingCart = await AsyncStorage.getItem("cartItems");
      let cart = existingCart ? JSON.parse(existingCart) : [];

      const itemToAdd = { ...meal, cartId: Date.now().toString(), quantity: 1 };
      cart.push(itemToAdd);

      await AsyncStorage.setItem("cartItems", JSON.stringify(cart));
      Alert.alert("Success", "Meal added to your cart");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="relative">
        <Image
          source={{ uri: meal.strMealThumb }}
          className="w-full h-80 bg-gray-200"
        />
        <View className="absolute bottom-0 left-0 right-0 h-10 bg-gray-50 rounded-t-3xl" />
      </View>

      <View className="px-4">
        <View className="bg-white self-start px-3 py-1 rounded-md border border-gray-300 mb-4">
          <Text className="text-orange-500 font-bold text-xs uppercase">
            {meal.strCategory}
          </Text>
        </View>

        <Text className="text-2xl font-bold text-gray-900 mb-2">
          {meal.strMeal}
        </Text>

        <Text className="text-gray-500 leading-6 mb-6 text-sm">
          A traditional {meal.strArea} dish known for its rich flavors and
          unique preparation. Perfectly balanced for a satisfying experience.
        </Text>

        <View className="flex-row justify-between items-center py-4 border-y border-gray-300 mb-6">
          <View className="items-center flex-1">
            <Text className="font-bold text-gray-800">4.7</Text>
            <Text className="text-gray-500 text-xs">Rating</Text>
          </View>
          <View className="items-center flex-1 border-x border-gray-300">
            <Text className="font-bold text-gray-800">Free</Text>
            <Text className="text-gray-500 text-xs">Delivery</Text>
          </View>
          <View className="items-center flex-1">
            <Text className="font-bold text-gray-800">20 min</Text>
            <Text className="text-gray-500 text-xs">Time</Text>
          </View>
        </View>

        <Text className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest">
          Ingredients
        </Text>
        <View className="flex-row flex-wrap mb-10">
          {[1, 2, 3, 4, 5].map((i) => {
            const ingredient = meal[`strIngredient${i}`];
            if (ingredient) {
              return (
                <View
                  key={i}
                  className="bg-white border border-gray-300 px-3 py-1.5 rounded-md mr-2 mb-2"
                >
                  <Text className="text-gray-700 text-xs">{ingredient}</Text>
                </View>
              );
            }
          })}
        </View>

        <View className="flex-row items-center justify-between mb-10">
          <View>
            <Text className="text-gray-500 text-xs">Total Price</Text>
            <Text className="text-3xl font-bold text-gray-900">$32</Text>
          </View>
          <Pressable
            onPress={addToCart}
            className="bg-orange-500 px-8 py-3 rounded-lg shadow-sm"
          >
            <Text className="text-white font-bold text-lg">Add To Cart</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

export default MealDetails;
