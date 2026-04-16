import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { usePosts } from "../context/PostContext";
import { useRef, useState } from "react";

export default function PostCard({ post }: any) {
  const { toggleLike } = usePosts();
  const lastTap = useRef(0);

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const [localComments, setLocalComments] = useState<string[]>([]);

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 250;

    if (now - lastTap.current < DOUBLE_PRESS_DELAY) {
      if (!post.liked) toggleLike(post.id);
    }

    lastTap.current = now;
  };

  const addComment = () => {
    if (!commentText.trim()) return;

    setLocalComments((prev) => [...prev, commentText]);
    setCommentText("");
  };

  return (
    <View className="mb-6 bg-black">

      {/* IMAGE */}
      <TouchableOpacity activeOpacity={1} onPress={handleDoubleTap}>
        <Image source={{ uri: post.image }} className="w-full h-96" />
      </TouchableOpacity>

      {/* ACTIONS */}
      <View className="px-3 py-2 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => toggleLike(post.id)}>
          <Text className="text-2xl">
            {post.liked ? "❤️" : "🤍"}
          </Text>
        </TouchableOpacity>

        <Text className="text-gray-300">
          {post.likes} likes
        </Text>

        <TouchableOpacity onPress={() => setShowComments(!showComments)}>
          <Text className="text-white">💬</Text>
        </TouchableOpacity>
      </View>

      {/* CAPTION */}
      <View className="px-3 pb-2">
        <Text className="text-white">
          <Text className="font-bold">{post.user} </Text>
          {post.caption}
        </Text>
      </View>

      {/* COMMENTS SECTION (INSTAGRAM STYLE) */}
      {showComments && (
        <View className="px-3 pb-4">

          {/* INPUT */}
          <View className="flex-row items-center bg-gray-900 rounded-xl px-3 py-2 mb-2">
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Add a comment..."
              placeholderTextColor="#aaa"
              className="flex-1 text-white"
            />

            <TouchableOpacity onPress={addComment}>
              <Text className="text-indigo-400 font-bold ml-2">
                Post
              </Text>
            </TouchableOpacity>
          </View>

          {/* COMMENTS LIST */}
          {localComments.map((c, i) => (
            <Text key={i} className="text-gray-300 text-sm mb-1">
              💬 {c}
            </Text>
          ))}

        </View>
      )}
    </View>
  );
}