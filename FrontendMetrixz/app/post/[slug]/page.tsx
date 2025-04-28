
import Image from "next/image";
import { headers } from "next/headers";
export const dynamic = 'force-dynamic'; // <-- Add this here

import { useLanguage } from "../../../components/LanguageContext";
const getPostData = async (slug: string, locale: string) => {
  try {
    const response = await fetch(`http://localhost:8000/api/v1/blog/blogs/${slug}/?lang=${locale}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Error fetching post data:", response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
};



const BlogPostPage = async ({ params }: { params: { slug: string } }) => {
  const locale = headers().get("accept-language")?.split(",")[0] || "en"; // Default to English if not found

  console.log("Server-side rendering for slug:", params.slug, "Locale:", locale);

  const post = await getPostData(params.slug, locale);

  if (!post) return <div>Post not found</div>;

  return (
    <div className="containerHero fa-font relative h-fit w-full pt-[180px] md:pt-[200px] pb-[50px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-[335px] w-full">
        <Image
          src={"/images/common/backtop_rtl_pricing.png"}
          unoptimized
          fill
          alt="Background Image"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      <div className="flex z-20 w-full flex-col items-start space-y-[50px] h-fit">
        <div className="flex z-20 w-full flex-col items-center text-justify space-y-[30px] ltr:md:items-start ltr:md:text-left rtl:md:items-start rtl:md:text-right">
          <div className="p-4">
            <div className="w-[calc(100%-350px)] justify-start">
              <h1 className="text-3xl font-bold">{post.title}</h1>
              <p className="text-gray-500 mb-4">{post.category}</p>
              <img
                src={`http://localhost:8000/images/${post.image}`}
                alt={post.title}
                className="w-full max-h-[500px] object-cover rounded-lg"
              />
              <div className="mt-6 text-lg" dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>
            <div className="flex w-[350px] justify-start"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;


