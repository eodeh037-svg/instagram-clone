import { View, Text, FlatList, Image } from "react-native";
import { usePosts } from "../context/PostContext";

export default function Profile() {
  const { posts } = usePosts();

  return (
    <View className="flex-1 bg-black pt-12 px-3">

      {/* HEADER */}
      <Text className="text-white text-2xl font-bold">
        Emmanuel
      </Text>

      <Text className="text-gray-400 mb-4">
        {posts.length} posts
      </Text>

      {/* GRID */}
      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.image }}
            className="w-1/3 h-28"
          />
        )}
      />
    </View>
  );
}