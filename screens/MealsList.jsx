import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  ActivityIndicator,
  Pressable,
} from "react-native";
import React, { useEffect, useState } from "react";

const MealsList = ({ navigation }) => {
  const [meals, setMeals] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [isFetching, setIsFetching] = useState(true);

  const getMeals = async () => {
    try {
      setIsFetching(true);
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?f=c",
      );
      const result = await response.json();
      setMeals(result.meals || []);
      setIsFetching(false);
    } catch (err) {
      console.log(err);
      setIsFetching(false);
    }
  };

  useEffect(() => {
    getMeals();
  }, []);

  const searchResults = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchInput.toLowerCase()),
  );

  const renderMealCard = ({ item }) => (
    <Pressable
      onPress={() => navigation.navigate("MealDetails", { meal: item })}
      className="flex-1 bg-white mx-1.5 my-2 rounded-lg overflow-hidden border border-gray-300"
    >
      <Image
        source={{ uri: item.strMealThumb }}
        className="h-28 w-full bg-gray-200"
      />
      <View className="p-3">
        <Text
          numberOfLines={1}
          className="text-sm font-bold text-gray-900 mb-0.5"
        >
          {item.strMeal}
        </Text>
        <Text className="text-xs text-gray-500 mb-3">{item.strCategory}</Text>
        <View className="flex-row justify-between items-center">
          <Text className="text-base font-bold text-gray-900">$40</Text>
          <Pressable className="bg-orange-500 h-7 w-7 rounded-md items-center justify-center">
            <Text className="text-white font-bold mb-0.5">+</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View className="flex-1 bg-gray-50 pt-2">
      <View className="flex-row items-center bg-gray-200 rounded-lg px-3 py-2 mx-3 my-2">
        <TextInput
          className="flex-1 text-gray-900"
          placeholder="Search for a meal"
          placeholderTextColor="#9ca3af"
          value={searchInput}
          onChangeText={setSearchInput}
        />
      </View>

      {isFetching ? (
        <ActivityIndicator size="large" color="orange" className="mt-12" />
      ) : (
        <FlatList
          data={searchResults}
          renderItem={renderMealCard}
          keyExtractor={(item) => item.idMeal}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 6, paddingBottom: 20 }}
          ListEmptyComponent={() => (
            <Text className="text-center mt-8 text-gray-500 font-medium">
              No results match your search
            </Text>
          )}
        />
      )}
    </View>
  );
};

export default MealsList;
