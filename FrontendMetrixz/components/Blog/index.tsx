"use client";

import React, { useEffect, useState } from "react";
import SingleBlog from "./SingleBlog";
import { useLanguage } from "../LanguageContext";
import { BlogPost } from "../../types/blog"


const Blog: React.FC = () => {
  const { locale } = useLanguage();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const lang = locale === "fa" ? "fa" : "en";

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    // adjust BASE_URL to where your Django API runs
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    fetch(`${BASE_URL}/api/v1/blog/blogs/?lang=${lang}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch blogs");
        return res.json();
      })
      .then((data: BlogPost[]) => {
        if (!mounted) return;
        setBlogs(data);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [locale]);

  if (loading) return <div className="p-4">Loading blogs...</div>;

  if (!blogs.length) return <div className="p-4">No blogs found</div>;

  return (
    <div className="flex h-[300px] space-x-[16px] p-[20px] overflow-x-auto overflow-y-hidden rtl:space-x-reverse">
      {blogs.map((blog) => (
        <SingleBlog key={blog.id} blog={blog} withDivider={false} />
      ))}
    </div>
  );
};

export default Blog;
