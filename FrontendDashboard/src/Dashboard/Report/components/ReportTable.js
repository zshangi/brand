import React from 'react'
import { Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const ReportTable = (props) => {
    const { t } = useTranslation(['public','report']);

    const reports = props.reports

    return (
        <div className='flex flex-col w-[100%] h-[700px] bg-[#F5F4FF] rounded-[12px] pl-[56px] pr-[56px] ' >
            <div className=' w-[100%] h-[93px] '>
                <div className='flex justify-start items-center w-[50%]  h-[93px] float-left rtl:float-right'>
             


                <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
  <div className="relative items-center w-[100%]">
    <img
      src={'/images/icons/search-normal.svg'}
      className="absolute ltr:left-[16px] rtl:right-[16px] top-[12px]"
    />
    <Form.Control
      type="text"
      placeholder={t('report:searchReport')}
    
      className={`flex justify-center items-center pl-[36px] pr-[36px] h-[37px] w-[90%] text-left rtl:text-right bg-[#DCD9FF] rounded-[100px] focus:outline-none focus:ring-0 text-[12px] text-[#8E54E9] font-[400] placeholder-[#8E54E9]`}
    />
  </div>
</Form.Group>


                </div>

                <div className='w-[50%] float-right rtl:float-left'>
                </div>
            </div>

            <div className='flex flex-col w-[100%] h-[800px] border-t border-t-1 border-[#DCD9FF] p-2'>

                <div className="flex w-full justify-start items-center  border-b border-b-1 border-[#DCD9FF] h-[40px] text-[14px] font-[700] text-[#4d4d4d]  ">
                    <div className="flex  items-center  w-[5%] px-6 py-4">
                        {t('report:row')}
                    </div>
                    <div className="flex  items-center  w-[15%] px-6 py-4">
                    {t('report:name')}
                    </div>
                    <div className="flex  items-center  w-[15%] px-6 py-4">
                    {t('report:company')}
                    </div>
                    <div className="flex  items-center  w-[15%] px-6 py-4">
                    {t('report:brand')}
                    </div>
                    <div className="flex  items-center  w-[15%] px-6 py-4">
                    {t('report:dataseries')}
                    </div>

                    <div className="flex w-[20%] px-6 py-4 justify-center items-center">
                    {t('report:requestdate')}
                    </div>

                    <div className="flex w-[20%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                    {t('report:dateseen')}
                    </div>
                    <div className="flex justify-center w-[20%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                    {t('public:download')}
                    </div>
                </div>

                {reports.map((item, index) => (

                    <div key={index} className="flex w-full justify-start items-center h-[51px] border-b border-b-1 border-[#DCD9FF] rounded-t-[8px] hover:bg-white ">
                        <div className="flex  items-center  w-[5%] px-6 py-4">
                            {index + 1}
                        </div>

                        <div className="flex  items-center  w-[15%] px-6 py-4">
                            <span>{item.report.name}</span>
                        </div>
                        <div className="flex  items-center  w-[15%] px-6 py-4">
                            <div className="flex flex-col text-left">
                                <span>{item.brandprofile.company.name}</span>
                            </div>
                        </div>
                        <div className="flex  items-center  w-[15%] px-6 py-4">
                            <div className="flex flex-col text-left">
                                <span>{item.brandprofile.name}</span>
                            </div>
                        </div>

                        <div className="flex  items-center  w-[15%] px-6 py-4">
                            <div className="flex flex-col text-left">
                                <span>{item.name}</span>
                            </div>
                        </div>

                        <div className="flex justify-center items-center w-[20%] px-6 py-4">
                                <span>{format(item.createdAt, 'dd MMM. yyyy')}</span>
                        </div>
                      
                        <div className="flex justify-center items-center w-[20%] px-6 py-4">
                        </div>
                        <div className="flex justify-center w-[20%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                        {item.reportSubmit ?
                      <a href={item?.report?.file} download={'file'} className="text-blue-500">
                       {t('public:download')}
                    </a>
                      :
                      <div></div>

                    }
                         </div>
                    </div>
                ))}



            </div>


        </div>
    )
}

export default ReportTable
