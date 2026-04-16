import { createContext, useContext, useState, useEffect } from "react";
import { Post } from "../types/post";
import { dummyPosts } from "../data/    dummyPosts";
import AsyncStorage from "@react-native-async-storage/async-storage";

type PostContextType = {
  posts: Post[];
  addPost: (caption: string, image: string) => void;
  toggleLike: (id: string) => void;
};

const PostContext = createContext<PostContextType | null>(null);

export const PostProvider = ({ children }: any) => {
  const [posts, setPosts] = useState<Post[]>([]);

  // Load posts
  useEffect(() => {
    const loadPosts = async () => {
      const stored = await AsyncStorage.getItem("posts");
      if (stored) {
        setPosts(JSON.parse(stored));
      } else {
        setPosts(dummyPosts);
      }
    };
    loadPosts();
  }, []);

  // Save posts
  useEffect(() => {
    AsyncStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (caption: string, image: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      user: "Emmanuel",
      avatar: "https://i.pravatar.cc/100",
      image,
      caption,
      likes: 0,
       liked: false,
      createdAt: "now",
    };

    setPosts((prev) => [newPost, ...prev]);
  };

  const toggleLike = (id: string) => {
  setPosts((prev) =>
    prev.map((post) => {
      if (post.id !== id) return post;

      const newLiked = !post.liked;

      return {
        ...post,
        liked: newLiked,
        likes: newLiked ? post.likes + 1 : post.likes - 1,
      };
    })
  );
};

  return (
    <PostContext.Provider value={{ posts, addPost, toggleLike }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) throw new Error("usePosts must be used inside PostProvider");
  return context;
};