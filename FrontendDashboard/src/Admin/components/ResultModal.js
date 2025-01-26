import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';


const ResultModal = (props) => {
    const { t } = useTranslation('admin');
    const [reportName, setReportName] = useState('')
    const datasery = props.datasery
    const onclick = props.onclick
    const [resume, setResume] = useState(null);
    const fileInputRef = useRef(null);
    const fileInputRefResume = useRef(null);
    const [showForm, setShowForm] = useState(true)

    const [fileNameResume, setFileNameResume] = useState('');
    const handleFileChangeResume = (e) => {

        let value = e.target.value;
        let file = e.target.files[0];

        let fr = new FileReader()

        fr.onload = function () {
            let content = "data:" + file.type + ";base64, " + btoa(fr.result)

            setFileNameResume(file.name);
            setResume(content);
        }
        fr.readAsBinaryString(file)

    };



    const handleButtonResumeClick = () => {
        fileInputRefResume.current.click();
    };
    const handleSubmitReport = () => {

        const url = '/api/v1/report/add-report/'
        const data = {
            'datasery': datasery,
            'name': reportName,
            'file': resume,
        }
        axios.post(url, data)
            .then(response => {
                setShowForm(false)

            })
            .catch(error => {
                console.error('Error creating brand profile:', error);
            });



    }




    return (
        <>
            <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4d4d4d]">
                <div className="relative w-[446px] h-fit my-1" >
                    {showForm ?

                        <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] h-[400px]  bg-[#F5F4FF] outline-none focus:outline-none">
                            <div className=" flex flex-col justify-center items-center space-y-[16px] p-[24px] text-center">
                                <div className='w-full justify-start'>
                                    <img onClick={onclick} src={'/images/icons/close-square.svg'} />
                                </div>
                                <img src="/images/icons/message-tick.svg" style={{ width: '32px', height: '32px' }} />

                                <span className="text-[18px] fontBold text-[#4d4d4d]">  {t('admin:reportModalTitle')}</span>



                                <div className="flex  flex-col text-left rtl:text-right   ">
                                    <Form noValidate onSubmit={handleSubmitReport}>
                                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                            <Form.Label className='text-[14px] fontBold'>{t('admin:reportName')}<span className='text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
                                            <div className='relative items-center w-[395px]  mt-2' >
                                                <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                                                <Form.Control
                                                    type="email"
                                                    controlId="validationCustom01"
                                                    required
                                                    value={reportName}
                                                    onChange={(e) => setReportName(e.target.value)}
                                                    className="w-[100%] max-w-[470px] pt-2 pb-2 ltr:pl-[56px] rtl:pr-[56px] h-[37px] bg-[#FFF] rounded-[4px] focus:outline-none  focus:ring-0 custom-placeholder"
                                                    style={{ background: '#fff !important' }}
                                                />
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                            <Form.Label className='text-[14px] fontBold'>{t('admin:fileReport')}<span className='text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>
                                            <div className="custom-file-input space-x-2">
                                                <input
                                                    type="file"
                                                    ref={fileInputRefResume}
                                                    className="hidden"
                                                    onChange={handleFileChangeResume}
                                                />
                                                <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                                                    <div className="file-name bg-white">
                                                        {fileNameResume || t('addBusiness:q7placeholder')}
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="custom-button"
                                                        onClick={handleButtonResumeClick}
                                                    >
                                                        <img
                                                            src={'/images/icons/document-download.svg'}
                                                            alt="Choose File"
                                                        />
                                                    </button>
                                                </div>
                                                {fileNameResume && (
                                                    <a href={resume} download={fileNameResume} className="text-blue-500">
                                                        download
                                                    </a>
                                                )}
                                            </div>
                                        </Form.Group>

                                        <Button
                                            className="w-full h-[37px] rounded text-white background-transparent  outline-none focus:outline-none mb-1 bg-[#8E54E9] hover:bg-[#6200EE] text-[14px] fontBold"
                                            type="submit"
                                        >
                                            {t('public:submit')}
                                        </Button>

                                    </Form>

                                </div>


                            </div>

                        </div>
                        :
                        <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] h-[400px]  bg-[#F5F4FF] outline-none focus:outline-none">
                            <div className=" flex flex-col justify-center items-center space-y-[16px] p-[24px] text-center">
                                <div className='w-full justify-start'>
                                    <img onClick={onclick} src={'/images/icons/close-square.svg'} />
                                </div>
                                <img src="/images/icons/message-tick.svg" style={{ width: '32px', height: '32px' }} />

                                <span className="text-[18px] fontBold text-[#4d4d4d]">  {t('admin:submitReport')}</span>





                            </div>

                        </div>
                    }

                </div>
            </div>


            <div className="opacity-50 fixed inset-0 z-40 bg-black"></div>

        </>
    )
}

export default ResultModal
