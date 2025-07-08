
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
    console.log("print",userInfo)
    const [brands, setBrands] = useState([]);
    const [has_dataseries, setHas_dataseries] = useState(false)
    const [selectedBrand, setSelectedBrand] = useState(0);
    const [selectedBrandName, setSelectedBrandName] = useState(null);
    const [percentComplete, setPercentComplete] = useState(0);
    const [data, setData] = useState()
    const [dataLoaded, setDataLoaded] = useState(false);
    const [currentGuide, setCurrentGuide] = useState(20); // Controls which guide is visible
    const [datadefinition, setDatadefinition] = useState()
    const [moreCharts, setMoreCharts] = useState(false)
    const [welcomeModal, setWelcomeModal] = useState(false);
    const [isdefinitionModal, setIsdefinitionModal] = useState(false)
    const [exampleChartModal, setExampleChartModal] = useState(false)
    const [exampleChart_shown, setExampleChart_shown] = useState(true)
    const [addDataseriesModal, setAddDataseriesModal] = useState(false)
    const [commiunication, setCommiunication] = useState();
    const [saleProcess, setSaleProcess] = useState();
    const [QA01, setQAO1] = useState(90);
    const [QA07, setQAO7] = useState(180);

    const location = useLocation();


const welcomeModalShown = useRef(false);

useEffect(() => {
  if (location.state?.fromLogin && !welcomeModalShown.current) {
    setWelcomeModal(true);
    welcomeModalShown.current = true;

    // This clears the state so modal doesn't show again on refresh
    window.history.replaceState({}, document.title);
  }

  setDataLoaded(true);
}, [location.state]);
 

