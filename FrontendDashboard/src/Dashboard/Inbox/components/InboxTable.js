import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { MdOutlineMarkEmailUnread, MdOutlineArchive, MdDeleteOutline } from "react-icons/md";
import { GoRead } from "react-icons/go";
import axios from 'axios';
import { Link } from 'react-router-dom';
import InboxCart from './InboxCart';

const InboxTable = ({ inbox, setInbox }) => {
    const { t } = useTranslation(['public', 'inbox']);
    const [selectedItems, setSelectedItems] = useState([]);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [opendetails, setOpendetails] = useState(false);

    // Toggle select item
    const handleSelect = (item) => {
        setSelectedItems(prev =>
            prev.includes(item.id)
                ? prev.filter(id => id !== item.id)
                : [...prev, item.id]
        );
    };

    // Toggle select all
    const handleSelectAll = () => {
        if (selectedItems.length === inbox.length) {
            setSelectedItems([]); // Deselect all
        } else {
            setSelectedItems(inbox.map(item => item.id)); // Select all
        }
    };

    // Delete selected items
    const handleDeleteSelected = () => {
        const requests = selectedItems.map(id =>
            axios.post(`/api/v1/inbox/del/${id}/`)
        );

        Promise.all(requests)
            .then(() => {
                // Filter out deleted items from inbox
                setInbox(inbox.filter(item => !selectedItems.includes(item.id)));
                setSelectedItems([]); // Clear selection
            })
            .catch(error => console.error('Error deleting selected items:', error));
    };

    const handleRead = (id) => {
        axios.post(`/api/v1/inbox/read/${id}/`)
            .then((response) => setInbox(response.data))
            .catch((error) => console.error('Error updating read status:', error));
    };

    const handleArchive = (id) => {
        axios.post(`/api/v1/inbox/archive/${id}/`)
            .then((response) => setInbox(response.data))
            .catch((error) => console.error('Error updating archive status:', error));
    };

    const handleStar = (id) => {
        axios.post(`/api/v1/inbox/star/${id}/`)
            .then((response) => setInbox(response.data))
            .catch((error) => console.error('Error updating star status:', error));
    };

    const handleDel = (id) => {
        axios.post(`/api/v1/inbox/del/${id}/`)
            .then((response) => setInbox(response.data))
            .catch((error) => console.error('Error deleting item:', error));
    };


      const [inboxDetails, setInboxDetails] = useState()
     
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        
const handledetails = (id) => {
  setOpendetails(true);
  axios
    .get(`/api/v1/inbox/${id}/`) // Now using numeric ID
    .then((response) => {
      const fetchedInbox = response.data;
      setInboxDetails(fetchedInbox);
    })
    .catch((error) => {
      console.error('Error fetching inbox details:', error);
      setOpendetails(false); // Close modal if error
      alert(t('inbox:error_loading')); // Optional user feedback
    });
};

    return (
        
        <div className='flex flex-col w-[100%]  bg-[#FFF] rounded-[12px] px-[56px] '>
          {inbox.length > 0 &&
            <div className='flex justify-start h-[30px] items-center  px-[15px] py-[20px] '>
                {/* Select All checkbox */}

                <Form.Check className={`flex items-center space-x-[6px] rtl:space-x-reverse`}>
                    <Form.Check.Input
                        type="checkbox"
                        checked={selectedItems.length === inbox.length}
                        onChange={handleSelectAll}
                        className="custom-checkbox"
                    />
                    <Form.Check.Label>{t('inbox:selectAll')}</Form.Check.Label>

                </Form.Check>

                {/* Delete Selected button */}
                {selectedItems.length > 0 && (
                    <button className="btn btn-danger" onClick={handleDeleteSelected}>
                        <MdDeleteOutline size={25} color={'#8e54e9'} />
                    </button>
                )}
            </div>
}

            <div className="flex flex-col w-full py-[20px]  rounded-lg ">
                {inbox.map((item, index) => (
                    <div className='flex flex-col space-y-[10px]'>
                    <div
                        key={item.id}
                        className={`flex w-full justify-start items-center h-[60px] px-[15px]  rounded-[4px] py-[30px] border-b border-[#DCD9FF] last:border-b-0 hover:bg-[#f4f5ff]  `}

                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="flex items-center w-[30px] ">
                            {/* Select checkbox */}


                            <Form.Check className={`flex items-center space-x-[6px] rtl:space-x-reverse`}>
                                <Form.Check.Input
                                    type="checkbox"

                                    checked={selectedItems.includes(item.id)}
                                    onChange={() => handleSelect(item)}
                                    className="custom-checkbox"
                                />
                            </Form.Check>
                        </div>

                        <div className={`flex items-center w-[50px]  justify-center ltr:border-l-[5px] rtl:border-r-[5px] rounded-[3px] h-[40px]
                             ${(() => {
                                const colors = ['#75AAFF', '#FFC701', '#04D826', '#8E54E9'];
                                const color = colors[index % colors.length];
                                return `ltr:border-l-[${color}] rtl:border-r-[${color}]`;
                            })()}
                            `}>
                            {/* Star icon */}
                            <button className="text-[18px] text-yellow-400" onClick={() => handleStar(item.id)}>
                                {item.isStared ? '★' : '☆'}
                            </button>
                        </div>


                        <div className="flex items-center w-[300px] ">
<button onClick={() => setOpendetails(!opendetails)}>
                                    <span>{item.subject}</span>
                            </button>
                        </div>

                        <div className="flex items-center w-[500px] px-6 py-4">
                            <span>{item.content.substring(0, 50)}...</span>
                        </div>

                        <div className="flex justify-center items-center w-[50px] px-6 py-4">
                            <span>{item.createdAt}</span>
                        </div>

                        {/* Hover icons */}
                        {hoveredIndex === index && (
                            <div className="flex items-center space-x-[16px] rtl:space-x-reverse w-[calc(100%-950px)]">
                                <button onClick={() => handleRead(item.id)}>
                                    {item.isReaded ? <GoRead /> : <MdOutlineMarkEmailUnread size={20} color={'#8e54e9'} />}
                                </button>
                                <button onClick={() => handleArchive(item.id)}>
                                    <MdOutlineArchive size={20} color={'#8e54e9'} />
                                </button>
                                <button onClick={() => handleDel(item.id)}>
                                    <MdDeleteOutline size={20} color={'#8e54e9'} />
                                </button>
                            </div>
                        )}
                    </div>
                    {opendetails &&
                                    <div key={index} className="flex  flex-col w-full justify-start items-start h-fit p-4 space-y-4  bg-[#f4f5ff] rounded-[8px] hover:bg-white ">

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse  ">
                        <span className=' '>{t('inbox:sender')}:  </span> <span> ادمین سیستم</span>
                    </div>

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse   ">
                        <span className=' '>{t('inbox:reciever')}: </span> <span> {item.receiver.username}</span>
                    </div>

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse   ">
                        <span className=' '>{t('inbox:subject')}: </span> <span>{item.subject}</span>
                    </div>

                    <div className="flex  items-center ">
                        <div className="flex flex-col text-left rtl:text-right">
                            <span>{item.content}</span>
                        </div>
                    </div>


                    <div className="flex justify-center items-center  ">
                        <span>{item.createdAt}</span>
                    </div>

                   

                </div>
}
                  </div>
                  
                ))}
            </div>
        </div>
    
    );
};

export default InboxTable;
