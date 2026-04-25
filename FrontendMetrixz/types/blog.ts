type Author = {
  name: string;
  image: string;
  designation: string;
};

export type Blog = {
  id: number;
  title: string;
  slug?: string;
  created_at?: string;
  image?: string | null;   // ✅ Fix here
  category?: string;
  content?: string;
};
export interface BlogPost {
  id: number;
  title: string;
  slug?: string;
  created_at?: string;
  image?: string | null;
  category?: string;
  content?: string;
}
