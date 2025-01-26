import React from 'react'
import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const InboxTable = (props) => {
    const { t } = useTranslation(['public', 'inbox']);

    const inbox = props.inbox

    return (
        <div className='flex flex-col w-[100%] h-[700px] rounded-[12px] pl-[56px] pr-[56px] space-y-2 ' >





            {inbox.map((item, index) => (
                <div key={index} className="flex  flex-col w-full justify-start items-start h-fit border p-4 space-y-4  border-[#DCD9FF] rounded-[8px] hover:bg-white ">

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse  ">
                        <span className='fontBold'>{t('inbox:sender')}:  </span> <span> {item.sender.username}</span>
                    </div>

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse   ">
                        <span className='fontBold'>{t('inbox:reciever')}: </span> <span> {item.receiver.username}</span>
                    </div>

                    <div className="flex  items-center space-x-1 rtl:space-x-reverse   ">
                        <span className='fontBold'>{t('inbox:subject')}: </span> <span>{item.subject}</span>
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

            ))}



        </div>


    )
}

export default InboxTable
