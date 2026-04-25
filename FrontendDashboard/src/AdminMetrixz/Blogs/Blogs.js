import React, { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import BlogLists from './components/BlogLists';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";


const BlogsMetrixz = (props) => {


    const [activeTab, setActiveTab] = useState(1);

    const [blogs, setBlogs] = useState()
    const [dataLoaded, setDataLoaded] = useState(false)
    const [title_fa, setTitle_fa] = useState()
    const [title_en, setTitle_en] = useState()
    const [content_fa, setContent_fa] = useState()
    const [content_en, setContent_en] = useState()
    const [blogImg, setBlogImg] = useState(null);


    const [content, setContent] = useState("");

    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedTags, setSelectedTags] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const startEditBlog = (blog) => {
        setEditingId(blog.id);  // ✅ THIS WAS MISSING
        setTitle_en(blog.title_en || "");

        setTitle_fa(blog.title_fa || "");
        setContent_fa(blog.content_fa || "");
        setContent_en(blog.content_en || "");

        setSelectedCategory(blog.category || "");

        setSelectedTags(
            blog.tags
                ? blog.tags.map(t => t.id ?? t)  // works for objects OR IDs
                : []
        );

        setActiveTab(1);
    };



    useEffect(() => {
        axios.get("/api/v1/blog/categories/?lang=fa").then(res => setCategories(res.data));
        axios.get("/api/v1/blog/tags/?lang=fa").then(res => setTags(res.data));
    }, []);
    useEffect(() => {


        axios.get(`/api/v1/blog/blogs/`)
            .then(response => {
                setBlogs(response.data);
                setDataLoaded(true)

            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);

            });


    }, []);
    const submitBlog = () => {
        const payload = {
            title_fa: title_fa,
            title_en: title_en,
            content_fa: content_fa,
            content_en: content_en,
            category: selectedCategory,
            tags: selectedTags,
            typeLang: 2,
            image:blogImg
        };

        if (editingId) {
            // ✅ EDIT
            axios.patch(`/api/v1/blog/blogs/${editingId}/update/`, payload)
                .then(res => {
                    console.log("Blog updated", res.data);
                    setEditingId(null);
                })
                .catch(err => console.log(err));
        } else {
            // ✅ CREATE
            axios.post("/api/v1/blog/blogs/create/", payload)
                .then(res => console.log("Blog created", res.data))
                .catch(err => console.log(err));
        }
    };

    const fileInputRef = useRef(null);
    const [fileName, setFileName] = useState('');
    const handleFileChange = (e) => {

        let value = e.target.value;
        let file = e.target.files[0];
    
        let fr = new FileReader()
    
        fr.onload = function () {
          let content = "data:" + file.type + ";base64, " + btoa(fr.result)
    
          setFileName(file.name);
          setBlogImg(content);
        }
        fr.readAsBinaryString(file)
    
      };
      const handleButtonClick = () => {
        fileInputRef.current.click();
      };
    

    return (
        <div className='flex flex-col   space-y-[16px] p-[100px] overflow-hidden' style={{ width: '100%' }} >
            <div className='text-[20px] font-bold text-[#808080] h-[40px] border-b border-[#F5F4FF]'>افزودن بلاگ</div>

            <div className={`flex flex-col  w-[100%]  space-y-[48px]`}>

                <Form className='flex flex-col  w-[100%]  items-start justify-center space-y-[24px] text-[12px]  '>

                
                    <div className='flex  w-full space-x-[10px] rtl:space-x-reverse'>
                        <Form.Group Id className="flex flex-col space-y-[8px] w-[50%] " controlId="exampleForm.ControlInput1">
                            <Form.Label className=' text-[13px] text-[#4d4d4d]   '>موضوع<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
                            <div className='relative items-center w-[100%] ' >
                                <Form.Control
                                    type="text"

                                    onChange={(e) => setTitle_fa(e.target.value)}
                                    className="w-[100%] max-w-[400px] pt-2 pb-2  px-[5px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus focus:outline-none  focus:ring-0  "
                                />
                            </div>
                        </Form.Group>

                        <Form.Group Id className="flex flex-col space-y-[8px] w-[50%] " controlId="exampleForm.ControlInput1">
                            <Form.Label className=' text-[13px] text-[#4d4d4d]   '>subject<span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
                            <div className='relative items-center w-[100%] ' >
                                <Form.Control
                                    type="text"

                                    onChange={(e) => setTitle_en(e.target.value)}
                                    className="w-[100%] max-w-[400px] pt-2 pb-2  px-[5px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus focus:outline-none  focus:ring-0  "
                                />
                            </div>
                        </Form.Group>

                    </div>
                    <div className='flex  w-full'>
   
                    <Form.Group className="flex space-x-[8px] rtl:space-x-reverse items-center w-[30%]">
                        <Form.Label>دسته بندی : *</Form.Label>

                        <Form.Select
                            className="bg-[#F5F4FF] p-[5px] rounded "
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="">انتخاب کنید</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name_fa}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <div className="custom-file-input w-[30%] ">
                        <span>تصویر:</span>
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                    <div className="file-name">
                      {fileName}
                    </div>
                    <button
                      type="button"
                      className="custom-button"
                      onClick={handleButtonClick}
                    >
                      <img
                        src={'/images/icons/document-download.svg'}
                        alt="Choose File"
                      />
                    </button>
                  </div>
                  <img src={blogImg} className='w-[70px] h-auto' />

                </div>
                <Form.Group className="flex space-x-[8px] w-[30%] items-center">
                        <Form.Label>تگ‌ها : *</Form.Label>

                        <Form.Control
                            as="select"
                            multiple
                            className=" flex border border-[#F5F4FF] h-[120px] rounded p-[5px] space-y-[4px]"
                            onChange={(e) => {
                                const values = Array.from(e.target.selectedOptions, opt => opt.value);
                                setSelectedTags(values);
                            }}
                        >
                            {tags.map(tag => (
                                <option key={tag.id} value={tag.id} className='bg-[#F5F4FF]'>
                                    {tag.name_fa}
                                </option>
                            ))}
                        </Form.Control>
                    </Form.Group>

