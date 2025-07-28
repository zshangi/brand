
import React, { useEffect, useState, useRef } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import BarHorizental from './components/charts/BarHorizental';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import axios from 'axios';
import { formatNumber } from '../../utils/numberUtils';
import Spinner from 'react-bootstrap/Spinner';
import { Trans } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import { sampleChartData } from '../../utils/sampleChartData';
import { useLocation } from 'react-router-dom';

// import charts********************************************
import LineHorizental from './components/charts/LineHorizental';
import AreaChart from './components/charts/AreaChart';
import GuideModal from './components/GuideModal';
import GaugeChart from './components/charts/Gauge';
import GaugeGradiant from './components/charts/GaugeGradiant';
import GaugeColor from './components/charts/GaugeColor';
import BarSimpel from './components/charts/BarSimpel';
import AlertModal from '../components/AlertModal';
import DefinitionModal from './components/DefinitionModal';
import BarVerticalTwoLine from './components/charts/I33'
import ComposedCh from './components/charts/Composed';
import Pie_rounded from './components/charts/Pie_rounded'
import FunnelCh from './components/charts/Funnel_Ch';
import CustomShapeBarChart from './components/charts/CustomShapeBarChart'
import CartChart from './components/CartChart';
// **********************************************************

const Dashborad = (props) => {
    const { t, i18n } = useTranslation(['public', 'chart']);
    const lang = i18n.language === 'fa' ? 'fa' : 'en';

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    console.log("print", userInfo)


    useEffect(() => {
        if (!userInfo?.id) {
            return;
        }

        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;
                setBrands(fetchedBrands);

                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                setSelectedBrand(activeBrand._id);
                setSelectedBrandName(activeBrand.name);
                setPercentComplete(activeBrand?.percentComplete);
                setQAO1(activeBrand.initialsettingbrand?.QA01 || 180);
                setQAO7(activeBrand.initialsettingbrand?.QA07 || 30);

                if (activeBrand.has_dataseries) {
                    setExampleChart_shown(false);
                    axios.post(`api/v1/questionnaire/get-chart-data/${activeBrand._id}/`)
                        .then(response => {
                            setData(response.data);
                        })
                        .catch(error => {
                            console.error('Error Get data of Charts:', error);
                        });
                } else {
                    setData('');
                    setExampleChart_shown(true);
                    setHas_dataseries(true);
                }
            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, [selectedBrand, exampleChart_shown]);







    return (
        
         
                <div className={`flex flex-col space-y-[32px]   bg-white w-[100%]    }`} >
                    <div className='w-full bg-[#00017b] h-[50px] '>
                        <div className='flex justify-center items-center w-full text-[12px] bg-[#DCD9FF] h-[50px] px-[20px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                            <span className='hidden md:block'>
                                <Trans
                                    i18nKey="chart:dashboard_instruction"
                                    components={{
                                        link: <Link className='text-[#8e54e9] font-bold' to="/brands" />
                                    }}
                                />

                            </span>
                        </div>
                    </div>
                 

                    <div className={`flex  flex-col justify-start bg-white items-start space-y-[19px]   w-[100%] px-[48px]   text-[#4d4d4d] `} >

                        <div className='flex justify-start items-start   space-x-[19px] rtl:space-x-reverse   w-[100%]    text-[#4d4d4d]  ' >

                            <div className='flex flex-col space-y-[19px] h-fit  ltr:float-right rtl:float-left' style={{ width: 'calc(100% - 385px)' }}>

                                {/* Three Cards  */}
                                <div className='flex space-x-[20px] rtl:space-x-reverse' style={{ width: '100%', height: '125px' }}>

                                    {/* I6 ****************************************************/}
                                    <CartChart
                                        title={t('chart:salesGrowth')}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={(!exampleChart_shown) ? (data?.params?.I6 || '') : '4.1'}
                                        growValue={
                                            (!exampleChart_shown) ?
                                                (data?.params?.I6) == ''
                                                    ? ''
                                                    : (data?.params?.I6_grow == '' ? '0' : data?.params?.I6_grow)
                                                : '+9'
                                        }

                                        color={'#75AAFF'}
                                        onClick={() => handle_definition_modal("I6")}
                                        type={'%'}
                                    />
                                    {/* I7 ****************************************************/}
                                    <CartChart
                                        title={t('chart:Salesopportunities')}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={(!exampleChart_shown) ? (data?.params?.I7 || '') : '120'}
                                        growValue={
                                            (!exampleChart_shown) ?
                                                (data?.params?.I7) == ''
                                                    ? ''
                                                    : (data?.params?.I7_grow == '' ? '0' : data?.params?.I7_grow)
                                                :
                                                '-5'
                                        }
                                        color={'#FFCC00'}
                                        onClick={() => handle_definition_modal("I7")}
                                        type={'%'}
                                    />
                                    {/* I27 ****************************************************/}
                                    <CartChart
                                        title={t('chart:addedvalue')}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={(!exampleChart_shown) ? Number((data?.params?.I27)) || '' : '10'}
                                        growValue={(!exampleChart_shown) ?
                                            (data?.params?.I27) == ''
                                                ? ''
                                                : (data?.params?.I27_grow == '' ? '0' : data?.params?.I27_grow)
                                            :
                                            '-23'
                                        }
                                        color={'#8E54E9'}
                                        onClick={() => handle_definition_modal("I27")}
                                        type={t('public:currency')}

                                    />
                                </div>

                                {/* I34 ****************************************************/}

                                <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '349px' }}>
                                    <div className='flex w-[100%]'>
                                        <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                            <span className='text-[13px] font-[700]  '>{t('chart:I34')}</span>
                                        </div>
                                        <div onClick={() => handle_definition_modal("I34")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                            <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                        </div>
                                    </div>
                                    <AreaChart
                                        data={!exampleChart_shown ? data?.I34_params : sampleChartData.I34[lang]}
                                        dataKey="I34"
                                        yLabel={t('public:people')}
                                    // xLabel={t('chart:I34')}
                                    />
                                </div>

                                {/*  ****************************************************/}




                        </div>






                    </div>




                </div>
                </div>

             
       
        
    );
};

export default Dashborad;

