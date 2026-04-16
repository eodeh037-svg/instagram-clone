export type Post = {
  id: string;
  user: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  liked: boolean; // ✅ NEW
  createdAt: string;
};