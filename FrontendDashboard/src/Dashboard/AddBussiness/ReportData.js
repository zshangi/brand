import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import Breadcrumb from '../components/Breadcrumb_Simple';
import Attention from '../components/Attention';
import QuestionBox from '../components/questions/QuestionBox';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateUserProfileAction } from '../../actions/userActions';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import AlertModal from '../../Dashboard/components/AlertModal'

const MainForm = (props) => {
    const { t, i18n } = useTranslation('addBusiness');

    const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const dispatch = useDispatch();

    const brands = props.brands
    const setSelectedBrand = props.setSelectedBrand
    const selectedBrand = props.selectedBrand
    const selectedBrandName = props.selectedBrandName
    const setSelectedBrandName = props.setSelectedBrandName

    const { id } = useParams();

    const stepPages = [StepOne, StepTwo, StepThree];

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


    return (
        <div className={`flex flex-col space-y-[16px] pb-[24px]  bg-white w-[100%] h-screen   }`} >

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

                <div className='flex flex-col  space-y-[32px]  h-[1200px]'>
                    <div className='flex px-[48px]'>
                        <Attention title={t('addBusiness:mainFormAttention', { company: `${brands?.company?.name}`, brand: `${selectedBrandName}` })} />
                    </div>
                    {brand &&




                        <>
                            <div className=' flex flex-col items-start w-full  space-y-[16px] px-[56px] '>
                                <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                    <div className='flex items-center w-[200px] h-[150px]'>
                                        <img src={brand.logo_image} className='w-[200px] h-auto' />

                                    </div>
                                    <div className='flex flex-col items-start font-bold justify-center space-y-[8px] w-[calc(100%-200px)] h-[150px]'>
                                        <span>{brand.company.name}</span>
                                        <span>{brand.name}</span>
                                    </div>
                                </div>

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
                                    <span className='text-[13px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                                    <span className=' text-[13px] font-[700]'>
                                        {typeof brand.business_operation_type === 'string' && brand.business_operation_type.startsWith('[')
                                            ? JSON.parse(brand.business_operation_type).join(', ')
                                            : brand.business_operation_type
                                        }

                                    </span>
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



                                <div className="flex  w-full  items-center justify-end  rounded-b space-x-[16px] rtl:space-x-reverse">

                                    <button onClick={() => setIsAlertModalEdit(true)}
                                        className="flex justify-center  items-center w-[70px] h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                                        type="button"
                                    >
                                        {t('public:edit')}
                                    </button>


                                </div>



                            </div>



                            {isAlertModalEdit && (
                                <AlertModal
                                    title={t('addBusiness:modalEditBusinessTitle')}
                                    text={t('addBusiness:modalEditBusinessText')}
                                    onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                                    icon={'/images/icons/danger.svg'}
                                    cancleButton={true}
                                    submitButton={`/add-business/${brand._id}`}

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