</div>
              

                    <Form.Group className="flex flex-col space-y-[8px] w-full">
                        <Form.Label className=' text-[13px] text-[#4d4d4d]'>محتوا *</Form.Label>


                        <ReactQuill
                            theme="snow"
                            value={content_fa}
                            onChange={setContent_fa}
                            formats={["direction", "align", "bold", "italic"]}
                            modules={{
                                clipboard: {
                                    matchVisual: false,
                                },
                            }}
                            className="rtl-editor"
                            style={{ height: "250px", marginBottom: "50px" }}

                        />

                    </Form.Group>

                    <Form.Group className="flex flex-col space-y-[8px] w-full">
                        <Form.Label className=' text-[13px] text-[#4d4d4d]'>content *</Form.Label>


                        <ReactQuill
                            theme="snow"
                            value={content_en}
                            onChange={setContent_en}
                            formats={["direction", "align", "bold", "italic"]}
                            modules={{
                                clipboard: {
                                    matchVisual: false,
                                },
                            }}
                            className="rtl-editor"
                            style={{ height: "250px", marginBottom: "50px" }}

                        />

                    </Form.Group>
                 
    
                  



                </Form>

                <div className='flex  w-[100%]  float-end justify-end'>
                    <Button onClick={submitBlog}       className="w-[100px] px-4 py-2 bg-[#8e54e9] text-[#fff]  rounded hover:bg-[#fff]"
                    >
                        {editingId ? "ویرایش" : "ثبت"}
                    </Button>


                </div>


            </div>

            {dataLoaded ?


                <BlogLists blogs={blogs} onEdit={startEditBlog} />



                :
                <div>Loading</div>
            }

        </div>
    )
}

export default BlogsMetrixz
