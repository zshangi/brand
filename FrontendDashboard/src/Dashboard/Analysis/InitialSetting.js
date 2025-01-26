import React, { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Attention from '../components/Attention';
import Hint from '../components/Hint';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import Range from './components/Range';
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import AlertModal from '../../Dashboard/components/AlertModal'
import { Link, useParams } from 'react-router-dom';

const InitialSetting = (props) => {
    const { t,i18n } = useTranslation(['public', 'analysis']);
    const userLogin = useSelector(state => state.userLogin);
    const { userInfo } = userLogin;
    let navigate = useNavigate();

    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(0);
    const [selectedBrandName, setSelectedBrandName] = useState(null);
    const [percentComplete, setPercentComplete] = useState(0);


    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

    const [stepOne, setStepOne] = useState(false)
    const [stepTwo, setStepTwo] = useState(false)
    const [stepThree, setStepThree] = useState(false)

    const [titleMesssage, setTitleMesssage] = useState('')
    const [textMesssage, setTextMesssage] = useState('')


    const [showModalSubmit, setShowModalSubmit] = useState(false)

    const [QA07, setQA07] = useState('');
    const [typeQA07, setTypeQA07] = useState('');

    const [timeInterval, setTimeIntervl] = useState('');
    const [QA01, setQA01] = useState('');
    const [QA08, setQA08] = useState(false);
    const [value, setValue] = useState('');
    const [valueQA08, setValueQA08] = useState('');

    useEffect(() => {
        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;
                setBrands(fetchedBrands);

                // Find the active brand
                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                console.log(activeBrand)
                setSelectedBrand(activeBrand._id);
                setSelectedBrandName(activeBrand.name)


            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, []);

    useEffect(() => {
        axios.get(`/api/v1/analysis/initial-setting/${selectedBrand}/`)
            .then(response => {
                if (response.data.status === 'success') {
                    const { QA07, timeInterval, QA01 } = response.data.data;
                    setTimeIntervl(timeInterval);
                    setQA01(QA01);
                    setQA07(QA07);
                    setQA08(QA08);
                    setValue(QA07);
                    setTypeQA07(typeQA07)
                }
            })
            .catch(error => {
                setQA07('');
                setTimeIntervl('');
                setQA01('')
            });
    }, [selectedBrand]);

    const handleSelectChange = (e) => {
        const selectedTime = timeIntervalList.find((item) => item.value === e.target.value);
        if (selectedTime) {
            setTimeIntervl(selectedTime.value);
        }
    };

    const handleSelectChangeFarmeAnalysis = (e) => {
        const selectedTime = timeDataList.find((item) => item.value === e.target.value);
        if (selectedTime) {
            setQA01(selectedTime.value);
        }
    };

    const timeIntervalList = [
        { label: t('analysis:7days'), value: '7' },
        { label: t('analysis:14days'), value: '14' },
        { label: t('analysis:30days'), value: '30' },
        { label: t('analysis:45days'), value: '45' },
        { label: t('analysis:60days'), value: '60' },
        { label: t('analysis:90days'), value: '90' },
        { label: t('analysis:120days'), value: '120' },
        { label: t('analysis:150days'), value: '150' },
        { label: t('analysis:180days'), value: '180' },
    ];

    const timeDataList = [
        { label: t('analysis:30days'), value: '30' },
        { label: t('analysis:90days'), value: '90' },
        { label: t('analysis:180days'), value: '180' },
        { label: t('analysis:365days'), value: '365' },
    ];

    const handleSubmit = async () => {
        if (!stepOne || !stepTwo || !stepThree) {
            setIsAlertModalVisible(true);
            setTextMesssage(t('analysis:completeThreeStep'));
        } else if (QA01 < QA07) {
            setIsAlertModalVisible(true);
            setTextMesssage('qa>sos');
        } else {
            const postData = {
                brandIdSelected: selectedBrand,
                QA07: QA07,
                timeInterval: timeInterval,
                QA01: QA01,
                QA08: QA08,
                typeQA07: typeQA07,
                user_id: userInfo.id,
            };
    
            try {
                const response = await axios.post(
                    'api/v1/analysis/add-initial-setting/',
                    postData,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        }
                    }
                );
                console.log('Brand profile Added Step One:', response.data);
                setShowModalSubmit(true);
            } catch (error) {
                console.error('Error creating brand profile:', error);
            }
        }
    };
    


    return (
        <>

<div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white    }`} style={{ width: '100%' }}>
<div className='w-full bg-[#00017b] h-[50px] '>
                   <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                   {i18n.language === "fa" ?
                <span>پیش از ورود اطلاعات در این قسمت، مطمئن شوید تنظیمات مربوط کسب و کار/ برند خود را انجام داده باشید. فقط کافی است این تنظیمات را یکبار انجام دهید! </span>
                :
                <span>Before entering information in this section, make sure you have configured your business/brand settings. You only need to do this once!</span>
              }
                    </div>
                    </div>
                <Breadcrumb title={t('analysis:BreadcrumbInitialSetting')}
                    selectedBrand={selectedBrand}
                    setSelectedBrand={setSelectedBrand}
                    selectedBrandName={selectedBrandName}
                    setSelectedBrandName={setSelectedBrandName}
                    brands={brands}
                    setBrands={setBrands}
                    percentComplete={percentComplete}
                    setPercentComplete={setPercentComplete}
                />
                <Attention
                    title={t('analysis:initialSettingAttention', { brand: `(${selectedBrandName})` })}
                />
                <Hint text={t('analysis:initialSettingHint')} mr={48} ml={48} />
                <div className='flex pr-[48px] pl-[48px] '>
                <div className='flex flex-col  text-justify pr-[48px] pl-[48px] space-y-[32px] overflow-y-auto pb-[200px]' style={{ width: '100%', height: '500px' }}>
                    {/* question 1 */}
                    <div className='flex flex-col w-full space-y-[16px] p-[60px] border-[0.5px] rounded-[4px] border-dashed border-[#8E54E9] text-[#4d4d4d]'>
                        <div className='flex flex-col text-justify space-y-[24px]' style={{ width: '100%' }}>
                            <span className='text-[13px] font-[700] text-[#4d4d4d]'>
                                {t('analysis:initial_q1')}
                            </span>
                            <span className='text-[13px] leading-[32px] font-[400] text-[#4d4d4d]'>
                                {t('analysis:initial_q1_desc')}
                            </span>
                        </div>
                        <div className='flex w-full justify-center items-center'>
                            <Hint text={t('analysis:q1_hint')} />
                        </div>
                        <div className='flex flex-col space-y-[20px] w-full  pt-[20px]'>
                            <span className='flex w-[50%] text-[13px] font-[700] text-[#4d4d4d]'>
                                {t('analysis:initial_q1_main')} <span className='text-[#8E54E9] pr-[4px] rtl:pl-[4px]'>*</span>
                            </span>

                            <div className='flex flex-col w-[50%] justify-start items-start space-y-[50px] rtl:space-x-reverse text-[13px] font-[500]'>
                                <div className='flex w-full space-x-[32px] rtl:space-x-reverse'>
                                    {/* Immediately Option */}

                                    <Form.Check
                                        className='flex space-x-[8px] rtl:space-x-reverse  custom-radio-group items-center'
                                        label={t('analysis:Immediately')}
                                        name="group1"
                                        type={'radio'}
                                        id={`1`}
                                        onChange={() => [setQA07(30),setTypeQA07('immediately')]}

                                    />
                                </div>
                                <div className='flex flex-col w-full items-start space-y-[22px] rtl:space-x-reverse'>

                                    <div className='flex w-full items-center space-x-[32px] rtl:space-x-reverse'>
                                        <Form.Check
                                            className='flex space-x-[8px] rtl:space-x-reverse  custom-radio-group items-center'
                                            onChange={() => [setTypeQA07('chooseRange')]}
                                            name="group1"
                                            type={'radio'}
                                            id={`1`}

                                        />
                                        {/* Duration Option */}
                                        <Form.Control
                                            className={`w-[177px] text-[10px] h-[37px] ${!QA08 ? 'bg-[#F5F4FF]' : 'disable'} text-center rounded-[4px] focus:outline-none`} type="text"

                                            placeholder={t('analysis:DurationPalceholder')}
                                            value={value}
                                            onChange={(e) => {
                                                setValue(e.target.value);
                                                setQA07(e.target.value); // Set to "duration" when typing in the text box
                                            }}
                                        />
                                        <span className='text-[#7F8184] text-[13px] font-[500] pl-[4px] rtl:pr-[4px]'>{t('analysis:day_days')}</span>
                                    </div>

                                    <span className='flex w-[100%] text-[12px] font-[400] text-[#4d4d4d]'>
                                        {t('analysis:q1_days_text', { days: `(${value})` })}
                                    </span>
                                    <Range value={value} setValue={setValue} />
                                </div>
                            </div>



                            <div className='flex w-full  pt-[10px] items-center space-x-[16px] rtl:space-x-reverse'>

                                <Form.Check
                                    className='flex space-x-[8px] rtl:space-x-reverse  custom-radio-group items-center'
                                    onChange={() => [setQA07(365),setTypeQA07('moreThanOneYear')]}

                                    label={t('analysis:morethanoneyear')}
                                    name="group1"
                                    type={'radio'}
                                    id={`1`}

                                />

                                <Form.Control
                                    type="text"
                                    placeholder={t('analysis:DurationPalceholder')}
                                    value={QA08}
                                    onChange={(e) => setQA08(e.target.value)}
                                    className={`w-[177px] text-[10px] h-[37px] ${!QA08 ? 'bg-[#F5F4FF]' : 'disable'} text-center rounded-[4px] focus:outline-none`}
                                />
                                <span className='text-[#7F8184] text-[13px] font-[500] '>{t('analysis:day_days')}</span>

                            </div>


                        </div>
                        <div className='flex justify-end'>
                            <button onClick={() =>
                                [setTextMesssage(t('analysis:AverageTimeForSale')),
                                setIsAlertModalVisible(true), setStepOne(true)]
                            }
                                className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                                {t('public:submit')}
                            </button>
                        </div>

                    </div>

                    {/* question 2 */}
                    <div className='flex flex-col w-full space-y-[32px] p-[60px] border-[0.5px] rounded-[4px] border-dashed border-[#8E54E9] text-[#4d4d4d]'>
                        <span className='flex text-[13px] font-[700] text-[#4d4d4d]'>
                            {t('analysis:initial_q2')}  <span className='text-[#8E54E9] pl-[4px]'>*</span>
                        </span>
                        <span className='text-[13px] font-[400] text-[#4d4d4d] leading-[32px]'>
                            {t('analysis:initial_q2_desc_1')}
                        </span>
                        <span className='text-[13px] font-[400] text-[#4d4d4d]'>
                            {t('analysis:initial_q2_desc_2')}
                        </span>

                        <div className='flex w-[100%] justify-end items-start space-x-[40px] rtl:space-x-reverse text-[13px] font-[500]'>

                            <Form.Select
                                aria-label="Default select example"
                                className='w-[300px] h-[37px] text-[#7F8184] pl-[8px] bg-[#F5F4FF] focus:outline-none focus:ring-0 rounded-[8px] text-[12px] font-[300]'
                                onChange={handleSelectChange}
                                value={timeInterval} // added value here to pre-select the value
                            >
                                <option className="p-2 bg-[#FFF] space-x-2 rtl:space-x-reverse text-[#7F8184]">
                                    {t('analysis:q2_Palceholder')}
                                </option>
                                {timeIntervalList?.map((option) => (
                                    <option key={option.value}
                                        value={option.value}
                                        className="p-2 bg-[#FFF] space-x-2 rtl:space-x-reverse text-[#7F8184] text-[12px] font-[300]"
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </Form.Select>
                            <button onClick={() =>
                                [setTextMesssage(t('analysis:AverageTimeForEnterData')),
                                setIsAlertModalVisible(true),
                                setStepTwo(true)]}
                                className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                                {t('public:submit')}
                            </button>

                        </div>
                        <Hint text={t('analysis:q2_hint_1')} />
                    </div>

                    {/* question 3 */}
                    <div className='flex flex-col w-full space-y-[32px] p-[60px] border-[0.5px] rounded-[4px] border-dashed border-[#8E54E9] text-[#4d4d4d]'>
                        <span className='flex text-[13px] font-[700] text-[#4d4d4d]'>
                            {t('analysis:initial_q3')} <span className='text-[#8E54E9] pl-[4px]'>*</span>
                        </span>
                        <span className='text-[13px] font-[400] text-[#4d4d4d] leading-[32px]'>
                            {t('analysis:initial_q3_desc')}
                        </span>


                        <div className='flex w-[100%] justify-end items-start space-x-[32px] rtl:space-x-reverse text-[13px] font-[500]'>
                            <div>
                                <div className='flex space-x-[16px] rtl:rtl:space-x-reverse'>
                                    <Form.Select
                                        aria-label="Default select example"
                                        className='w-[300px] h-[37px] text-[#7F8184] pl-[8px] bg-[#F5F4FF] focus:outline-none focus:ring-0 rounded-[8px] text-[12px] font-[300]'
                                        onChange={(handleSelectChangeFarmeAnalysis)}
                                        value={QA01} // added value here to pre-select the value
                                    >
                                        <option className="p-2 bg-[#FFF] space-x-2 text-[#7F8184]">
                                            {t('analysis:q3_Palceholder')}

                                        </option>
                                        {timeDataList?.map((option) => (
                                            <option key={option.value}
                                                value={option.value}
                                                className="p-2 bg-[#FFF] space-x-2 rtl:space-x-reverse text-[#7F8184] text-[12px] font-[300]"
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </Form.Select>
                                    <button onClick={() =>
                                        [setTextMesssage(t('analysis:AverageTimeForAnalysis')),
                                        setIsAlertModalVisible(true), setStepThree(true)]}
                                        className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                                        {t('public:submit')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className='flex justify-end items-center space-x-5 ٖ rtl:space-x-reverse w-full mb-[100px] h-[150px] z-10'>
                        <button className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[13px] font-[700]'>
                            {t('public:cancel')}
                        </button>
                        <button
                            className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'
                            onClick={handleSubmit}
                        >
                            {t('public:save')}
                        </button>
                    </div>


                </div>
                </div>
            </div>




            {showModalSubmit ? (
                <>
                    <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <div className="relative w-[600px] h-fit my-1" >
                            <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[600px] bg-[#F5F4FF] outline-none focus:outline-none">
                                <div className=" flex flex-col justify-center items-start  pt-[22px] pb-[35px] pl-[25px] pr-[25px] text-center space-y-[16px]">

                                    <div className='flex justify-end rtl:justify-start w-full h-[20px]'>
                                        <img onClick={() => setShowModalSubmit(false)} src={'/images/icons/close-square.svg'} />
                                    </div>



                                    <div className=' flex flex-col items-start w-full h-fit space-y-[16px] '>

                                        <div className='flex flex-col w-full items-center space-y-[16px] pb-[20px]'>
                                            <img src={'/images/icons/danger.svg'} />
                                            <span className='text-[18px] font-[700]'>{t('public:submitMessage_1')}</span>
                                            <span className='text-[12px] font-[500]'>{t('public:submitMessage_2')}</span>

                                        </div>

                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className=' text-[12px] font-[700]'>{t('analysis:AverageTimeForSaleValue', { QA07: `${QA07}` })}</span>

                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className=' text-[12px] font-[700]'>{t('analysis:AverageTimeForAnalysisValue', { QA01: `${QA01}` })}</span>

                                        </div>
                                        <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                                            <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                                            <span className=' text-[12px] font-[700]'>{t('analysis:AverageTimeForEnterDataValue', { timeInterval: `${timeInterval}` })}</span>

                                        </div>




                                    </div>

                                    <div className="flex  w-full flex-col items-center justify-center  rounded-b space-y-3">
                                        <Link to={`/sale-marketing`}
                                            className="flex justify-center items-center w-full h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                                            type="button"
                                        >
                                            {t('public:confirm')}
                                        </Link>
                                        <Link onClick={() => setShowModalSubmit(false)} to="" className="flex w-full h-[37px] justify-center items-center  rounded-[4px] text-[#8E54E9]  font-[700] tex-[14px] border border-[#8E54E9]"
                                            type="button"
                                        >
                                            {t('public:cancel')}
                                        </Link>

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>


                </>
            ) : null}


            {isAlertModalVisible && (
                <AlertModal
                    title={''}
                    text={textMesssage}
                    onClick={() => setIsAlertModalVisible(false)}
                    icon={'/images/icons/tick-square.svg'}
                />
            )}
        </>


    );
}

export default InitialSetting;