useEffect(() => {
        if (!userInfo?.id) {
            return;
        }

        axios.get(`/api/v1/brands/user/{$userInfo?.id}/`)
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
                    axios.post(`api/v1/analysis/fastapi/${activeBrand._id}/`)
                        .then(response => {
                            setData(response.data);
                            setShowMoreChart(false);
                            console.log(data)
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


    const handleClose = () => {
        setWelcomeModal(false)


        axios.get(`/api/v1/userProfile/get-guide-info/34`)
            .then(response => {
                if (response.data.guide_shown) {
                    setCurrentGuide(20)

                } else {
                    setCurrentGuide(1)
                     axios.post(`/api/v1/userProfile/mark-guide-shown/{$userInfo?.id}/`)
                                    .then(response => {
                                        console.log('Guide marked as shown');
                                    })
                                    .catch(error => {
                                        console.error('Error marking guide as shown:', error);
                                    });
                }

            })
    }
    useEffect(() => {
        if (currentGuide === 8) {
            setExampleChartModal(true);
        }
    }, [currentGuide]);

    const handleCloseExampleChartModal = () => {
        setExampleChartModal(false)


    }
    const handle_definition_modal = (name) => {
        const data = { "name": name }
        axios.post(`/api/v1/index/byname/`, data)
            .then(response => {
                setDatadefinition(response.data)
                setIsdefinitionModal(true)
            })
            .catch(error => {
                console.error('Error creating brand profile:', error);
            });

    }





    const guides = [
        { step: 1, content: t('public:firstGuide'), top: 205 },
        { step: 2, content: t('public:secondGuide'), top: 285 },
        { step: 3, content: t('public:thirdGuide'), top: 375 },
        { step: 4, content: t('public:forthGuide'), top: 450 },
        { step: 5, content: t('public:fifthGuide'), top: 525 },
        { step: 6, content: t('public:sixthGuide'), top: 610 },
        { step: 7, content: t('public:ninthGuide'), top: 130 },

    ];



    const handleGuideClose = () => {
        setCurrentGuide(currentGuide + 1);


    };
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [showMoreChart, setShowMoreChart] = useState(false)

    const handleMoreCharts = () => {
        if (exampleChart_shown) {
            setIsAlertModalVisible(true);

        } else {
            setShowMoreChart(true);

        }

    };


    return (
        <>
            {dataLoaded ?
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
                    <Breadcrumb title={t('public:Breadcrumb_dashboard')}
                        selectedBrand={selectedBrand}
                        setSelectedBrand={setSelectedBrand}
                        selectedBrandName={selectedBrandName}
                        setSelectedBrandName={setSelectedBrandName}
                        brands={brands}
                        setBrands={setBrands}
                        percentComplete={percentComplete}
                        setPercentComplete={setPercentComplete}
                    />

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
                                            <span className='text-[13px] font-[700] fontBold'>{t('chart:I34')}</span>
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



                                <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '264px' }}>
                                    <div className='flex flex-col justify-center  items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                        <div className='flex w-[100%]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>{t('chart:fertilityindex')}</span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I30")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeGradiant percentage={!exampleChart_shown ? data?.params?.I30 || '' : '30'} grayColor={'#EBEBEE'} purpleColor={'#1d887e'} />
                                    </div>

                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                        <div className='flex w-[100%]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>{t('chart:customerconversionrate')}</span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I36")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <BarHorizental data={!exampleChart_shown ? data?.I36_params || '' : sampleChartData.I36[lang]}
                                            dataKey="I36" />
                                    </div>
                                </div>


                                {/* I33 ****************************************************/}

                                <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[16px] items-center' style={{ width: '100%', height: '349px' }}>
                                    <div className='flex w-[100%]'>
                                        <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                            <span className='text-[13px] font-[700]'>{t('chart:achievementoGoals')}</span>
                                            {/* <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span> */}
                                        </div>
                                        <div className='flex flex-col float-right w-[18px]'>
                                            <img onClick={() => handle_definition_modal("I33")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                        </div>
                                    </div>
                                    <BarVerticalTwoLine
                                        data={!exampleChart_shown ? data?.I33_params || '' : sampleChartData.I33[lang]}
                                        first_dataKey="Expected customers" // <== must match the data key
                                        second_dataKey="Real customers"         // <== must match the data key
                                        first_label={i18n.language === 'fa' ? "مشتریان مورد انتظار" : "Expected customers"}
                                        second_label={i18n.language === 'fa' ? "مشتریان واقعی" : "Real customers"}
                                    />

                                </div>

                                {/* I1 ****************************************************/}
                                <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '264px' }}>
                                    <div className='flex flex-col justify-center  items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                        <div className='flex w-[100%]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>{t('chart:I1_title')}</span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I1_text', { AP: `${QA01}` })}</span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I1")} className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I1")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart percentage={!exampleChart_shown ? Number(data?.params?.I1)?.toFixed(0) || '' : '60'} grayColor={'#EBEBEE'} purpleColor={'#B441CA'} />
                                    </div>

                                    {/* I3 ****************************************************/}
                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                        <div className='flex w-[100%]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>{t('chart:I3_title')}</span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I3")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart percentage={!exampleChart_shown ? Number(data?.params?.I3)?.toFixed(0) || '' : '20'} grayColor={'#EBEBEE'} purpleColor={'#04D826'} />

                                    </div>
                                </div>


                                {/* ************************************************* */}

                            </div>


                            {/* Left side  */}


                            <div className='flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right' >



                                <div className='flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right' >

                                    <div className='flex w-[100%] h-[1072px] bg-[#F5F4FF] rounded-[20px] text-[#4d4d4d]'>
                                        <LineHorizental QA01={QA01} data={!exampleChart_shown ? data?.communication || '' : sampleChartData.Icommiunication} />
                                    </div>

                                    {/* I4 ****************************************************/}
                                    <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                        <div className='flex w-[100%] '>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>{t('chart:I4_title')}</span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'></span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I12")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <div className='flex w-[100%]  h-[100%]'>

                                            <BarSimpel data={!exampleChart_shown ? data?.I12_params || '' : sampleChartData.I12[lang]}
                                                dataKey="I12" color={'#8E54E9'} yLabel={t('chart:costcurrency')} xLabel={t('chart:I4_title')} />
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>





                        {/* Part 2  */}
                            <>

                                <div className='flex justify-start items-start   space-x-[19px] rtl:space-x-reverse  w-[100%]    text-[#4d4d4d]  ' >

                                    <div className='flex flex-col space-y-[19px] h-[100%] ' style={{ float: 'right', width: 'calc(100% - 385px)' }}>
                                        {/* Three Cards  */}
                                        <div className='flex space-x-[20px] rtl:space-x-reverse' style={{ width: '100%', height: '125px' }}>


                                            {/* I35 ****************************************************/}
                                            <CartChart
                                                title={t('chart:I35_title')}
                                                subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                                value={data.params?.I35}
                                                growValue={
                                                        (data.params.I35) == ''
                                                            ? ''
                                                            : (data.params.I35_grow == '' ? '0' : data.params.I35_grow)
                                                        
                                                }

                                                color={'#75AAFF'}
                                                onClick={() => handle_definition_modal("I35")}

                                            />

                                            {/* I39 ****************************************************/}
                                            <CartChart
                                                title={t('chart:I39_title')}
                                                subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                                value={data.params?.I39}
                                                growValue={
                                                        (data.params.I39) == ''
                                                            ? ''
                                                            : (data.params.I39_grow == '' ? '0' : data.params.I39_grow)
                                                        
                                                }

                                                color={'#FFCC00'}
                                                onClick={() => handle_definition_modal("I39")}

                                            />

                                            {/* I20 ****************************************************/}
                                            <CartChart
                                                title={t('chart:I20')}
                                                subTitle={t('chart:I1_text', { AP: `${QA01}` })}
                                                value={data?.I13_I20_params.I20}
                                                growValue={
                                                        (data?.I13_I20_params.I20) == ''
                                                            ? ''
                                                            : (data.I13_I20_params.I20_grow == '' ? '0' : data.params.I20_grow)
                                                      
                                                }

                                                color={'#8E54E9'}
                                                onClick={() => handle_definition_modal("I20")}

                                            />

                                        </div>

                                        {/* I2 ****************************************************/}

                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '349px' }}>
                                            <div className='flex w-[100%]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700] fontBold'>{t('chart:I2_title')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I2_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <BarSimpel data={data?.I2_params }
                                                dataKey={'I2'} color={'#A9A1FF'} yLabel={t('chart:costcurrency')} />
                                        </div>


                                        {/* Three Cards   */}
                                        <div className='flex space-x-[20px] rtl:space-x-reverse' style={{ width: '100%', height: '125px' }}>

                                            {/* I8 ****************************************************/}

                                            <CartChart
                                                title={t('chart:I8_title')}
                                                subTitle={t('chart:I8_text', { SP: `${QA07}` })}
                                                value={(!exampleChart_shown) ? (data?.params?.I8 || '') : '4.1'}
                                                growValue={
                                                    (!exampleChart_shown) ?
                                                        (data?.params?.I8) == ''
                                                            ? ''
                                                            : (data?.params?.I8_grow == '' ? '0' : data?.params?.I8_grow)
                                                        : '+9'
                                                }

                                                color={'#75AAFF'}
                                                onClick={() => handle_definition_modal("I8")}
                                            />

                                            {/* I22 ****************************************************/}
                                            <CartChart
                                                title={t('chart:I22_title')}
                                                subTitle={t('chart:I1_text', { AP: `${QA01}` })}
                                                value={data?.params.I22}
                                                growValue={
                                                        (data.params.I22) == ''
                                                            ? ''
                                                            : (data.params.I22_grow == '' ? '0' : data.params.I22_grow)
                                                       
                                                }

                                                color={'#8E54E9'}
                                                onClick={() => handle_definition_modal("I22")}

                                            />
                                            {/* I23 ****************************************************/}
                     
                                            <CartChart
                                                title={t('chart:I23_title')}
                                                subTitle={t('chart:I1_text', { AP: `${QA01}` })}
                                                value={data?.params?.I23}
                                                growValue={
                                                        (data?.params?.I23) == ''
                                                            ? ''
                                                            : (data?.params?.I23_grow == '' ? '0' : data?.params?.I23_grow)
                                                       
                                                }
                                                color={'#FFCC00'}
                                                onClick={() => handle_definition_modal("I23")}

                                            />




                                        </div>



                                        {/* I26 ****************************************************/}
                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[16px] items-center' style={{ width: '100%', height: '349px' }}>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I26')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <BarSimpel data={data?.I26_params || '' } dataKey={'I26'} color={'#04D826'} />
                                        </div>




                                        {/* I9 ***************************** */}
                                        <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '264px' }}>
                                            <div className='flex flex-col justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                                <div className='flex w-[100%]'>
                                                    <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                        <span className='text-[13px] font-[700]'>{t('chart:I9')}</span>
                                                    </div>
                                                    <div className='flex flex-col float-right w-[18px]'>
                                                        <img src={'/images/icons/menu.svg'} />
                                                    </div>
                                                </div>
                                                <BarSimpel data={data?.I9_params} dataKey={'I9'} color={'#EE6002'} yLabel={t('chart:costcurrency')} />
                                            </div>

                                            {/* I10 ****************************************************/}

                                            <div className='flex flex-col space-y-[20px] justify-start items-start bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '264px' }}>
                                                <div className='flex w-[100%]'>
                                                    <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                        <span className='text-[13px] font-[700]'>{t('chart:I10')}</span>
                                                    </div>
                                                    <div className='flex flex-col float-right w-[18px]'>
                                                        <img src={'/images/icons/menu.svg'} />
                                                    </div>
                                                </div>
                                                <CustomShapeBarChart data={data?.I10_params} yLabel={t('chart:costcurrency')} />

                                            </div>
                                        </div>

                                        {/* I31 ****************************************************/}
                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '400px' }}>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700] fontBold'>{t('chart:I31_title')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-[467px]'>
                                                <ComposedCh data={data?.I31_params} dataKey={'sales Growth'} color={'#FF9800'} />
                                            </div>
                                        </div>


                                        {/* I28****************************************************/}
                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '407px' }}>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700] fontBold'>{t('chart:I28')}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-full'>
                                                <BarSimpel data={!exampleChart_shown ? data?.I28_params || '' : sampleChartData.I28[lang]}
                                                    dataKey={'I28'} color={'#CD4CE5'} yLabel={t('chart:costcurrency')} />

                                            </div>
                                        </div>


                                        {/* I32****************************************************/}
                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '۳07px' }}>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700] fontBold'>{t('chart:I32')}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-full'>
                                                <AreaChart data={data?.I32_params} dataKey="I32" yLabel={t('chart:costcurrency')} />

                                            </div>
                                        </div>



                                    </div>





                                    {/* Left side  */}


                                    <div className='flex flex-col  space-y-[19px]  w-[367px] h-[100%] ' style={{ float: 'left' }}>



                                        <div className='flex  h-fit' style={{ width: '100%' }}>


                                            <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%' }}>
                                                <div className='flex w-[100%]'>
                                                    <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                        <span className='text-[13px] font-[700] fontBold'>{t('chart:promotionism')}</span>
                                                        <span className='text-[11px] font-[400] text-[#7F8184]'></span>
                                                    </div>
                                                    <div className='flex flex-col float-right w-[18px]'>
                                                        <img src={'/images/icons/menu.svg'} />
                                                    </div>
                                                </div>

                                                <div className="flex flex-col w-[100%]">
                                                    <div className="w-full">
                                                        {Object?.entries(data?.I13_I20_params)
                                                            .filter(([key, value]) => key >= 'I13' && key <= 'I17' && value !== 0) // Filter keys I13-I17 and non-zero values

                                                            .map(([key, value], index) => {
                                                                const colors = ['#6c1ce8', '#b441ca', '#26A69A', '#ff9800', '#75AAff']; // Colors for the lines
                                                                return (

                                                                    <div key={index} className="flex flex-col w-[100%] h-[40px] text-[14px] font-[400]">
                                                                        <div className="flex w-[100%] h-[20px] items-center text-[14px] font-[400] text-[#4d4d4d]">
                                                                            <div className="w-fit text-[11px] font-[400] whitespace-nowrap overflow-hidden text-ellipsis">
                                                                                {t(`chart:${key}`)}
                                                                            </div>
                                                                            <div className="flex-grow ml-[5px] mr-[5px] h-[1px]" style={{ backgroundColor: colors[index] }}></div>
                                                                            <div className="w-fit text-[11px] font-[400] whitespace-nowrap overflow-hidden text-ellipsis ltr:text-right rtl:text-left">
                                                                                {formatNumber(value)} {t('public:currency')}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
                                                    </div>
                                                </div>



                                            </div>
                                        </div>




                                        {/* I12 *********************************** */}
                                        <div className='flex flex-col w-[100%] h-[335px]  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I12')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex justify-center h-[269px]'>
                                                <BarSimpel data={data?.I12_params} dataKey={'I12'} color={'#61C4D4'} />
                                            </div>
                                        </div>






                                        {/* I5 ****************************************************/}
                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '349px' }}>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700] fontBold'>{t('chart:I5_title')}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-[267px]'>
                                                <BarSimpel data={data?.I5_params} dataKey={'I5'} color={'#FF9800'} />
                                            </div>
                                        </div>




                                        {/* I25 */}
                                        <div className='flex flex-col w-[100%] h-[495px]  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%]  h-[50px] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I25')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-full'>
                                                <FunnelCh data={data?.salesProcess} />
                                            </div>
                                        </div>


                                        {/* I11 *********************************** */}
                                        <div className='flex flex-col w-[100%] h-[335px]  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] h-[50px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I11_title')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex justify-center h-[269px]'>
                                                <BarSimpel data={data?.I11_params} dataKey={'I11'} color={'#61C4D4'} />
                                            </div>
                                        </div>


                                        {/* I24 */}
                                        <div className='flex flex-col w-[100%] h-[295px]  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%]  h-[50px] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I24')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-full'>
                                                <GaugeColor percentage={Number(data?.I13_I20_params?.I24)?.toFixed(0)} grayColor={'#EBEBEE'} purpleColor={'#D81B60'} />
                                            </div>
                                        </div>

                                        {/* I29 */}
                                        <div className='flex flex-col w-[100%] h-[295px]  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%]  h-[50px] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>{t('chart:I29')}</span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className='flex h-full'>
                                                <Pie_rounded percentage={Number(data?.params?.I29)?.toFixed(0)} color={'#fff'} fill={'#61C4D4'} />
                                            </div>
                                        </div>


                                        {/* I18 - I19*************************** */}
                                        <div className='flex  h-fit' style={{ width: '100%' }}>


                                            <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%' }}>
                                                <div className='flex w-[100%]'>
                                                    <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                        <span className='text-[13px] font-[700] fontBold'>{t('chart:extroversion')}</span>
                                                        <span className='text-[11px] font-[400] text-[#7F8184]'></span>
                                                    </div>
                                                    <div className='flex flex-col float-right w-[18px]'>
                                                        <img src={'/images/icons/menu.svg'} />
                                                    </div>
                                                </div>

                                                <div className="flex flex-col w-[100%]">
                                                    <div className="w-full">
                                                        {Object.entries(data?.I13_I20_params)
                                                            .filter(([key, value]) => key >= 'I18' && key <= 'I19' && value !== 0) // Filter keys I13-I17 and non-zero values

                                                            .map(([key, value], index) => {
                                                                const colors = ['#6c1ce8', '#b441ca']; // Colors for the lines
                                                                return (

                                                                    <div key={index} className="flex flex-col w-[100%] h-[40px] text-[14px] font-[400]">
                                                                        <div className="flex w-[100%] h-[20px] items-center text-[14px] font-[400] text-[#4d4d4d]">
                                                                            <div className="w-fit text-[11px] font-[400] whitespace-nowrap overflow-hidden text-ellipsis">
                                                                                {t(`chart:${key}`)}
                                                                            </div>
                                                                            <div className="flex-grow ml-[5px] mr-[5px] h-[1px]" style={{ backgroundColor: colors[index] }}></div>
                                                                            <div className="w-fit text-[11px] font-[400] whitespace-nowrap overflow-hidden text-ellipsis ltr:text-right rtl:text-left">
                                                                                {formatNumber(value)} {t('public:currency')}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
                                                    </div>
                                                </div>



                                            </div>
                                        </div>




                                    </div>


                                </div>

                            </>

                        

                        {/* <div className='flex justify-center items-center   w-[100%]  h-[50px] text-[#000] '>
                            {!showMoreChart &&
                                <button onClick={handleMoreCharts}
                                    className='bg-[#8E54E9] hover:bg-[#6200EE] rounded-[4px]  text-[#FFF] w-[87px] h-[37px] cursor-pointer '>{t('public:more')}</button>
                            }
                        </div> */}

                    </div>




                </div>

                :
                <div>
                    <Spinner animation="border" variant="primary" />
                </div>
            }



            {/* wellcomeModal */}
            {welcomeModal ? (
                <>
                    <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <div className="relative w-[445px] h-[304px] my-1" >
                            <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                <div className=" flex flex-col w-full justify-center items-start  pt-[22px] pb-[42px] pr-[23px] pl-[23px] text-center ">

                  <div className='flex w-full ltr:justify-end rtl:justify-start'>
                                        <img onClick={handleClose} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                    </div>

                                    <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                        <img src={'/images/logo.svg'} className='w-[96px] h-auto' />
                                        <span className='text-[18px] font-[700]'>
                                            {t('public:welcome')}
                                        </span>

                                        <div className='flex flex-col w-full space-y-[19px] items-center'>
                                            <span className='text-[14px] font-[500]'>
                                                {t('public:learn')}
                                            </span>
                                            <Link to={`/support`} className="flex w-[364px] h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
                                                type="button"
                                            >
                                                {t('public:guide')}
                                            </Link>
                                        </div>

                                    </div>







                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

                </>
            ) : null}



            {/* wellcomeModal */}
            {exampleChartModal ? (
                <>
                    <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <div className="relative w-[445px] h-[304px] my-1" >
                            <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                <div className=" flex flex-col w-full justify-center items-start  pt-[22px] pb-[42px] pr-[23px] pl-[23px] text-center ">

                  <div className='flex w-full ltr:justify-end rtl:justify-start'>
                                        <img onClick={handleCloseExampleChartModal} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                    </div>

                                    <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                        <img src={'/images/icons/danger.svg'} className='w-[25px] h-auto' />
                                        <span className='text-[18px] font-[700]'>
                                        </span>

                                        <div className='flex flex-col w-full space-y-[19px] items-center'>
                                            <span className='text-[14px] font-[500]'>
                                                {t('public:examplechartmodal_1')}
                                            </span>
                                            <Link to={`/brands`} className="flex w-[364px] h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
                                                type="button"
                                            >
                                                {t('public:addBusiness')}
                                            </Link>
                                        </div>

                                    </div>







                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

                </>
            ) : null}

            {addDataseriesModal ? (
                <>
                    <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <div className="relative w-[445px] h-[304px] my-1" >
                            <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                <div className=" flex flex-col w-full justify-center items-start  pt-[22px] pb-[42px] pr-[23px] pl-[23px] text-center ">

                  <div className='flex w-full ltr:justify-end rtl:justify-start'>
                                        <img onClick={() => setAddDataseriesModal(false)} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                    </div>

                                    <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                        <img src={'/images/icons/danger.svg'} className='w-[25px] h-auto' />
                                        <span className='text-[18px] font-[700]'>
                                        </span>

                                        <div className='flex flex-col w-full space-y-[19px] items-center'>
                                            <span className='text-[14px] font-[500]'>
                                                {t('public:examplechartmodal_1')}
                                            </span>
                                            <Link to={`/sale-marketing`} className="flex w-[364px] h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
                                                type="button"
                                            >
                                                {t('public:gotoanalysis')}
                                            </Link>
                                        </div>

                                    </div>







                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

                </>
            ) : null}


            {/* Guide Modal */}
            {currentGuide > 0 && currentGuide <= guides.length && (
                <GuideModal
                    step={guides[currentGuide - 1].step}
                    content={guides[currentGuide - 1].content}
                    onClose={handleGuideClose}
                    top={guides[currentGuide - 1].top}
                />
            )}

            {isAlertModalVisible && (
                <AlertModal
                    title={t('chart:modalCompleteDataTitle')}
                    text={t('chart:modalCompleteDataText')}
                    onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                />
            )}


            {isdefinitionModal && (
                <DefinitionModal
                    data={datadefinition}
                    onClose={() => setIsdefinitionModal(false)}
                />
            )}
        </>
    );
};

export default Dashborad;

