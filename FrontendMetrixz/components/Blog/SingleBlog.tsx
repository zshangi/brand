import { Blog } from "../../types/blog";
import Image from "next/image";
import Link from "next/link";
import { IoMdArrowDropright } from "react-icons/io";

interface SingleBlogProps {
  blog: Blog;
  backgroundColor?: string; // Custom background color
  className?: string; // Additional custom class names
  hideTags?: boolean; // Option to hide tags
  customTitleSize?: string; // Custom title size
  withDivider?: boolean; // Option to add a divider under each row
  width? :string;
  lang? :string
}

const SingleBlog: React.FC<SingleBlogProps> = ({
  blog,
  backgroundColor = "#f4f5ff", // Default background color
  className = "",
  hideTags = false,
  customTitleSize = "text-[15px]",
  withDivider = true,
  width = "w-full",
  lang = ""
}) => {
  const { id, title, image, paragraph, author, tags, publishDate } = blog;

  return (
    <div
      className={`flex flex-col space-y-[8px] ${width} w- md:w-full h-[full] group relative rounded-[8px] ${className}`}
      style={{ backgroundColor }}
    >
      {/* Blog Image */}
      <Link
       href={`/${lang}/blog/${id}`}
        className="relative block aspect-[37/22] w-full"
      >
        <Image
          src={image}
          unoptimized
          alt="image"
          fill
          className="rounded-tl-[8px] rounded-tr-[8px]"
        />
      </Link>

      {/* Blog Content */}
      <div className="flex flex-col space-y-[8px] p-[16px] h-[150px]">
        {/* Tags */}
        {!hideTags && (
          <div className="flex text-[#8686868] text-[12px]">
            <IoMdArrowDropright color="#7777fc" size={20} /> {tags[0]}
          </div>
        )}

        {/* Title */}
        <h3>
          <Link
            href={`/blog/${id}`}
            className={`mb-4 block ${customTitleSize} font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary h-[50px]`}
          >
            {title}
          </Link>
        </h3>

        {/* Publish Date */}
        <div className="text-[#8686868] text-[8px]">
          <span className="float-end">{publishDate}</span>
        </div>
      </div>

      {/* Divider */}
      {withDivider && <div className="border-t border-gray-300 mt-4"></div>}
    </div>
  );
};

export default SingleBlog;
