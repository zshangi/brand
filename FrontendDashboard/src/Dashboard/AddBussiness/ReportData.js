
import React, { useState, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb_Simple';
import Attention from '../components/Attention';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'
import AlertModal from '../../Dashboard/components/AlertModal'
import { useNavigate } from 'react-router-dom';

const MainForm = (props) => {
    const { t, i18n } = useTranslation('addBusiness');
    const navigate = useNavigate();

    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false)

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const dispatch = useDispatch();

    const brands = props.brands
    const setSelectedBrand = props.setSelectedBrand
    const selectedBrand = props.selectedBrand
    const selectedBrandName = props.selectedBrandName
    const setSelectedBrandName = props.setSelectedBrandName

    const { id } = useParams();


    const [brand, setBrand] = useState()
    const [getData, setGetData] = useState()
    useEffect(() => {
        // Fetch companies related to the user
        axios.get(`/api/v1/brands/id/${id}/`)
            .then(response => {
                setBrand(response.data);
                setGetData(response.data)
                setSelectedBrandName(response.data?.name)
            })
            .catch(error => {
                console.error('Error fetching companies:', error);
            });
    }, []);
    useEffect(() => {
        // Dispatch using selectedBrandId instead of selectedBrand
        dispatch(
            updateUserProfileAction({
                id: userInfo._id,
                name: id, // Use the selectedBrandId directly here
            })
        );
    }, [id])

    const confirmData = () => {
        const url = '/api/v1/brands/confirm-data/';
        const data = {
            id,
        };

        axios.post(url, data)
            .then(response => {
                setIsAlertModalSubmit(true);

                // Close modal after 10 seconds and then redirect
                setTimeout(() => {
                    navigate('/brands');
                }, 10000); // 10 seconds delay
            })
            .catch(error => {
                console.error('Error creating brand profile:', error);
            });
    };
    const gotoinitialsetting = () => {
        navigate(`/add-business/${id}`)
    }

    return (
        <div className={`flex flex-col space-y-[16px] pb-[24px]  bg-white w-[100%]    }`} >

            <div className='w-full bg-[#00017b] h-[50px] '>
                <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                    {i18n.language === "fa" ?
                        <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 2 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
                        :
                        <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
                    }
                </div>
            </div>
            <div className='flex flex-col   space-y-[16px] '>
                <Breadcrumb title={t('addBusiness:Breadcrumb')} brands={brands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} selectedBrandName={selectedBrandName} setSelectedBrandName={setSelectedBrandName} />
                <div className='h-screen overflow-y-auto'>

                    <div className='flex flex-col  space-y-[32px] px-[64px]'>
                        <div className='flex'>
                            <Attention title={`با توجه به اینکه اطلاعات مربوط به کسب و کار/برند ${selectedBrandName} را تنها یکبار می توانید تکمیل کنید لطفا موارد زیر را به دقت بررسی کرده و اگر نیاز به تصحیح داشته آنرا مرتفع نموده و در غیر اینصورت ثبت نمایید`}/>
                        </div>
                        {brand &&




                            <>
                                <div className='w-full  bg-white'>
                                    <div className=' flex flex-col items-start w-full  space-y-[16px] p-[56px] rounded-[4px] bg-[#f4f5ff] '>
                                       
                                       <div className='flex w-full border-b border-[#DCD9FF]'>
                                        <div className='flex w-[300px] space-x-[20px]  rtl:space-x-reverse items-center justify-start'>
                                            <div className='flex items-center  justify-center w-[100px] h-[100px] rounded-full bg-white'>
                                                <img src={brand.logo_image} className='w-[80px] h-auto rounded-full' />

                                            </div>
                                            <div className='flex flex-col items-start font-bold justify-center space-y-[8px] w-[calc(100%-100px)] h-[150px]'>
                                                <span>{brand.company.name}</span>
                                                <span>{brand.name}</span>
                                            </div>
                                        </div>
                                        <div className='flex justify-start items-center w-[calc(100%-300px)] border-r-[1px] border-[#DCD9FF] h-[130px] px-[20px] '>
                                        لطفاً اطلاعات زیر را بررسی نموده و در صورت تائید آنها را ثبت کنید
                                        </div>
                                        </div>
                                        <div className='grid grid-cols-3 gap-[32px] py-[20px]'>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:offering')}</span>
                                                <span className=' text-[13px] font-[700]'>{brand.offering_type}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessType')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brand.business_type === 'string' && brand.business_type.startsWith('[')
                                                        ? JSON.parse(brand.business_type).join(', ')
                                                        : brand.business_type
                                                    }                      </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:industry')}</span>
                                                <span className=' text-[13px] font-[700]'>
                                                    {typeof brand.industry === 'string' && brand.industry.startsWith('[')
                                                        ? JSON.parse(brand.industry).join(', ')
                                                        : brand.industry
                                                    }
                                                </span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:YearinOperation')}</span>
                                                <span className=' text-[13px] font-[700]'>{brand.years_in_operation}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('public:year')}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>{t('addBusiness:EmployeeCount')}</span>
                                                <span className=' text-[13px] font-[700]'> {brand.employee_count}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            ارز رایج برند شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brans's currency:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {brand.currency}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            بازار کسب و کار شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brand's Marketing :
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {brand.business_market_description}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            رقبای کسب و کار شما
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            ِYour brand's Competitor :
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {brand.serious_competitors_count}</span>
                                                <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            آدرس محل کار :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Address:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {brand.postal_address}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            تلفن محل کار :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Phone Number:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {brand.work_phone}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            وب سایت :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Web Site:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(brand.website) ? brand.website : '--'}</span>

                                            </div>
                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            فیس بوک  :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            facebook:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(brand.facebook) ? brand.facebook : '--'}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            اینستاگرام   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Instagram:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(brand.instagram) ? brand.instagram : '--'}</span>

                                            </div>


                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            یوتوب   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            youtube:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(brand.youtube) ? brand.youtube : '--'}</span>

                                            </div>

                                            <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                                <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                                <span className='text-[13px]  font-[400] '>
                                                    {i18n.language === 'fa' ?
                                                        <span className='text-[13px]  font-[400] '>
                                                            لینکدین   :
                                                        </span>
                                                        :
                                                        <span className='text-[13px]  font-[400] '>
                                                            Linkedin:
                                                        </span>
                                                    }
                                                </span>
                                                <span className=' text-[13px] font-[700]'> {(brand.linkedin) ? brand.linkedin : '--'}</span>

                                            </div>


                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                                            <span className=' text-[13px] font-[700]'>
                                                {typeof brand.business_operation_type === 'string' && brand.business_operation_type.startsWith('[')
                                                    ? JSON.parse(brand.business_operation_type).join(', ')
                                                    : brand.business_operation_type
                                                }
                                            </span>
                                            <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                                        </div>

                                        <div className="flex  w-full  items-center justify-end  p-[16px]  space-x-[16px] rtl:space-x-reverse">

                                            <button onClick={() => setIsAlertModalEdit(true)}
                                                className="flex justify-center  items-center w-[70px] h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                                                type="button"
                                            >
                                                {t('public:edit')}
                                            </button>
                                            {brand.percentComplete < 100 &&
                                                <button onClick={confirmData}
                                                    className="flex justify-center  items-center w-[70px] h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                                                    type="button"
                                                >
                                                    {t('public:submit')}
                                                </button>
                                            }

                                        </div>



                                    </div>

                                </div>

                                {isAlertModalEdit && (
                                    <AlertModal
                                        title={t('addBusiness:modalEditBusinessTitle')}
                                        text={t('addBusiness:modalEditBusinessText')}
                                        onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                                        icon={'/images/icons/danger.svg'}
                                        cancleButton={true}
                                        submitButton={{
                                            text: t('public:confirm'),
                                            onClick: gotoinitialsetting,
                                        }}
                                    />
                                )}


                                {isAlertModalSubmit && (
                                    <AlertModal
                                        title={t('public:submitmodal_title')}
                                        text={t('public:submitmodal_text')}
                                        onClick={() => {
                                            setIsAlertModalSubmit(false); // Close modal
                                            navigate('/brands');              // Redirect immediately
                                        }} icon={'/images/icons/tick-square.svg'}

                                    />
                                )}
                            </>

                        }


                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainForm;
