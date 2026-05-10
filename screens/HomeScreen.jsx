import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TextInput,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";

const HomeScreen = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php",
      );
      const data = await res.json();
      setCategories(data.categories);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <View className="flex-1 bg-gray-50 pt-12 px-4">
      <View className="mb-6">
        <Text className="text-gray-500 text-xs uppercase tracking-widest mb-1">
          Deliver To
        </Text>
        <Text className="text-lg font-bold text-gray-900"> Youssef_Alaa</Text>
      </View>

      <View className="flex-row items-center bg-gray-200 rounded-lg px-3 py-2 mb-6">
        <TextInput
          className="flex-1"
          placeholder="Search dishes, restaurants"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-gray-800">
            All Categories
          </Text>
          <Text className="text-orange-500 font-medium">See All</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="orange" className="mt-10" />
        ) : (
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={categories}
            keyExtractor={(item) => item.idCategory}
            renderItem={({ item }) => (
              <View className="items-center mr-4 bg-white border border-gray-300 p-2 rounded-lg w-24">
                <Image
                  source={{ uri: item.strCategoryThumb }}
                  className="w-12 h-12 mb-2 rounded-md"
                />
                <Text
                  numberOfLines={1}
                  className="text-xs font-bold text-gray-700"
                >
                  {item.strCategory}
                </Text>
              </View>
            )}
          />
        )}

        <View className="flex-row justify-between items-center mt-8 mb-4">
          <Text className="text-lg font-bold text-gray-800">
            Open Restaurants
          </Text>
          <Text className="text-orange-500 font-medium">See All</Text>
        </View>

        <View className="bg-white border border-gray-300 rounded-lg p-2 mb-10">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1080&auto=format&fit=crop",
            }}
            className="w-full h-44 rounded-md mb-2"
          />
          <View className="px-1">
            <Text className="text-lg font-bold text-gray-900 mb-1">
              Rose Garden Restaurant
            </Text>
            <Text className="text-xs text-gray-500 mb-2">
              Burger - Chicken - Wings
            </Text>
            <View className="flex-row justify-between items-center mt-1">
              <Text className="font-bold text-sm">Rating 4.7</Text>
              <Text className="text-xs text-gray-500">Free Delivery</Text>
              <Text className="text-xs text-gray-500">20 min</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
