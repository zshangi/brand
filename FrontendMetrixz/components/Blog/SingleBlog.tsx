


import Link from "next/link";
import Image from "next/image";
import { IoMdArrowDropright } from "react-icons/io";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  created_at: string;
  image: string;
  category: string;
  content: string;  // Added content to the interface
}

interface SingleBlogProps {
  blog: BlogPost;
  withDivider?: boolean;
  width?: string;
}

const SingleBlog: React.FC<SingleBlogProps> = ({ blog, withDivider = true, width = "w-full" }) => {
  // Slice content to show only the first 150 characters
  const contentPreview = blog.content?.length > 100 ? blog.content.slice(0, 100) + "..." : blog.content;

  return (



<div
      className={`flex flex-col space-y-[8px] ${width} w- md:w-full h-[full] group relative rounded-[8px] bg-[#f4f5ff]`}
    >
      {/* Blog Image */}
      <Link
       href=""
        className="relative block aspect-[37/22] w-full"
      >
        <Image
          src={`http://localhost:8000/images/${blog.image}`}
          unoptimized
          alt="image"
          fill
          className="rounded-tl-[8px] rounded-tr-[8px]"
        />
      </Link>

      {/* Blog Content */}
      <div className="flex flex-col space-y-[8px] p-[16px] h-[150px]">
        {/* Tags */}
          <div className="flex text-[#8686868] text-[12px]">
            <IoMdArrowDropright color="#7777fc" size={20} /> {blog.category}
          </div>
       

        {/* Title */}
        <h3>
          <Link
            href={`/post/${blog.slug}`}
            className={`mb-4 block  font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary h-[50px] bg-[#f4f5ff]`}
          >
            {blog.title}
          </Link>
        </h3>

        {/* Publish Date */}
        <div className="text-[#8686868] text-[8px]">
          <span className="float-end">{new Date(blog.created_at).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Divider */}
      {withDivider && <div className="border-t border-gray-300 mt-4"></div>}
    </div>
  );
};

export default SingleBlog;
