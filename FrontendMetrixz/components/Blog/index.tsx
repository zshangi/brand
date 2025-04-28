"use client";

import { useEffect, useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import { useLanguage } from "../LanguageContext";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  created_at: string;
  category: string;
  image: string;
  content:string
}

const Blog: React.FC = () => {
  const { locale } = useLanguage(); // Get the current locale
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/v1/blog/blogs/?lang=${locale}`);
        const data = await response.json();
        setBlogs(data);
        console.log(blogs)
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, [locale]); // Re-fetch when language changes

  return (
    <div className="flex flex-col space-y-[32px] items-center md:items-start containerHero h-[450px] bg-[#FFF] mt-[32px] fa-font">
      <div className="flex w-full space-x-[40px] justify-center rtl:space-x-reverse overflow-x-auto overflow-y-hidden">
        {blogs.map((blog) => (
          <div key={blog.id} className="w-[350px]">
            <SingleBlog blog={blog} withDivider={false} width="w-[350px]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
