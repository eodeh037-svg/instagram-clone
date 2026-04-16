import { Post } from "../types/post";

export const dummyPosts: Post[] = [
  {
    id: "1",
    user: "Emmanuel",
    avatar: "https://i.pravatar.cc/100?img=1",
    image: "https://picsum.photos/500/500",
    caption: "First post 🔥",
    likes: 12,
    liked: false, // ✅ FIX
    createdAt: "2h ago",
  },
  {
    id: "2",
    user: "John",
    avatar: "https://i.pravatar.cc/100?img=2",
    image: "https://picsum.photos/500/501",
    caption: "Loving React Native 📱",
    likes: 30,
    liked: false, // ✅ FIX
    createdAt: "5h ago",
  },
];