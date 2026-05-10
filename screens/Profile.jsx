import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState } from "react";
import * as ImagePicker from "expo-image-picker";

const Profile = () => {
  const [image, setImage] = useState(null);
  const [name, setName] = useState("Youssef Alaa ");
  const [email, setEmail] = useState("Youssef@gmail.com");

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need access to your photos to change the profile picture.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50 px-5 pt-10"
      showsVerticalScrollIndicator={false}
    >
      <View className="items-center mb-10 relative">
        <View className="w-32 h-32 rounded-full bg-gray-200 justify-center items-center overflow-hidden border-2 border-gray-300">
          {image ? (
            <Image source={{ uri: image }} className="w-full h-full" />
          ) : (
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
              }}
              className="w-full h-full opacity-40"
            />
          )}
        </View>

        <Pressable
          onPress={pickImage}
          className="absolute bottom-0 right-1/3 bg-orange-500 w-10 h-10 rounded-full items-center justify-center border-4 border-gray-50 translate-x-4"
        >
          <Text className="text-white font-bold">✎</Text>
        </Pressable>
      </View>

      <View className="mb-4">
        <Text className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
          Full Name
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 font-medium"
        />
      </View>

      <View className="mb-4">
        <Text className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
          Email
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 font-medium"
        />
      </View>
    </ScrollView>
  );
};

export default Profile;
