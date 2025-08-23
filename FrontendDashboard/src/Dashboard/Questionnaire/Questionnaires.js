import React, { useState, useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb_withoutBropDown'
import Attention from '../components/Attention'
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import { PiImagesSquareThin } from "react-icons/pi";

const Questionlist = (props) => {

    const { t, i18n } = useTranslation(['public', 'analysis']);
    const currentLang = i18n.language;
    const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedBrandName, setSelectedBrandName] = useState(null);
    const [percentComplete, setPercentComplete] = useState(0);

    useEffect(() => {
        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;
                setBrands(fetchedBrands);

                // Find the active brand
                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                console.log(activeBrand)
                setSelectedBrand(activeBrand._id);
                setPercentComplete(activeBrand.percentComplete)
                setSelectedBrandName(activeBrand.name)


            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, []);
    const [datasery, setDatasery] = useState()
    const [dataLoaded, setDataLoaded] = useState(false)

    const { id } = useParams();
    const [questionItems, setquestionItems] = useState([])
    const [dataseries_questionnaires, setDataseries_questionnaires] = useState([])

    useEffect(() => {
        axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
            .then(response => {
                const updatedData = response.data; // Use fresh API response

                setDatasery(updatedData); // Update state

                // setquestionItems([
                //     { id: 1, title: `1:  ${t('analysis:questlist_1_title')}`, desc: `${t('analysis:questlist_1_text')}`, color: '#75AAFF', link: updatedData?.questionoverview?.percentComplete === 100 ? `/overviewSubmitted/${id}` : `/overview/${id}`, percentComplete: `${updatedData?.questionoverview?.percentComplete}` },
                //     { id: 2, title: `2:  ${t('analysis:questlist_2_title')}`, desc: `${t('analysis:questlist_2_text')}`, color: '#FFC701', link: updatedData?.questioncommiunications?.percentComplete === 100 ? `/communicationSubmitted/${id}` : `/commiunications/${id}`, percentComplete: `${updatedData?.questioncommiunications?.percentComplete}` },
                //     { id: 3, title: `3:  ${t('analysis:questlist_6_title')}`, desc: `${t('analysis:questlist_6_text')}`, color: '#8E54E9', link: updatedData?.questionaffiliateretails?.percentComplete === 100 ? `/affiliateRetailsSubmitted/${id}` : `/affiliateRetails/${id}`, percentComplete: `${updatedData?.questionaffiliateretails?.percentComplete}` },
                //     { id: 4, title: `4:  ${t('analysis:questlist_4_title')}`, desc: `${t('analysis:questlist_4_text')}`, color: '#04D826', link: updatedData?.questionsystemcapacity?.percentComplete === 100 ? `/systemCapacitySubmitted/${id}` : `/systemCapacity/${id}`, percentComplete: `${updatedData?.questionsystemcapacity?.percentComplete}` },
                //     { id: 5, title: `5:  ${t('analysis:questlist_3_title')}`, desc: `${t('analysis:questlist_3_text')}`, color: '#B441CA', link: `/salesProcess/${id}`, percentComplete: `${updatedData?.questionsalesprocess?.percentComplete}` },
                //     { id: 6, title: `6:  ${t('analysis:questlist_5_title')}`, desc: `${t('analysis:questlist_5_text')}`, color: '#FF0101', link: `/feedback/${id}`, percentComplete: `${updatedData?.questionfeedback?.percentComplete}` },
                // ]);

                console.log(updatedData); // Now logs the correct updated data
                setDataLoaded(true);
            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);
            });

        axios.get(`/api/v1/questionnaire/dataseries-questionnaires/${id}/`)
            .then(response => {

                setDataseries_questionnaires(response.data); // Update state

            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);
            });

        axios.get(`/api/v1/questionnaire/list-questionnaires/`)
            .then(response => {


                const sortedData = response.data.sort((a, b) => a._id - b._id);
                setquestionItems(sortedData);
            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);
            });
    }, [id, i18n.language]); // Dependency only on `id` to prevent infinite re-renders.

    // Helper Function
    const getCompletionStatus = (item, id, t, dataseries_questionnaires) => {
        const match = dataseries_questionnaires.find(
            q => q.dataseries === Number(id) && q.questionnaire === item._id
        );
        const percent = match ? match.percentComplete : 0;

        let actionText = '';
        let buttonLabel = '';
        if (percent === 0) {
            actionText = `${percent}% ${t('public:completed')} - ${t('public:start')}`;
            buttonLabel = t('public:start');
        } else if (percent === 100) {
            actionText = `${percent}% ${t('public:completed')} - ${t('public:view')}`;
            buttonLabel = t('public:view');
        } else {
            actionText = `${percent}% ${t('public:completed')} - ${t('public:continue')}`;
            buttonLabel = t('public:continue');
        }

        return { percent, actionText, buttonLabel };
    };


    return (
        <>
            {dataLoaded ?

                <div className="flex flex-col space-y-[32px] bg-white  w-full  ">


                    <div className='w-full bg-[#00017b] h-[50px]  '>
                        <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                            {t('analysis:banner', { brand: `”${datasery.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })}

                        </div>
                    </div>
                    <div className="flex-none">

                        <Breadcrumb
                            title={t('analysis:questionlst_Breadcrumb')}
                            brands={brands}
                            selectedBrand={datasery.brandprofile._id}
                            selectedBrandName={datasery.brandprofile.name} />

                    </div>

                    <div className="flex flex-col px-[64px] space-y-[64px] pb-[100px]">
                        <div className='w-full '>

                            <div className='float-left rtl:float-right w-[400px]  '>

                                <div className='flex w-[150px]  float-left rtl:float-right justify-center items-center'>


                                    {datasery.brandprofile?.logo_image ?
                                        <img src={datasery.brandprofile?.logo_image} className='w-[140px] h-auto' />
                                        :
                                        <PiImagesSquareThin color={'#f4f5ff'} size={150} />
                                    }
                                </div>

                                <div className='flex flex-col  ltr:float-right  space-y-[2px] rtl:float-left  justify-center h-[150px]' style={{ width: 'calc(100% - 150px)' }}>

                                    <span className='text-[16px] font-[700] text-[#4D4D4D]'>{datasery.brandprofile?.name}</span>
                                    <span className='text-[14px] font-[400] text-[#4D4D4D]'>{datasery.brandprofile?.company.name}</span>
                                    <div className='flex pt-[16px]'>
                                        <img src={'/images/icons/global.svg'} className='pr-[8px] rtl:pl-[8px]' />
                                        <span className='text-[11px] font-[400] text-[#4d4d4d]'>{datasery.brandprofile?.company.name}</span>
                                    </div>
                                    <div className='flex'>
                                        <img src={'/images/icons/sms-tracking.svg'} className='pr-[8px]  rtl:pl-[8px]' />
                                        <span className='text-[11px] font-[400] text-[#4d4d4d]'>{datasery.brandprofile?.website}</span>
                                    </div>
                                </div>
                            </div>


                            <div className='flex flex-col  float-right rtl:float-left w-[calc(100%-400px)] ltr:border-l ltr:borderl-l-[#DCD9FF] rtl:border-r rtl:border-r-[#DCD9FF] ltr:pl-[32px] rtl:pr-[32px] justify-center space-y-[16px]' >

                                <div className='flex flex-col  space-y-[20px]  text-justify  ltr:pr-[60px] ltr:pl-[20px] rtl:pl-[60px] rtl:pr-[20px]' style={{ width: '100%' }} >
                                    <span className='text-[13px] font-[700] text-[#4d4d4d]'>
                                        {t('analysis:questionlst_title', { brand: `”${datasery.brandprofile.name}“` })}
                                    </span>
                                    <span className='text-[13px] leading-[25px] font-[400] text-[#4d4d4d]'>
                                        {t('analysis:questionlst_text_1')}
                                    </span>
                                    <span className='text-[14px] font-[400] text-[#4d4d4d]'>
                                        {t('analysis:questionlst_text_2')}
                                    </span>
                                </div>

                            </div>
                        </div>


                        <Attention link={`/sale-marketing`} linkText={t('analysis:returnhome')} title={t('analysis:questionlst_attention', { brand: `”${datasery.brandprofile.name}“`, sp: `${datasery?.brandprofile?.initialsettingbrand?.QA07}`, ap: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })} />

                        <div className="grid grid-cols-3  xxl:grid-cols-4  gap-[32px] w-full ">

                            {questionItems.map((item, index) => {
                                const { percent, actionText, buttonLabel } = getCompletionStatus(
                                    item,
                                    id,
                                    t,
                                    dataseries_questionnaires
                                );

                                return (
                                    <div
                                        key={index}
                                        className={`flex flex-col w-[100%] space-y-[16px] bg-[#f4f5ff] rounded-[20px] p-[24px] text-[#4d4d4d] text-sm xxl:text-base font-[400] ltr:border-l-[8px] rtl:border-r-[8px]`}
                                        style={{
                                            borderLeftColor: item.color,
                                            borderRightColor: item.color,
                                        }}
                                    >
                                        <span className='text-sm xxl:text-base  font-[700]'>
                                            {getLocalizedValue(item.nameEn, item.nameFa)}
                                        </span>
                                        <span className='text-[11px]   font-[400] leading-[25px] text-[#7F8184] h-[80px]'>
                                            {getLocalizedValue(item.descEn, item.descFa)}
                                        </span>

                                        <div className='w-[100%] flex items-start'>
                                            <div className='w-[100%] float-left text-[9px] font-[400] px-[5px]'>
                                                <div className='flex flex-col w-[100%] h-[30px] text-[10px] space-y-[8px]'>
                                                    <Link to={item.link} className='flex space-x-[8px] rtl:space-x-reverse w-[100%]'>
                                                        {/* <span className=' '>{percent}%</span> */}
                                                        <span>{actionText}</span>
                                                    </Link>
                                                    <div className='w-full ltr:pr-[20px] rtl:pl-[20px]'>
                                                        <div className="bg-gray-200 rounded-full h-2.5">
                                                            <div
                                                                className="bg-[#E4E2FF] rounded-full h-2.5"
                                                                style={{ width: "100%" }}
                                                            >
                                                                <div
                                                                    className="bg-[#8E54E9] h-2.5 rounded-full"
                                                                    style={{ width: `${percent}%` }}
                                                                ></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='flex flex-col w-[80px] float-right'>
                                                <Link
                                                    to={`/questionbox?dataseries=${id}&questionnaire=${item._id}`}
                                                    className='flex justify-center items-center w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
                                                >
                                                    {buttonLabel}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}




                        </div>


                    </div>
                </div>

                :
                <div>Loading</div>
            }
        </>
    )
}

export default Questionlist
