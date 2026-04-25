


import Link from "next/link";
import Image from "next/image";
import { IoMdArrowDropright } from "react-icons/io";
import { useLanguage } from "../LanguageContext";
import { BlogPost } from "../../types/blog"
import { sanitizeRichText } from "../../app/utils/textUtils"
import { useState, useEffect } from 'react';


interface SingleBlogProps {
  blog: BlogPost;
  withDivider?: boolean;
  width?: string;
}

const SingleBlog: React.FC<SingleBlogProps> = ({ blog, withDivider = true, width = "w-full" }) => {
  const { locale } = useLanguage();

  const contentPreview = blog.content && blog.content.length > 100
    ? blog.content.slice(0, 100) + "..."
    : blog.content || "";
    const [sanitizedContent, setSanitizedContent] = useState('');

    useEffect(() => {
      // Only run in browser
      if (typeof window !== 'undefined' && blog.content) {
        let plainText = sanitizeRichText(blog.content).substring(0, 100).trim() + '...';

        setSanitizedContent(plainText);
      }
    }, [blog.content]);

  return (
    <div className="flex flex-col space-y-[8px] w-[300px] min-w-[300px] h-full group relative rounded-[8px] bg-[#f4f5ff]">
      
        <div className="flex space-y-[8px]  h-[150px]">
        <img
          src={blog.image || ''}
          // unoptimized
          alt="image"
          // fill
          className="rounded-tl-[8px] rounded-tr-[8px]"
        /> 
        </div>


      <div className="flex flex-col space-y-[8px] p-[10px] ">
     

        <h3 className="h-[25px]">
         <Link href={`/post/${blog.slug}`}

            className="flex  font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary h-[50px] bg-[#f4f5ff]"
          >
           <IoMdArrowDropright color="#7777fc" size={20} />   {blog.title}
          </Link>
        </h3>
        <div
                className="prose max-w-none text-justify text-[10px] font-[500] fa-font"
                dangerouslySetInnerHTML={{ __html: sanitizedContent }}

              />

            
        <div className="text-[#020202] text-[8px]">
          <span className="float-end">
            {blog.created_at ? new Date(blog.created_at).toLocaleDateString() : ""}
          </span>
        </div>



      </div>

      {withDivider && <div className="border-t border-gray-300 mt-4"></div>}
    </div>
  );
};
export default SingleBlog;
