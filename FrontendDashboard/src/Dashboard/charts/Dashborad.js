
import React, { useEffect, useState, useRef, use } from 'react';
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
import StackedBarChart from './components/charts/StackedBarChart';

// **********************************************************

const Dashborad = (props) => {
    const { t, i18n } = useTranslation(['public', 'chart']);
    const lang = i18n.language === 'fa' ? 'fa' : 'en';
    const currentLang = i18n.language;
    const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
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
    const [addDataseries, setAddDataseries] = useState(false)

    const [saleProcess, setSaleProcess] = useState();
    const [QA01, setQAO1] = useState(90);
    const [QA07, setQAO7] = useState(180);
    const [dataseries, setDataseries] = useState([])
    const [index, setIndex] = useState([])
    const [realChartModal, setRealChartModal] = useState(false)

    const location = useLocation();


    const welcomeModalShown = useRef(false);

    useEffect(() => {
        if (location.state?.fromLogin && !welcomeModalShown.current) {
            setWelcomeModal(true);
            welcomeModalShown.current = true;

            // This clears the state so modal doesn't show again on refresh
            window.history.replaceState({}, document.title);
        }

    }, [location.state]);


    useEffect(() => {


        if (!userInfo?.id) {
            return;
        }

        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                if (response.data.length < 0) {
                    setExampleChart_shown(true)
                    setDataLoaded(true)
                } else {
                    setDataLoaded(true)
                    const fetchedBrands = response.data;
                    setBrands(fetchedBrands);
                    const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                    setSelectedBrand(activeBrand._id);
                    setSelectedBrandName(activeBrand.name);
                    setPercentComplete(activeBrand?.percentComplete);
                    setQAO1(activeBrand.initialsettingbrand?.QA01 || 180);
                    setQAO7(activeBrand.initialsettingbrand?.QA07 || 30);
                    setDataLoaded(true)
                    axios.get(`/api/v1/questionnaire/dashboard-data/${activeBrand._id}/`)
                        .then((response) => {
                            setDataLoaded(true)

                            const data = response.data;

                            console.log('Dashboard data received:', data);

                            setData(data);

                            const rawDataseries = data.dataseries || []; // Ensure it's an array
                            setDataseries(rawDataseries);
                            // 🔍 Check if at least one item has percentComplete > 0
                            const hasProgress = rawDataseries.some(item => (item.percentComplete || 0) > 0);

                            if (hasProgress) {
                                setExampleChart_shown(false);
                                if (!location.state?.fromLogin) {

                                    setRealChartModal(true)
                                }
                            } else {
                                if (!location.state?.fromLogin) {

                                    setExampleChartModal(true)
                                }

                                setAddDataseries(true)
                                setExampleChart_shown(true);  // Show example chart — no progress yet
                            }

                            setHas_dataseries(rawDataseries.length > 0); // Optional: track if any series exist
                        })
                        .catch((error) => {
                            console.error('Error fetching dashboard ', error);
                            // On error, assume no data → show example chart?
                            setExampleChart_shown(true);
                            setHas_dataseries(false);
                        });
                }




            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
        axios.get(`/api/v1/index/`)
            .then((response) => {
                const rawIndexArray = response.data;
                const indexMap = rawIndexArray.reduce((acc, curr) => {
                    acc[curr.name] = curr;
                    return acc;
                }, {});
                setIndex(indexMap); // now index['I12'].titleEn works
            })
            .catch((error) => {
                console.error('Error fetching index:', error);
            });

    }, [selectedBrand, exampleChart_shown]);

    const getTransformedDataByIndicator = (indicatorKey) => {
        return dataseries.map(ds => ({
            datasery: ds.name,
            [indicatorKey]: Number(ds.indicators?.[indicatorKey]).toFixed(0) ?? 0,
        }));
    };
    const getTransformedDataByTwoIndicator = (indicatorKey1, indicatorKey2) => {
        return dataseries.map(ds => ({
            datasery: ds.name,
            [indicatorKey1]: ds.indicators?.[indicatorKey1] ?? 0,
            [indicatorKey2]: ds.indicators?.[indicatorKey2] ?? 0,

        }));
    };

    const calculateGrowth = (indicatorKey) => {
        if (dataseries.length < 2) return null; // Not enough data

        // Sort by date if needed
        const sorted = [...dataseries].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        const prev = sorted[sorted.length - 2]; // second last
        const last = sorted[sorted.length - 1]; // last

        const prevValue = parseFloat(prev.indicators?.[indicatorKey] ?? 0);
        const lastValue = parseFloat(last.indicators?.[indicatorKey] ?? 0);



        if (prevValue === 0 && lastValue === 0) return '0'; // no change
        if (prevValue === 0) return '+100'; // infinite growth from zero
        if (lastValue === 0) return '-100'; // full reduction to zero

        const diff = lastValue - prevValue;
        const change = ((diff / prevValue) * 100);

        // Format to integer or 1 decimal if needed:
        const rounded = Math.round(change);

        // Return with + or - sign
        return `${rounded >= 0 ? '+' : ''}${rounded}`;
    };


    const handleClose = () => {
        setWelcomeModal(false)


        axios.get(`/api/v1/userProfile/get-guide-info/${userInfo?.id}`)
            .then(response => {
                if (response.data.guide_shown) {
                    setCurrentGuide(20)
                    if (exampleChart_shown) {
                        if (addDataseries) {
                            setAddDataseriesModal(true)
                        } else {
                            setExampleChartModal(true)
                        }
                    } else {
                        setRealChartModal(true)
                    }

                } else {
                    setCurrentGuide(1)
                    axios.post(`/api/v1/userProfile/mark-guide-shown/${userInfo?.id}/`)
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
    const sortedSeries = [...dataseries].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    const lastDataSeries = sortedSeries[0];
    const lastQB = lastDataSeries?.indicators?.QB || {};


    const newestDataSeries = [...dataseries].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )[0];

    return (
        <>
            {dataLoaded ?
                <div className={`flex flex-col space-y-[32px]   bg-white w-[100%]    }`} >
                    <div className='w-full bg-[#00017b] h-[50px] '>
                        <div className='flex justify-center items-center w-full text-[12px] bg-[#DCD9FF] h-[50px] px-[20px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                            <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                                {i18n.language === "fa" ?
                                    <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها ۱ کسب و کار / برند را تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
                                    :
                                    <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
                                }
                            </div>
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

                    <div className={`flex  flex-col justify-start bg-white items-start space-y-[19px]   w-[100%] px-[48px] pb-[40px]   text-[#4d4d4d] `} >

                        <div className='flex justify-start items-start   space-x-[19px] rtl:space-x-reverse   w-[100%]    text-[#4d4d4d]  ' >

                            <div className='flex flex-col space-y-[19px] h-fit   w-[100%]  ltr:float-right rtl:float-left xl:w-[calc(100% - 385px)]' >
                                {/* Three Cards  */}
                                <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[20px]' style={{ width: '100%', height: '125px' }}>
                                    {/* I5 ****************************************************/}
                                    <CartChart
                                        title={getLocalizedValue(index['I5']?.titleEn, index['I5']?.titleFa)}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={
                                            !exampleChart_shown && data?.dataseries?.length > 0
                                                ? Number(data.dataseries[data.dataseries.length - 1].indicators.I5 || 0)
                                                    .toLocaleString(i18n.language === 'fa' ? 'fa-IR' : 'en-US', {
                                                        maximumFractionDigits: 0, // ✅ Removes all decimals
                                                    })
                                                : i18n.language === 'fa' ? '۵٬۰۰۰٬۰۰۰' : '5,000,000'
                                        }
                                        growValue={!exampleChart_shown ? calculateGrowth('I5') : '-4'}
                                        color={'#75AAFF'}
                                        onClick={() => handle_definition_modal("I5")}
                                        type={t('public:currency')}
                                    />

                                    {/* I16 ****************************************************/}
                                    <CartChart
                                        title={getLocalizedValue(index['I16']?.titleEn, index['I16']?.titleFa)}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={
                                            !exampleChart_shown && data?.dataseries?.length > 0
                                                ? Number(data.dataseries[data.dataseries.length - 1].indicators.I16 || 0)
                                                    .toLocaleString(i18n.language === 'fa' ? 'fa-IR' : 'en-US', {
                                                        maximumFractionDigits: 0,
                                                    })
                                                : i18n.language === 'fa' ? '۷٬۰۰۰٬۰۰۰' : '7,000,000'
                                        }
                                        growValue={!exampleChart_shown ? calculateGrowth('I16') : '+4'}
                                        color={'#FFCC00'}
                                        onClick={() => handle_definition_modal("I16")}
                                        type={t('public:currency')}
                                    />

                                    {/* I17 ****************************************************/}
                                    <CartChart
                                        title={getLocalizedValue(index['I17']?.titleEn, index['I17']?.titleFa)}
                                        subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                        value={
                                            !exampleChart_shown && data?.dataseries?.length > 0
                                                ? Number(data.dataseries[data.dataseries.length - 1].indicators.I13 || 0)
                                                    .toLocaleString(i18n.language === 'fa' ? 'fa-IR' : 'en-US', {
                                                        maximumFractionDigits: 0,
                                                    })
                                                : i18n.language === 'fa' ? '۴۰' : '40'
                                        }
                                        growValue={!exampleChart_shown ? calculateGrowth('I17') : '+7'}
                                        color={'#8E54E9'}
                                        onClick={() => handle_definition_modal("I17")}
                                        type={t('public:people')}
                                    />

                                </div>


                                {/* I8 ****************************************************/}

                                <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                    <div className='flex w-[100%] h-[60px]'>
                                        <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                            <span className='text-[13px] font-[700]  '>
                                                {getLocalizedValue(index['I8']?.titleEn, index['I8']?.titleFa)}
                                            </span>
                                        </div>
                                        <div onClick={() => handle_definition_modal("I8")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                            <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                        </div>
                                    </div>
                                    <AreaChart
                                        data={!exampleChart_shown ? getTransformedDataByIndicator("I8") : sampleChartData.I34[lang]}
                                        dataKey={!exampleChart_shown ? 'I8' : 'I34'}
                                        yLabel={t('public:people')}
                                    // xLabel={t('chart:I34')}
                                    />
                                </div>



                                {/* I3 && I4 ****************************************************/}
                                <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '300px' }}>
                                    {/*I3  ****************************************************/}

                                    <div className='flex flex-col justify-center space-y-[20px] items-start bg-[#F5F4FF] rounded-[20px] p-[20px]' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I3']?.titleEn, index['I3']?.titleFa)}                                                    </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I3")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>

                                        <CustomShapeBarChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I3") || '' : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? 'I3' : 'I34'}

                                            color={'#FFC701'} yLabel={t('chart:costcurrency')}
                                        />

                                    </div>

                                    {/*I4  ****************************************************/}
                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I4']?.titleEn, index['I4']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I1_text', { AP: `${QA01}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I4")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>

                                        <StackedBarChart
                                            data={!exampleChart_shown ? getTransformedDataByTwoIndicator("IQA04", "QB_01_17") || '' : sampleChartData.I34[lang]}
                                            dataKey1={!exampleChart_shown ? 'IQA04' : 'I34'}
                                            dataKey2={!exampleChart_shown ? 'QB_01_17' : 'I34'}

                                            color={'#8e54e9'} yLabel={t('chart:costcurrency')}
                                        />
                                    </div>
                                </div>



                                {/* I13 && I14****************************************************/}

                                <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '300px' }}>

                                    {/* I13 ****************************************************/}
                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I13']?.titleEn, index['I13']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I13")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart
                                            percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I13)?.toFixed(2) || ''
                                                    : '60'
                                            } grayColor={'#EBEBEE'} purpleColor={'#04D826'} />
                                    </div>

                                    {/* I14 ****************************************************/}
                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I14']?.titleEn, index['I14']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I14")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart
                                            percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I14)?.toFixed(2) || ''
                                                    : '60'
                                            } grayColor={'#EBEBEE'} purpleColor={'#FFC701'} />
                                    </div>
                                </div>


                                {/* I9 && I10 ****************************************************/}
                                <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '300px' }}>
                                    {/* I9 ****************************************************/}
                                    <div className='flex flex-col justify-center  items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I9']?.titleEn, index['I9']?.titleFa)}
                                                </span>

                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {t('chart:I3_text', { SP: `${QA07}` })}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I9")} className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I9")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <BarSimpel
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I9") || '' : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? "I9" : "I34"}
                                            color={'#D81B60'} yLabel={t('chart:costcurrency')} xLabel={t('chart:I4_title')} />

                                    </div>

                                    {/* I10 ****************************************************/}
                                    <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I10']?.titleEn, index['I10']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {t('chart:I3_text', { SP: `${QA07}` })}
                                                </span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I10")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <BarSimpel
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I10") || '' : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? "I10" : "I34"}
                                            color={'#75AAFF'} yLabel={t('public:percent')} xLabel={t('chart:I4_title')} />
                                    </div>
                                </div>





                                {/* I38 ****************************************************/}
                                <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                    <div className='flex w-[100%] h-[60px]'>
                                        <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                            <span className='text-[13px] font-[700]  '>
                                                {getLocalizedValue(index['I38']?.titleEn, index['I38']?.titleFa)}
                                            </span>
                                        </div>
                                        <div onClick={() => handle_definition_modal("I46")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                            <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                        </div>
                                    </div>
                                    <AreaChart
                                        data={!exampleChart_shown ? getTransformedDataByIndicator("I38") : sampleChartData.I32[lang]}
                                        dataKey={!exampleChart_shown ? 'I38' : 'I32'}
                                        yLabel={t('public:currency')}
                                        color={'#B441CA'}
                                    // xLabel={t('chart:I34')}
                                    />
                                </div>

                            </div>










                            {/* sidebar********************************* */}

                            <div className='hidden xl:flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right ' >

                                <div className='flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right' >

                                    <div className='flex w-[100%] h-[1110px] bg-[#F5F4FF] rounded-[20px] text-[#4d4d4d]'>
                                        <LineHorizental QA01={QA01} data={!exampleChart_shown ? lastQB || '' : sampleChartData.Icommiunication} />
                                    </div>

                                    {/* I29 ****************************************************/}
                                    <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                        <div className='flex w-[100%] '>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I29']?.titleEn, index['I29']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                </span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I12")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart
                                            percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I29)?.toFixed(0) || ''
                                                    : '60'
                                            } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                    </div>


                                    {/* I31 ****************************************************/}
                                    <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                        <div className='flex w-[100%] '>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]'>
                                                    {getLocalizedValue(index['I31']?.titleEn, index['I31']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                </span>
                                            </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                                <img onClick={() => handle_definition_modal("I31")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <GaugeChart
                                            percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I31)?.toFixed(2) || ''
                                                    : '30'
                                            } grayColor={'#EBEBEE'} purpleColor={'#8e54e9'} />
                                    </div>




                                </div>
                            </div>




                        </div>






                        {/* show more charts */}
                        {showMoreChart &&
                            <div className='flex justify-start items-start   space-x-[19px] rtl:space-x-reverse   w-[100%]    text-[#4d4d4d]  ' >

                                <div className='flex flex-col space-y-[19px] h-fit   w-[100%]  ltr:float-right rtl:float-left xl:w-[calc(100% - 385px)]' >

                                    {/* I36 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I36']?.titleEn, index['I36']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I36")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I36") : sampleChartData.I32[lang]}
                                            dataKey={!exampleChart_shown ? 'I36' : 'I32'}
                                            yLabel={t('public:currency')}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>


                                    {/* I41 && I7 ****************************************************/}
                                    <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '300px' }}>
                                        {/*I41  ****************************************************/}

                                        <div className='flex flex-col justify-center space-y-[20px] items-start bg-[#F5F4FF] rounded-[20px] p-[20px]' style={{ width: '50%', height: '300px' }}>
                                            <div className='flex w-[100%] h-[60px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I41']?.titleEn, index['I41']?.titleFa)}                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {t('chart:I3_text', { SP: `${QA07}` })}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I41")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>

                                            <CustomShapeBarChart
                                                data={!exampleChart_shown ? getTransformedDataByIndicator("I41") || '' : sampleChartData.I34[lang]}
                                                dataKey={!exampleChart_shown ? 'I41' : 'I34'}

                                                color={'#FFC701'} yLabel={t('chart:costcurrency')}
                                            />

                                        </div>

                                        {/*I7  ****************************************************/}
                                        <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                            <div className='flex w-[100%] h-[60px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I7']?.titleEn, index['I7']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I3_text', { SP: `${QA07}` })}</span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I7")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <BarHorizental
                                                data={!exampleChart_shown ? getTransformedDataByIndicator("I7") || '' : sampleChartData.I34[lang]}
                                                dataKey={!exampleChart_shown ? 'I7' : 'I34'}
                                                color={'#8e54e9'} yLabel={t('chart:costcurrency')}
                                            />

                                        </div>
                                    </div>

                                    {/* I18 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I18']?.titleEn, index['I18']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I18")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I18") : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? 'I18' : 'I34'}
                                            yLabel={t('public:people')}
                                            color={'#FF9800'}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>

                                    {/* I32 && I33 ****************************************************/}
                                    <div className='flex space-x-[24px] rtl:space-x-reverse ' style={{ width: '100%', height: '300px' }}>

                                        {/* I32 ****************************************************/}
                                        <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                            <div className='flex w-[100%] h-[60px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I32']?.titleEn, index['I32']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>

                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I32")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I32)?.toFixed(2) || ''
                                                        : '60'
                                                } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                        </div>

                                        {/* I33 ****************************************************/}
                                        <div className='flex flex-col space-y-[20px] justify-center items-center bg-[#F5F4FF] rounded-[20px] p-5' style={{ width: '50%', height: '300px' }}>
                                            <div className='flex w-[100%] h-[60px]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I33']?.titleEn, index['I33']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>

                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I33")} className='cursor-pointer' src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I33)?.toFixed(2) || ''
                                                        : '20'
                                                } grayColor={'#EBEBEE'} purpleColor={'#B441CA'} />
                                        </div>
                                    </div>

                                    {/* I19 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I19']?.titleEn, index['I19']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I19")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I19") : sampleChartData.I32[lang]}
                                            dataKey={!exampleChart_shown ? 'I19' : 'I26'}
                                            yLabel={t('public:people')}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>


                                    {/* Three Cards  */}
                                    <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[20px]' style={{ width: '100%', height: '125px' }}>
                                        {/* I30 ****************************************************/}
                                        <CartChart
                                            title={getLocalizedValue(index['I30']?.titleEn, index['I30']?.titleFa)}
                                            subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                            value={!exampleChart_shown ? data?.dataseries[data.dataseries.length - 1]?.indicators?.I5 : '5000000'}
                                            growValue={!exampleChart_shown ? calculateGrowth('I30') : '-4'}
                                            color={'#75AAFF'}
                                            onClick={() => handle_definition_modal("I30")}
                                            type={t('public:currency')}
                                        />
                                        {/* I35 ****************************************************/}
                                        <CartChart
                                            title={getLocalizedValue(index['I35']?.titleEn, index['I35']?.titleFa)}
                                            subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                            value={(!exampleChart_shown) ? (data?.dataseries[data.dataseries.length - 1]?.indicators?.I16) : '7000000'}
                                            growValue={!exampleChart_shown ? calculateGrowth('I35') : '+4'}

                                            color={'#FFCC00'}
                                            onClick={() => handle_definition_modal("I35")}
                                            type={t('public:currency')}
                                        />
                                        {/* I48 ****************************************************/}
                                        <CartChart
                                            title={getLocalizedValue(index['I48']?.titleEn, index['I48']?.titleFa)}
                                            subTitle={t('chart:I3_text', { SP: `${QA07}` })}
                                            value={(!exampleChart_shown) ? (data?.dataseries[data.dataseries.length - 1]?.indicators?.I13) : '40'}
                                            growValue={!exampleChart_shown ? calculateGrowth('I48') : '+7'}

                                            color={'#8E54E9'}
                                            onClick={() => handle_definition_modal("I48")}
                                            type={t('public:currency')}

                                        />

                                    </div>

                                    {/* I37 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I37']?.titleEn, index['I37']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I37")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I37") : sampleChartData.I32[lang]}
                                            dataKey={!exampleChart_shown ? 'I37' : 'I32'}
                                            yLabel={t('public:currency')}
                                            color={'#04D826'}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>

                                    {/* I47 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I47']?.titleEn, index['I47']?.titleFa)}
                                                </span>
                                                <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                    {t('chart:I3_text', { SP: `${QA07}` })}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I47")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <BarSimpel
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I47") || '' : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? "I47" : "I34"}
                                            color={'#D81B60'} yLabel={t('chart:costcurrency')} xLabel={t('chart:I4_title')} />


                                    </div>


                                    {/* I46 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I46']?.titleEn, index['I46']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I46")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I46") : sampleChartData.I32[lang]}
                                            dataKey={!exampleChart_shown ? 'I46' : 'I32'}
                                            yLabel={t('public:currency')}
                                            color={'#FFC701'}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>

                                    {/* I39 ****************************************************/}
                                    <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%', height: '350px' }}>
                                        <div className='flex w-[100%] h-[60px]'>
                                            <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                <span className='text-[13px] font-[700]  '>
                                                    {getLocalizedValue(index['I39']?.titleEn, index['I39']?.titleFa)}
                                                </span>
                                            </div>
                                            <div onClick={() => handle_definition_modal("I46")} className='flex flex-col float-right w-[18px] cursor-pointer'>
                                                <img className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                        <AreaChart
                                            data={!exampleChart_shown ? getTransformedDataByIndicator("I39") : sampleChartData.I34[lang]}
                                            dataKey={!exampleChart_shown ? 'I39' : 'I32'}
                                            yLabel={t('public:currency')}
                                            color={'#75AAFF'}
                                        // xLabel={t('chart:I34')}
                                        />
                                    </div>

                                </div>

                                {/* sidebar2********************************* */}
                                <div className='hidden xl:flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right ' >

                                    <div className='flex flex-col  space-y-[19px]  w-[367px] h-[100%] ltr:float-left rtl:float-right' >

                                        <div className='flex flex-col bg-[#F5F4FF] rounded-[20px] p-5 space-y-[32px]' style={{ width: '100%' }}>
                                            <div className='flex w-[100%]'>
                                                <div className='flex flex-col float-left w-[100%] space-y-[15px]'>
                                                    <span className='text-[13px] font-[700]  '></span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'></span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <div className="flex flex-col w-[100%] space-y-[15px]">
                                                <div className="w-full">
                                                    {Object.entries(dataseries[0]?.indicators || {})
                                                        .filter(([key, value]) => {
                                                            // Match I22 to I28 and exclude zero values
                                                            const match = /^I(2[2-8])$/.test(key); // Matches I22, I23, ..., I28
                                                            return match;
                                                        })
                                                        .map(([key, value], ind) => {
                                                            const colors = ['#6c1ce8', '#b441ca', '#4caf50', '#ff9800', '#3f51b5', '#e91e63', '#00bcd4']; // 7 colors for I22-I28

                                                            return (
                                                                <div key={key} className="flex flex-col w-[100%] space-y-[15px] h-[40px] text-[14px] font-[400]">
                                                                    <div className="flex w-[100%] h-[20px] items-center text-[14px] font-[400] text-[#4d4d4d]">
                                                                        {/* Label (translated) */}
                                                                        <div className="w-fit text-[10px] font-[400] whitespace-nowrap overflow-hidden text-ellipsis">
                                                                            {getLocalizedValue(index[key]?.titleEn, index[key]?.titleFa)}

                                                                        </div>


                                                                        {/* Colored line (flexible divider) */}
                                                                        <div
                                                                            className="flex-grow mx-[5px] h-[1px]"
                                                                            style={{ backgroundColor: colors[(ind) % colors.length] }}
                                                                        />

                                                                        {/* Value */}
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




                                        {/* I11 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I11']?.titleEn, index['I11']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I11")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I11)?.toFixed(2) || ''
                                                        : '80'
                                                } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                        </div>



                                        {/* I34 */}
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
                                                <FunnelCh QC01={dataseries[0]?.indicators["IQC01"]}
                                                    QC02={dataseries[0]?.indicators["IQC02"]}
                                                    QC03={dataseries[0]?.indicators["IQC03"]}
                                                    QC05={dataseries[0]?.indicators["IQC05"]}
                                                />
                                            </div>
                                        </div>


                                        {/* I12 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I12']?.titleEn, index['I12']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I12")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I12)?.toFixed(2) || ''
                                                        : '80'
                                                } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                        </div>


                                        {/* I42 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I42']?.titleEn, index['I42']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I42")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>


                                            <Pie_rounded percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I42)?.toFixed(2) || ''
                                                    : '20'
                                            } color={'#fff'} fill={'#61C4D4'} />

                                        </div>

                                        {/* I43 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I43']?.titleEn, index['I43']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I43")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>

                                            <Pie_rounded percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I43)?.toFixed(2) || ''
                                                    : '20'
                                            } color={'#fff'} fill={'#8e54e9'} />
                                        </div>

                                        {/* I44 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I44']?.titleEn, index['I44']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I44")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I44)?.toFixed(2) || ''
                                                        : '80'
                                                } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                        </div>

                                        {/* I45 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I45']?.titleEn, index['I45']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I45")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>

                                            <Pie_rounded percentage={
                                                !exampleChart_shown
                                                    ? Number(newestDataSeries?.indicators?.I45)?.toFixed(2) || ''
                                                    : '20'
                                            } color={'#fff'} fill={'#8e54e9'} />
                                        </div>

                                        {/* I50 ****************************************************/}
                                        <div className='flex flex-col w-[100%] h-[335px] items-center  space-y-[16px] bg-[#F5F4FF] rounded-[20px] p-5'>
                                            <div className='flex w-[100%] '>
                                                <div className='flex flex-col float-left w-[100%] space-y-[10px]'>
                                                    <span className='text-[13px] font-[700]'>
                                                        {getLocalizedValue(index['I50']?.titleEn, index['I50']?.titleFa)}
                                                    </span>
                                                    <span className='text-[11px] font-[400] text-[#7F8184]'>
                                                        {/* {t('chart:I3_text', { SP: `${QA07}` })} */}
                                                    </span>
                                                </div>
                                                <div className='flex flex-col float-right w-[18px]'>
                                                    <img onClick={() => handle_definition_modal("I50")} className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                                </div>
                                            </div>
                                            <GaugeChart
                                                percentage={
                                                    !exampleChart_shown
                                                        ? Number(newestDataSeries?.indicators?.I50)?.toFixed(2) || ''
                                                        : '60'
                                                } grayColor={'#EBEBEE'} purpleColor={'#FF9800'} />
                                        </div>



                                    </div>
                                </div>




                            </div>
                        }

                        {/* button to show more charts */}
                        <div className='flex justify-center items-center   w-[100%]  h-[50px] text-[#000] '>
                            {!showMoreChart &&
                                <button onClick={handleMoreCharts}
                                    className='bg-[#8E54E9] hover:bg-[#6200EE] rounded-[4px]  text-[#FFF] w-[87px] h-[37px] cursor-pointer '>{t('public:more')}</button>
                            }
                        </div>
                    </div>




                </div >

                :
                <>
                    <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <img src={'/images/icons/spinner.webp'} className='w-[200px] h-auto' />
                    </div>
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">

                    </div>
                </>

            }



            {/* wellcomeModal */}
            {
                welcomeModal ? (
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
                ) : null
            }



            {/* wellcomeModal */}
            {
                exampleChartModal ? (
                    <>
                        <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                            <div className="relative w-[445px] h-[304px] my-1" >
                                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                    <div className='flex w-full h-[30px] p-[25px] items-center ltr:justify-end rtl:justify-start' >
                                        <img onClick={handleCloseExampleChartModal} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                    </div>

                                    <div className=" flex flex-col w-full justify-center items-start   p-[40px] text-center ">


                                        <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                            <img src={'/images/icons/warning.svg'} className='w-[25px] h-auto' />

                                            <div className='flex flex-col w-full space-y-[19px] items-center'>
                                                <b>نمایش داده های نمونه</b>

                                                <span className='text-[14px] font-[500]'>
                                                    {t('public:examplechartmodal_1')}
                                                </span>
                                                <Link to={`/brands`} className="flex w-[100%] h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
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
                ) : null
            }

            {
                realChartModal ? (
                    <>
                        <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                            <div className="relative w-[445px] h-[304px] my-1" >
                                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                    <div className=" flex flex-col w-full justify-center items-start  pt-[22px] pb-[42px] pr-[23px] pl-[23px] text-center ">

                                        <div className='flex w-full ltr:justify-end rtl:justify-start'>
                                            <img onClick={() => setRealChartModal(false)} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                        </div>

                                        <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                            <img src={'/images/icons/warning.svg'} className='w-[25px] h-auto' />
                                            <span className='text-[18px] font-[700]'>
                                            </span>

                                            <div className='flex flex-col w-full space-y-[19px] items-center'>
                                                <span className='text-[14px] font-[500]'>
                                                    داده هایی که در نمودارهای این صفحه نمایش داده شده اند همگی از داده های ورودی شما در بخش آنالیز است. جهت تکمیل داده ها از این قسمت می توانید وارد شوید
                                                </span>
                                                <Link to={`/sale-marketing`} className="flex w-[364px] h-[37px] justify-center items-center  rounded-[4px] text-[#FFF]  font-[700] text-[14px] bg-[#8E54E9]"
                                                    type="button"
                                                >
                                                    آنالیز کسب و کار
                                                </Link>
                                            </div>

                                        </div>







                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

                    </>
                ) : null
            }

            {
                addDataseriesModal ? (
                    <>
                        <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                            <div className="relative w-[445px] h-[304px] my-1" >
                                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                    <div className=" flex flex-col w-full justify-center items-start  pt-[22px] pb-[42px] pr-[23px] pl-[23px] text-center ">

                                        <div className='flex w-full ltr:justify-end rtl:justify-start'>
                                            <img onClick={() => setAddDataseriesModal(false)} src={'/images/icons/close-square.svg'} className='w-[20px] h-[20px]' />
                                        </div>

                                        <div className='flex flex-col justify-center items-center w-full  text-[#4d4d4d] space-y-[28px]'>
                                            <img src={'/images/icons/warning.svg'} className='w-[25px] h-auto' />
                                            <span className='text-[18px] font-[700]'>
                                            </span>

                                            <div className='flex flex-col w-full space-y-[19px] items-center'>
                                                <b>داده های نمونه</b>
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
                ) : null
            }


            {/* Guide Modal */}
            {
                currentGuide > 0 && currentGuide <= guides.length && (
                    <GuideModal
                        step={guides[currentGuide - 1].step}
                        content={guides[currentGuide - 1].content}
                        onClose={handleGuideClose}
                        top={guides[currentGuide - 1].top}
                    />
                )
            }

            {
                isAlertModalVisible && (
                    <AlertModal
                        title={t('chart:modalCompleteDataTitle')}
                        text={t('chart:modalCompleteDataText')}
                        onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                    />
                )
            }


            {
                isdefinitionModal && (
                    <DefinitionModal
                        data={datadefinition}
                        onClose={() => setIsdefinitionModal(false)}
                    />
                )
            }
        </>
    );
};

export default Dashborad;


