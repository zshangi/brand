import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../../utils/numberUtils';
import axios from 'axios';
import { RxAvatar } from "react-icons/rx";
import { useSelector } from 'react-redux'

const ProfileTop = (props) => {
    const { t,i18n } = useTranslation(['public', 'profile']);
   
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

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
            <div className='w-[183px] float-left rtl:float-right relative'>
                {image ?
                    <img src={image} className='w-[175px] h-[163px] rounded-full' />
                    :
                    <RxAvatar color={'#f4f5ff'} size={150} />
                }
                <img
                    src={'/images/icons/edit.svg'}
                    onClick={handleButtonClick}
                    className='bg-white rounded-[16px] p-[2px] w-[30px] h-[30px] absolute bottom-[30px] right-[-5px]' 
                />
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                />
            </div>

            {/* Profile title */}
            <div className='flex flex-col w-[379px] float-right rtl:float-left'>
                <span className='text-[20px] font-[700] text-[#4D4D4D]'>{userProfile?.firstName} {userProfile?.lastName}</span>
                <span className='text-[15px] font-[400] text-[#4D4D4D]'>{userProfile?.jobPosition}</span>
                <div className="w-[379px] h-[1px] bg-[#DCD9FF] top-[50%] mt-[24px]"></div>
                <div className='flex w-full h-20px mt-[29px] space-x-[32px] rtl:space-x-reverse'>
                    <div className='flex space-x-[8px] rtl:space-x-reverse'>
                        <img src={'/images/icons/sms-tracking.svg'} />
                        <span className='text-[14px] font-[400]'>{userProfile?.user.username}</span>
                    </div>
                    <div className='flex space-x-[8px] rtl:space-x-reverse'>
                        <img src={'/images/icons/call.svg'} />
                        <span className='text-[14px] font-[400]'>{userProfile?.Mobile}</span>
                    </div>
                </div>
            </div>

            {/* Div responsive */}
            <div style={{ width: 'calc(100% - 950px)' }}></div>

            {/* Profile brand */}
            <div className='flex justify-start items-center h-[194px] float-right rtl:float-left'>
                <div className='flex flex-col w-[360px] h-[148px] bg-[#F5F4FF] rounded-[20px] ltr:border-l-8 ltr:border-l-[#DCD9FF] rtl:border-r-8 rtl:border-r-[#DCD9FF] p-[16px] text-[#4d4d4d]'>
                    <span className='text-[13px] font-[700]'>{t('profile:profileTop_brand')}</span>
                    <span className='text-[12px] font-[400] text-[#7F8184]'>{t('profile:profileTop_brand_num')}</span>
                    <div className='w-[100%] flex h-[65px] mt-[16px]'>
                        <div className='flex items-center space-x-[16px] rtl:space-x-reverse w-[100%] float-left rtl:float-right text-[32px] font-[700]'>
                            {brands?.map((option) => (
                                <img src={option.logo_image} className='w-[36px] h-[36px] rounded-full bg-[#DCD9FF]' />
                            ))}
                        </div>
                        <div className='flex flex-col w-[50px] items-center float-right rtl:float-left text-[32px] font-[700]'>
                            <span className='text-[24px] font-[700]'>{formatNumber(brands?.length || 0,i18n.language)}</span>
                            <span className='text-[14px] font-[700]'>{t('profile:brands')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileTop;
