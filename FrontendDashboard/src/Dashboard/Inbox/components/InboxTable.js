import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { MdOutlineMarkEmailUnread, MdOutlineArchive, MdDeleteOutline } from "react-icons/md";
import { GoRead } from "react-icons/go";
import axios from 'axios';
import { Link } from 'react-router-dom';

const InboxTable = ({ inbox, setInbox }) => {
    const { t } = useTranslation(['public', 'inbox']);
    const [selectedItems, setSelectedItems] = useState([]);
    const [hoveredIndex, setHoveredIndex] = useState(null);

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

    return (
        <div className='flex flex-col w-[100%] h-[700px] bg-[#FFF] rounded-[12px] pl-[56px] pr-[56px]'>
            <div className='flex justify-between h-[30px] items-center p-2'>
                {/* Select All checkbox */}
                <Form.Check
                    type="checkbox"
                    label={t('inbox:selectAll')}
                    checked={selectedItems.length === inbox.length}
                    onChange={handleSelectAll}
                    className='flex space-x-[8px] rtl:space-x-reverse text-[#8e54e9]'
                />

                {/* Delete Selected button */}
                {selectedItems.length > 0 && (
                    <button className="btn btn-danger" onClick={handleDeleteSelected}>
                                    <MdDeleteOutline size={25} color={'#8e54e9'} />
                                    </button>
                )}
            </div>
 
            <div className="flex flex-col w-full  border border-[#DCD9FF] rounded-lg ">
            {inbox.map((item, index) => (
                    <div
                        key={item.id}
                        className={`flex w-full justify-start items-center h-[51px] border-b border-[#DCD9FF] last:border-b-0 hover:bg-[#f4f5ff]  `}
                      
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="flex items-center w-[5%] px-6 py-4">
                            {/* Select checkbox */}
                            <Form.Check
                                checked={selectedItems.includes(item.id)}
                                onChange={() => handleSelect(item)}
                            />
                        </div>

                        <div className="flex items-center w-[5%] px-6 py-4">
                            {/* Star icon */}
                            <button className="text-[15px] text-yellow-400" onClick={() => handleStar(item.id)}>
                                {item.isStared ? '★' : '☆'}
                            </button>
                        </div>

                        
                        <div className="flex items-center w-[20%] px-6 py-4">
                        <Link  to={`/inbox-details/${item.number_inbox}`}>
                           <span>{item.subject}</span>
                           </Link> 
                        </div>

                        <div className="flex items-center w-[50%] px-6 py-4">
                            <span>{item.content.substring(0, 50)}...</span>
                        </div>

                        <div className="flex justify-center items-center w-[10%] px-6 py-4">
                            <span>{item.createdAt}</span>
                        </div>
                       
                        {/* Hover icons */}
                        {hoveredIndex === index && (
                            <div className="flex items-center space-x-[16px] rtl:space-x-reverse w-[10%]">
                                <button onClick={() => handleRead(item.id)}>
                                    {item.isReaded ? <GoRead /> : <MdOutlineMarkEmailUnread size={20} color={'#8e54e9'} />}
                                </button>
                                <button onClick={() => handleArchive(item.id)}>
                                    <MdOutlineArchive size={20}  color={'#8e54e9'} />
                                </button>
                                <button onClick={() => handleDel(item.id)}>
                                    <MdDeleteOutline size={20}  color={'#8e54e9'}/>
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InboxTable;
