import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import Attention from '../../components/Attention';
import Hint from '../../components/Hint';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import Range from '../components/Range';
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal'
import { Link, useParams } from 'react-router-dom';
import CustomDropdown from '../../components/CustomDropdown'

const InitialSetting = (props) => {
    const { t, i18n } = useTranslation(['public', 'analysis']);

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    let navigate = useNavigate();
    const [selectedOption, setSelectedOption] = useState();

    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(0);
    const [selectedBrandName, setSelectedBrandName] = useState(null);
    const [percentComplete, setPercentComplete] = useState(0);


    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [isAlertModalEmpty, setIsAlertModalEmpty] = useState(false);
    const [isAlertModalCalculate, setIsAlertModalCalculate] = useState(false);
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false);

    const [stepOne, setStepOne] = useState(false)
    const [stepThree, setStepThree] = useState(false)

    const [textMesssage, setTextMesssage] = useState('')

    const [QA07, setQA07] = useState('');
    const [typeQA07, setTypeQA07] = useState('');

    const [timeInterval, setTimeIntervl] = useState('');
    const [QA01, setQA01] = useState('');
    const [QA08, setQA08] = useState();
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
                    const { QA07, typeQA07, QA01, QA08 } = response.data.data;
                    setQA01(QA01);
                    setQA07(QA07);
                    setQA08(QA08);
                    setValue(QA07);
                    setSelectedOption(QA01)
                    setTypeQA07(typeQA07)
                }
            })
            .catch(error => {
                setQA07('');
                setTimeIntervl('');
                setQA01('')
            });
    }, [selectedBrand]);



    const handleSelectChangeFarmeAnalysis = (selectedValue) => {
        const selectedTime = timeDataList.find((item) => item.value === selectedValue);
        if (selectedTime) {
            setQA01(selectedTime.value);
        }
    };

    const timeDataList = [
        { label: t('analysis:30days'), value: '30' },
        { label: t('analysis:90days'), value: '90' },
        { label: t('analysis:180days'), value: '180' },
        { label: t('analysis:365days'), value: '365' },
    ];

    const handleSubmit = async () => {
        if (!QA01 || !QA07) {
            setIsAlertModalEmpty(true);
            setTextMesssage(t('analysis:completeThreeStep'));
            return;
        }

        if (parseInt(QA01) < parseInt(QA07)) {
            setIsAlertModalCalculate(true);
            setTextMesssage(t('analysis:error_initila_setting'));
            return;
        }
        const postData = {
            brandIdSelected: selectedBrand,
            QA07: QA07,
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
            setIsAlertModalSubmit(true);

            // Close modal after 10 seconds and then redirect
            setTimeout(() => {
                navigate(`/initialSettingSubmitted/${selectedBrand}`)
            }, 10000);
            // navigate(`/initialSettingSubmitted/${selectedBrand}`)
        } catch (error) {
            console.error('Error creating brand profile:', error);
        }

    };



    return (
        <>
            <div className={`flex flex-col space-y-[32px] pb-[24px]  bg-white    }`} style={{ width: '100%' }}>
                <div className='w-full bg-[#00017b] h-[50px] '>
                    <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
                        {t('analysis:initialSettingBanner')}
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
                <div className='flex px-[48px]'>
                    <Attention
                        title={t('analysis:initialSettingAttention', { brand: `(${selectedBrandName})` })}
                    />
                </div>
                <div className='flex pr-[48px] pl-[48px] '>

                    <div className='flex flex-col  text-justify  space-y-[32px]  ' style={{ width: '100%' }}>
                        <Hint text={t('analysis:initialSettingHint')} />

                        {/* question 1 */}
                        <div className='flex flex-col w-full space-y-[16px] p-[60px] border-[0.5px] rounded-[4px] border-dashed border-[#8E54E9] text-[#4d4d4d]'>
                            <div className='flex flex-col text-justify space-y-[24px]' style={{ width: '100%' }}>
                                <span className='text-[13px] font-[700] text-[#4d4d4d] '>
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
                                <span className='flex w-[100%] text-[13px] font-[700] text-[#4d4d4d]'>
                                    {t('analysis:initial_q1_main')} <span className='text-[#8E54E9] px-[4px]'>*</span>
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
                                            onChange={() => [setQA07(30), setTypeQA07('immediately')]}
                                            Checked={typeQA07 == 'immediately'}

                                        />
                                    </div>
                                    <div className='flex flex-col w-full items-start space-y-[22px] rtl:space-x-reverse'>

                                        <div className='flex w-full items-center space-x-[32px] rtl:space-x-reverse'>
                                            <Form.Check
                                                className='flex space-x-[8px] rtl:space-x-reverse  custom-radio-group items-center'
                                                onChange={() => [setTypeQA07('lessThanOneYear')]}
                                                name="group1"
                                                type={'radio'}
                                                id={`1`}
                                                checked={typeQA07 === 'lessThanOneYear'} // <-- this is the fix

                                            />
                                            {/* Duration Option */}
                                            <Form.Control
                                                className={`w-[177px] text-[10px] h-[37px] bg-[#F5F4FF]  text-center rounded-[4px] focus:outline-none ${typeQA07 === 'lessThanOneYear' ? '' : 'disabled'}`}
                                                type="text"
                                                placeholder={t('analysis:DurationPalceholder')}
                                                value={value}
                                                onChange={(e) => {
                                                    const val = e.target.value;
                                                    setTypeQA07('lessThanOneYear');  // Automatically check the radio
                                                    setValue(val);
                                                    setQA07(val);
                                                }}
                                            />
                                            <span className='text-[#7F8184] text-[13px] font-[500] pl-[4px] rtl:pr-[4px]'>{t('analysis:day_days')}</span>
                                        </div>

                                        <span className='flex w-[100%] text-[12px] font-[400] text-[#4d4d4d]'>
                                            {t('analysis:q1_days_text', { days: `(${value})` })}
                                        </span>
                                        <Range
                                            value={value}
                                            setValue={(val) => {
                                                setTypeQA07('lessThanOneYear'); // Automatically check the radio
                                                setValue(val);
                                                setQA07(val);
                                            }}
                                            setQA07={setQA07}
                                        />                                    </div>
                                </div>



                                <div className='flex w-full  pt-[10px] items-center space-x-[16px] rtl:space-x-reverse'>

                                    <Form.Check
                                        className='flex space-x-[8px] rtl:space-x-reverse  custom-radio-group items-center'
                                        onChange={() => [setQA07(365), setTypeQA07('moreThanOneYear'), setValue('')]}
                                        checked={typeQA07 == 'moreThanOneYear'}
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
                                        className={`w-[177px] text-[10px] h-[37px] bg-[#F5F4FF]  text-center rounded-[4px] focus:outline-none`}
                                    />
                                    <span className='text-[#7F8184] text-[13px] font-[500] '>{t('analysis:day_days')}</span>

                                </div>


                            </div>


                        </div>


                        {/* question 3 */}
                        <div className='flex flex-col w-full space-y-[32px] p-[60px] border-[0.5px] rounded-[4px] border-dashed border-[#8E54E9] text-[#4d4d4d]'>
                            <span className='flex text-[13px] font-[700] text-[#4d4d4d]'>
                                {t('analysis:initial_q3')} <span className='text-[#8E54E9] pl-[4px]'>*</span>
                            </span>
                            <span className='text-[13px] font-[400] text-[#4d4d4d] leading-[32px]'>
                                {t('analysis:initial_q3_desc')}
                            </span>


                            <div className='flex w-[100%] justify-end items-start space-x-[32px] rtl:space-x-reverse text-[13px] font-[500] pb-[60px]'>
                                <div>
                                    <div className='flex space-x-[16px] rtl:rtl:space-x-reverse'>
                                        <CustomDropdown
                                            options={timeDataList}
                                            placeholder={t('analysis:q3_Palceholder')}
                                            onChange={handleSelectChangeFarmeAnalysis}
                                            selectedOption={selectedOption}
                                            setSelectedOption={setSelectedOption}

                                        />

                                        {/* <button

                                        onClick={() =>
                                            QA01 ? [setTextMesssage(t('analysis:AverageTimeForAnalysis')),
                                            setIsAlertModalVisible(true), setStepThree(true)] : setIsAlertModalEmpty(true)
                                        }
                                        className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                                        {t('public:submit')}
                                    </button> */}
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className='flex justify-end items-center space-x-5 pt-[60px] ٖ rtl:space-x-reverse w-full mb-[100px] h-[150px] z-10'>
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







            {isAlertModalVisible && (
                <AlertModal
                    title={t('public:submitmodal_title')}
                    text={textMesssage}
                    onClick={() => setIsAlertModalVisible(false)}
                    icon={'/images/icons/tick-square.svg'}
                />
            )}

            {isAlertModalEmpty && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsAlertModalEmpty(false)}
                    icon={'/images/icons/warning.svg'}
                />
            )}
            {isAlertModalCalculate && (
                <AlertModal
                    title={t('analysis:error_initila_settingTitle')}
                    text={t('analysis:error_initila_settingText')}
                    onClick={() => setIsAlertModalCalculate(false)}
                    icon={'/images/icons/warning.svg'}
                />
            )}
            {isAlertModalSubmit && (
                <AlertModal
                    title={t('public:submitmodal_title')}
                    text={t('public:submitmodal_text')}
                    onClick={() => {
                        setIsAlertModalSubmit(false); // Close modal
                        navigate(`/initialSettingSubmitted/${selectedBrand}`);              // Redirect immediately
                    }}
                    icon={'/images/icons/tick-square.svg'}


                />
            )}
        </>


    );
}

export default InitialSetting;
