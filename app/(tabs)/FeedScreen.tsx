
import { usePosts } from "../context/PostContext";
import PostCard from "../components/PostCard";
import { ScrollView, Image, Text, View, FlatList } from "react-native";

const stories = [
  "https://i.pravatar.cc/100?img=1",
  "https://i.pravatar.cc/100?img=2",
  "https://i.pravatar.cc/100?img=3",
  "https://i.pravatar.cc/100?img=4",
];

export default function Feed() {
  const { posts } = usePosts();

  return (
    <View className="flex-1 bg-black pt-12">

      {/* HEADER */}
      <View className="px-4 mb-3">
        <Text className="text-white text-2xl font-bold">
          Instagram
        </Text>
      </View>
      <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  className="mb-4"
>
  {stories.map((img, i) => (
    <View key={i} className="mr-3 items-center">
      <Image
        source={{ uri: img }}
        className="w-16 h-16 rounded-full border-2 border-pink-500"
      />
      <Text className="text-white text-xs mt-1">
        user{i + 1}
      </Text>
    </View>
  ))}
</ScrollView>

      {/* FEED */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <PostCard post={item} />}
      />
    </View>
  );
}