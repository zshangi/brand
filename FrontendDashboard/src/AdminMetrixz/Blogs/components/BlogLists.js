import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BlogList = ({onEdit}) => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = () => {
    axios.get("/api/v1/blog/blogs/?lang=fa")
      .then(res => setBlogs(res.data))
      .catch(err => console.log(err));
  };

  const deleteBlog = (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    axios.delete(`/api/v1/blog/blogs/${id}/delete/`)
      .then(() => {
        setBlogs(blogs.filter(b => b.id !== id)); // ✅ Remove from UI
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="w-full space-y-4  rounded p-[10px]">
            <div className='text-[20px] font-bold text-[#808080] h-[40px] border-b '> بلاگ</div>
            {blogs.map(blog => (
        <div 
          key={blog.id}
          className="flex justify-between items-center p-4  border-r-[4px] border-[#8e54e9] rounded-[20px] "
        >
          <div>
            <h3 className="text-lg font-bold">{blog.title}</h3>
            <p className="text-gray-500 text-sm">{blog.slug}</p>
          </div>
          <div>
          <img src={blog.image} className='w-[70px] h-auto' />

          </div>

          <div className="flex gap-4">
            {/* ✅ Edit Button */}
     <button
      className="px-4 py-2 bg-[#8e54e9] text-[#fff]  rounded hover:bg-[#fff]"
     onClick={() => onEdit(blog)}>ویرایش</button>


            {/* ✅ Delete Button */}
            <button
              onClick={() => deleteBlog(blog.id)}
              className="px-4 py-2 bg-whi text-[#8e54e9]  rounded hover:bg-[#8e54e9] border border-[#8e54e9]"
            >
              حذف
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
