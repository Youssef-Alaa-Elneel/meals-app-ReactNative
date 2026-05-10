import { View, Text, FlatList, Image, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Cart = ({ navigation }) => {
  const [cartItems, setCartItems] = useState([]);

  const getCartData = async () => {
    try {
      const data = await AsyncStorage.getItem("cartItems");
      if (data) {
        setCartItems(JSON.parse(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      getCartData();
    });

    return unsubscribe;
  }, [navigation]);

  const removeItem = async (idToRemove) => {
    try {
      const updatedCart = cartItems.filter(
        (item) => item.cartId !== idToRemove,
      );
      setCartItems(updatedCart);
      await AsyncStorage.setItem("cartItems", JSON.stringify(updatedCart));
    } catch (error) {
      console.log(error);
    }
  };

  const updateQuantity = async (id, type) => {
    try {
      const updatedCart = cartItems.map((item) => {
        if (item.cartId === id) {
          if (type === "plus") {
            return { ...item, quantity: item.quantity + 1 };
          } else if (type === "minus" && item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
        }
        return item;
      });

      setCartItems(updatedCart);
      await AsyncStorage.setItem("cartItems", JSON.stringify(updatedCart));
    } catch (error) {
      console.log(error);
    }
  };

  const renderCartItem = ({ item }) => (
    <View className="flex-row bg-white border border-gray-300 rounded-lg p-2 mb-4 items-center">
      <Image
        source={{ uri: item.strMealThumb }}
        className="w-24 h-24 rounded-md"
      />

      <View className="flex-1 ml-3">
        <View className="flex-row justify-between items-start">
          <Text
            numberOfLines={2}
            className="text-gray-900 font-bold text-base flex-1 mr-2"
          >
            {item.strMeal}
          </Text>
          <Pressable
            onPress={() => removeItem(item.cartId)}
            className="bg-red-500 w-6 h-6 rounded-md items-center justify-center"
          >
            <Text className="text-white text-xs font-bold">X</Text>
          </Pressable>
        </View>

        <Text className="text-gray-900 font-bold text-lg mt-1">$32</Text>

        <View className="flex-row items-center mt-2">
          <Text className="text-gray-500 text-xs flex-1">14"</Text>
          <View className="flex-row items-center space-x-3">
            <Pressable
              onPress={() => updateQuantity(item.cartId, "minus")}
              disabled={item.quantity <= 1}
              className={`w-7 h-7 rounded-md items-center justify-center ${item.quantity <= 1 ? "bg-gray-100 opacity-50" : "bg-gray-200"}`}
            >
              <Text className="text-gray-700 font-bold">-</Text>
            </Pressable>

            <Text className="text-gray-900 font-bold ml-2">
              {item.quantity}
            </Text>

            <Pressable
              onPress={() => updateQuantity(item.cartId, "plus")}
              className="bg-orange-500 w-7 h-7 rounded-md items-center justify-center ml-2"
            >
              <Text className="text-white font-bold">+</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-50 pt-12 px-4">
      <View className="flex-row justify-between items-center mb-8">
        <Text className="text-gray-900 text-xl font-bold">Cart</Text>
        <Text className="text-orange-500 font-bold">Checkout</Text>
      </View>

      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.cartId}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <Text className="text-gray-500 font-medium text-center mt-10">
            Your cart is empty
          </Text>
        )}
      />
    </View>
  );
};

export default Cart;
