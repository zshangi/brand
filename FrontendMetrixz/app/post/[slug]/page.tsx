// app/post/[slug]/page.tsx
import Image from "next/image";
import { Metadata } from "next";
import React from "react";

type Props = {
  params: { slug: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

async function fetchBlogDetail(slug: string) {
  let BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  BASE_URL = BASE_URL.replace(/\/$/, ""); // remove trailing slash

  const url = `${BASE_URL}/api/v1/blog/blogs/${slug}/`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    console.log("FAILED URL:", url);
    console.log("STATUS:", res.status);
    throw new Error("Failed to fetch blog");
  }

  return res.json();
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const blog = await fetchBlogDetail(params.slug);
    return {
      title: blog.title || "Blog post",
      description: (blog.content || "").slice(0, 160),
    };
  } catch {
    return { title: "Blog post" };
  }
}

export default async function PostPage({ params, searchParams }: Props) {
  const lang = typeof searchParams?.lang === "string" ? searchParams.lang : "en";
    console.log('params',params)

 let blog;
  try {
    blog = await fetchBlogDetail(params.slug);
  } catch (err) {
    console.log("FETCH ERROR:", err);
    return <div className="p-8">Blog not found or an error occurred.</div>;
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      {blog.image && (
        <div className="relative h-64 w-full mb-6">
          <Image src={blog.image} alt={blog.title || ""} fill unoptimized className="object-cover rounded" />
        </div>
      )}

      <div className="text-sm text-gray-500 mb-2">{blog.category}</div>
      <h1 className="text-2xl font-bold mb-4">{blog.title}</h1>

      <div className="text-xs text-gray-400 mb-6">
        {blog.created_at ? new Date(blog.created_at).toLocaleDateString() : ""}
      </div>

      <article className="prose max-w-none">
        {/* If content is HTML from backend, use dangerouslySetInnerHTML.
            Ensure content is sanitized server-side to avoid XSS. */}
        <div dangerouslySetInnerHTML={{ __html: blog.content || "" }} />
      </article>

      <div className="mt-6">
        <strong>Tags:</strong>{" "}
        {Array.isArray(blog.tags) && blog.tags.length ? blog.tags.join(", ") : "—"}
      </div>
    </main>
  );
}
