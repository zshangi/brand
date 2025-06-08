import React, { useState, useEffect, useRef } from 'react';
import { useTranslation,Trans } from 'react-i18next';
import axios from 'axios';
import { RxAvatar } from "react-icons/rx";
import { useSelector } from 'react-redux'
import { formatNumber } from '../../../utils/numberUtils';

const ProfileTop = (props) => {
    const { t,i18n } = useTranslation(['public', 'pricing']);
   
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const remainingDays = props.remainingDays || 0
    const activePlan = props.activePlan
    const [brands, setBrands] = useState()
    const userProfile = props.userProfile;
    const setUserProfile = props.setUserProfile;
    const Submitdata = props.Submitdata;
    const userId = props.userId;
    const image = props.image;
    const setImage = props.setImage


    useEffect(() => {
        if (userProfile) {
            setImage(userProfile.image);
        }
    }, [userProfile]);

    useEffect(() => {
        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
          .then((response) => {
            const fetchedBrands = response.data;
            setBrands(fetchedBrands);
          })
          },[]);


    const fileInputRef = useRef(null);

    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                const content = "data:" + file.type + ";base64," + btoa(reader.result);
                setImage(content); // Update the image immediately
                updateImageOnServer(content); // Send the new image to the server
            };
            reader.readAsBinaryString(file);
        }
    };

    const updateImageOnServer = (content) => {
        const data = { 'image': content };
        axios.post(`/api/v1/userProfile/edit-image/${userId}/`, data)
            .then(response => {
                setUserProfile(response.data); // Update user profile
            })
            .catch(error => {
                console.error('Error updating image:', error);
            });
    };

    return (
        <div className={`flex w-full items-center space-x-[32px] rtl:space-x-reverse `}>
            {/* Profile image */}
            <div className='flex flex-col space-y-[16px] calc(100% - 200px) float-left rtl:float-right lrt:pr-[50px] rtl:pl-[50px] '>
                <span className='font-bold' >{t('pricing:title')}</span>
                <span >{t('pricing:paraghraph_1')}</span>
                <span>   
                     <Trans
                                  i18nKey="pricing:paraghraph_2"
                                  components={{ style: <span style={{ color: '#8e54e9',fontWeight:'bold' }} /> }}
                                />
                                </span>
            </div>



            {/* Div responsive */}

            {/* Profile brand */}
            <div className='flex justify-start items-center h-[194px] float-right rtl:float-left'>
                <div className='flex flex-col w-[360px] h-[148px] bg-[#F5F4FF] rounded-[20px] ltr:border-l-8 ltr:border-l-[#DCD9FF] rtl:border-r-8 rtl:border-r-[#DCD9FF] p-[16px] text-[#4d4d4d]'>
                    <div className='flex flex-col w-full h-[60px] items-center justify-center'>
                    <span className=' font-[700] text-[30px]'>{formatNumber(remainingDays,i18n.language)}</span>
                    <span className='text-[12px] font-[700] text-[#7F8184]'>{t('pricing:dayleft')}</span>
                     
                    </div>
                  
                    <div className='w-[100%]  flex flex-col  h-[65px] mt-[16px]'>
                        <div className='flex justify-start items-center space-x-[8px] rtl:space-x-reverse h-[20px]'>
                            <div className='w-[7px] h-[7px] bg-[#A9A1FF] rounded-full'></div>
                            {i18n.language === "fa" ?
                            <span>{activePlan}</span>
                            :
                            <span> One Business</span>
}
                        </div>
                        <div className='flex space-x-[8px]  justify-start items-center rtl:space-x-reverse'>
                            <div className='w-[7px] h-[7px] bg-[#A9A1FF] rounded-full'></div>
                            {i18n.language === "fa" ?
                            <span>دریافت گزارش ۳۶۰ درجه</span>
                            :
                            <span> Full Report </span>
}
                        </div>

               
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileTop;
