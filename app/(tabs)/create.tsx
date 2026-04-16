import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useState } from "react";
import { usePosts } from "../context/PostContext";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

export default function Create() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const { addPost } = usePosts();

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
    });

    if (!res.canceled) {
      setImage(res.assets[0].uri);
    }
  };

  const post = () => {
    if (!caption || !image) return;
    setCaption("")
    addPost(caption, image);
    router.push("/(tabs)/FeedScreen");
  };

  return (
    <View className="flex-1 bg-black px-4 pt-12">

      <Text className="text-white text-2xl font-bold mb-4">
        New Post
      </Text>

      <TouchableOpacity
        onPress={pickImage}
        className="bg-gray-800 p-4 rounded-xl mb-4"
      >
        <Text className="text-white text-center">
          Pick Image
        </Text>
      </TouchableOpacity>

      <TextInput
        placeholder="Write caption..."
        placeholderTextColor="#aaa"
        value={caption}
        onChangeText={setCaption}
        className="bg-gray-900 text-white p-3 rounded-xl mb-4"
      />

      <TouchableOpacity
        onPress={post}
        className="bg-pink-600 p-4 rounded-xl"
      >
        <Text className="text-white text-center font-bold">
          Share
        </Text>
      </TouchableOpacity>

    </View>
  );
}