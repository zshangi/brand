import React, { useState, useEffect } from 'react';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import InputGroup from 'react-bootstrap/InputGroup';
import QuestionCheckBox from '../components/questions/QuestionCheckBoxList';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'
import CustomDropdown from '../components/CustomDropdown'



const StepOne = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,setGetData, getAnimationClass }) => {
  const { t } = useTranslation(['public', 'addBusiness']);
  const { i18n } = useTranslation();
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState(''); // Message for the alert modal
  const [brandProfileId, setBrandProfileId] = useState('');
  const [offering_type, setOffering_type] = useState('');
  const [dataLoaded, setDataLoaded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [business_type, setBusiness_type] = useState([]);
  const [business_operation_type, setBusiness_operation_type] = useState([]);
  const [industry, setIndustry] = useState([]);
  const [years_in_operation, setYears_in_operation] = useState('');
  const [years_in_business_unit, setYears_in_business_unit] = useState('');
  const [employee_count, setEmployee_count] = useState('');
  const [percentComplete,setPercentComplete] = useState()

  const [HelpMono1, setHelpMono1] = useState(false);
  const [HelpMono2, setHelpMono2] = useState(false);
  const [HelpMono3, setHelpMono3] = useState(false);

  // ********

  const handleToggleHelpMono_1 = () => setHelpMono1(!HelpMono1);
  const handleToggleHelpMono_2 = () => setHelpMono2(!HelpMono2);
  const handleToggleHelpMono_3 = () => setHelpMono3(!HelpMono3);


  const [allOptions, setAllOptions] = useState([
    { value: t('addBusiness:a2-1'), label: t('addBusiness:a2-1') },
    { value: t('addBusiness:a2-2'), label: t('addBusiness:a2-2') },
    { value: t('addBusiness:a2-3'), label: t('addBusiness:a2-3') },
    { value: t('addBusiness:a2-4'), label: t('addBusiness:a2-4') },
    { value: t('addBusiness:a2-5'), label: t('addBusiness:a2-5') },
    { value: t('addBusiness:a2-6'), label: t('addBusiness:a2-6') },
    { value: t('addBusiness:a2-7'), label: t('addBusiness:a2-7') },
    { value: t('addBusiness:a2-8'), label: t('addBusiness:a2-8') },
    { value: t('addBusiness:a2-9'), label: t('addBusiness:a2-9') },
    { value: t('addBusiness:a2-10'), label: t('addBusiness:a2-10') },
    { value: t('addBusiness:a2-11'), label: t('addBusiness:a2-11') },
    { value: t('addBusiness:a2-12'), label: t('addBusiness:a2-12') },
    { value: t('addBusiness:a2-13'), label: t('addBusiness:a2-13') },
    { value: t('addBusiness:a2-14'), label: t('addBusiness:a2-14') },
    { value: t('addBusiness:a2-15'), label: t('addBusiness:a2-15') },
    { value: t('addBusiness:a2-16'), label: t('addBusiness:a2-16') },
    { value: t('addBusiness:a2-17'), label: t('addBusiness:a2-17') },
    { value: t('addBusiness:a2-18'), label: t('addBusiness:a2-18') },
    { value: t('addBusiness:a2-19'), label: t('addBusiness:a2-19') },
    { value: t('addBusiness:a2-20'), label: t('addBusiness:a2-20') },
    { value: t('addBusiness:a2-21'), label: t('addBusiness:a2-21') },
    { value: t('addBusiness:a2-22'), label: t('addBusiness:a2-22') },
    { value: t('addBusiness:a2-23'), label: t('addBusiness:a2-23') },
    { value: t('addBusiness:a2-24'), label: t('addBusiness:a2-24') },
    { value: t('addBusiness:a2-25'), label: t('addBusiness:a2-25') },
    { value: t('addBusiness:a2-26'), label: t('addBusiness:a2-26') },
    { value: t('addBusiness:a2-27'), label: t('addBusiness:a2-27') },
    { value: t('addBusiness:a2-28'), label: t('addBusiness:a2-28') },
    { value: t('addBusiness:a2-29'), label: t('addBusiness:a2-29') },
    { value: t('addBusiness:a2-30'), label: t('addBusiness:a2-30') },
    { value: t('addBusiness:a2-31'), label: t('addBusiness:a2-31') },
    { value: t('addBusiness:a2-32'), label: t('addBusiness:a2-32') },
    { value: t('addBusiness:a2-33'), label: t('addBusiness:a2-33') },
    { value: t('addBusiness:a2-34'), label: t('addBusiness:a2-34') },
    { value: t('addBusiness:a2-35'), label: t('addBusiness:a2-35') },
    { value: t('addBusiness:a2-36'), label: t('addBusiness:a2-36') },
    { value: t('addBusiness:a2-37'), label: t('addBusiness:a2-37') },
    { value: t('addBusiness:a2-38'), label: t('addBusiness:a2-38') },
    { value: t('addBusiness:a2-39'), label: t('addBusiness:a2-39') },


  ]);
  const [businessOperationOptions, setBusinessOperationOptions] = useState([
    { value: t('addBusiness:a3-1'), label: t('addBusiness:a3-1') },
    { value: t('addBusiness:a3-2'), label: t('addBusiness:a3-2') },
    { value: t('addBusiness:a3-3'), label: t('addBusiness:a3-3') },
    { value: t('addBusiness:a3-5'), label: t('addBusiness:a3-5') },
    { value: t('addBusiness:a3-6'), label: t('addBusiness:a3-6') },
    { value: t('addBusiness:a3-7'), label: t('addBusiness:a3-7') },
    { value: t('addBusiness:a3-8'), label: t('addBusiness:a3-8') },
    { value: t('addBusiness:a3-4'), label: t('addBusiness:a3-4') },
    { value: t('addBusiness:a3-9'), label: t('addBusiness:a3-9') },
    { value: t('addBusiness:a3-10'), label: t('addBusiness:a3-10') }



  ]);

  const [industryOptions, setIndustryOptions] = useState([
    { value: t('addBusiness:a4-1'), label: t('addBusiness:a4-1'), hint: t('addBusiness:a4_1_hint') },
    { value: t('addBusiness:a4-2'), label: t('addBusiness:a4-2'), hint: t('addBusiness:a4_2_hint') },
    { value: t('addBusiness:a4-3'), label: t('addBusiness:a4-3'), hint: t('addBusiness:a4_3_hint') },
    { value: t('addBusiness:a4-4'), label: t('addBusiness:a4-4'), hint: t('addBusiness:a4_4_hint') },

  ]);

  // currency 
  const famousCurrencies = [
    { value: 'USD', label: '$-USD' },
    { value: 'IRR', label: 'IRR ریال' },
    { value: 'AED', label: 'AED' },
    { value: 'EUR', label: '€-Euro' },
    { value: 'GBP', label: '£-Pound' },
    { value: 'CNY', label: '元-Yuan' },
    { value: 'INR', label: '₹-Rupee' },
  ];

  const [currency, setCurrency] = useState('');
  const [searchCurrency, setSearchCurrency] = useState('');
  const [filteredCurrencies, setFilteredCurrencies] = useState(famousCurrencies);
  const [dropdownOpenCu, setDropdownOpenCu] = useState(false);

  // Update filteredCurrencies based on search input
  useEffect(() => {
    if (searchCurrency) {
      setFilteredCurrencies(
        famousCurrencies.filter((cur) =>
          cur.label.toLowerCase().includes(searchCurrency.toLowerCase())
        )
      );
    } else {
      setFilteredCurrencies(famousCurrencies);
    }
  }, [searchCurrency]);





  // Simulate data arrival with a 5-second delay
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (getData) {
        setBrandProfileId(getData._id);
        setOffering_type(getData.offering_type);
        setBusiness_type(JSON.parse(getData.business_type) || []);
        setBusiness_operation_type(JSON.parse(getData.business_operation_type) || []);
        setIndustry(JSON.parse(getData.industry) || []);
        setYears_in_operation(getData.years_in_operation || '');
        setEmployee_count(getData.employee_count || '');
        setCurrency(getData.currency || '');
        setPercentComplete(getData.percentComplete || 0);
  
        setDataLoaded(true);
        if (getData.is_submitted){
        setIsDisabled(true);
        } // Disable changes here
        console.log(getData);
      }
    }, 500);
  
    return () => clearTimeout(timer);
  }, [getData]);

  // onchange



  const [filteredOptions, setFilteredOptions] = useState(allOptions);

  // useEffect to update filteredOptions based on the search term
  useEffect(() => {
    if (searchTerm) {
      setFilteredOptions(
        allOptions.filter(option =>
          option.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    } else {
      setFilteredOptions(allOptions); // Show all options when search term is empty
    }
  }, [searchTerm, allOptions]);

  /////////////////////////




  const validateFields = () => {
    if (!offering_type || !years_in_operation || !business_type.length || !business_operation_type.length || !industry.length || !employee_count || !currency) {
      return false;
    }
    return true;
  };


  const handleNext = () => {
      let newPercent = percentComplete > 30 ? percentComplete : 30;
      setPercentComplete(newPercent);
      const url = '/api/v1/brands/stepone-brand-profile/';
      const data = {
        'brandProfileId': brandProfileId,
        'offering_type': offering_type,
        'business_type': JSON.stringify(business_type),
        'business_operation_type': JSON.stringify(business_operation_type),
        'industry': JSON.stringify(industry),
        'years_in_operation': years_in_operation,
        'employee_count': employee_count,
        'currency': currency,
        'percentComplete': percentComplete,
      };

      axios.post(url, data)
        .then(response => {
          console.log('Brand profile Added Step One:', response.data);
          setGetData(response.data)
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });

      // Move to the next step if everything is valid
      setPreviousStep(currentStep);
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));

  };


  const handlelistCkeckedd = (e) => {
    let value = e.target.value;
    let checked = e.target.checked;
    let includes = business_type.includes(value);
    let arr = structuredClone(business_type);

    if (!checked && includes) {
      arr = arr.filter((item) => item !== value);
    } else if (checked && !includes) {
      arr.push(value);
    }
    setBusiness_type(arr);
  };


  return (
    <>
      {dataLoaded ? (
        <>
        <fieldset disabled={isDisabled}>

          <div className={`flex flex-col w-full  p-[32px] text-[#4d4d4d] space-y-[32px] overflow-auto ${getAnimationClass}`}>

            {/* offering type */}
            <div className='flex  w-[100%] '>
              <div className='flex justify-start items-center w-[430px]   h-[32px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                <span className='text-[13px] fontBold'>{t('addBusiness:q1')}</span>
                <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
              </div>

              <div className='flex  w-[calc(100%-430px)] justify-start items-center  h-[32px] space-x-[56px] rtl:space-x-reverse text-[14px] font-[500]'>
                {[t('addBusiness:a1-1'), t('addBusiness:a1-2'), t('addBusiness:a1-3')].map((type) => (
                  <Form.Check key={type} name='offering' className='flex items-center space-x-[5px] rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => setOffering_type(type)}
                      checked={offering_type === type}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label className='fontRegular'>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                  </Form.Check>
                ))}
              </div>
            </div>


            {/* business type */}
            <div className='flex flex-col  items-start justify-start w-[100%] text-[14px] font-[700]'>

              <div className='flex  w-[100%]'>

                <div className='flex flex-col items-start justify-start w-[430px] h-[60px] text-[14px] font-[700]'>
                  <div className='flex justify-start items-center w-[100%] h-[20px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                    <span className='h-[20px]'>{t('addBusiness:q2')}</span>
                    <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
                    <img
                      onClick={handleToggleHelpMono_1}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300  ${HelpMono1 ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </div>

                  {HelpMono1 && (
                    <div className='flex w-[310px] h-[40px] mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px]'>
                      <span className='text-[12px] font-[400] text-[#8E54E9]'>
                        {t('addBusiness:hintmultiple')}
                      </span>
                    </div>
                  )}


                </div>
                <div className="flex justify-start items-start text-[14px] h-[60px] w-[calc(100%-430px)] font-[500] z-10">
                  <Dropdown
                    className="bg-[#F5F4FF] rounded-[8px]"
                    show={dropdownOpen}
                    onToggle={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <Dropdown.Toggle
                      as={Button}
                      variant="link"
                      className="w-[400px] h-[37px] bg-[#F5F4FF] rounded-[8px] flex justify-start items-center pl-[12px] pr-[12px] text-left rtl:text-right text-[#7F8184] tex-[10px] font-[300]"
                      onClick={(e) => e.preventDefault()}
                    >
                      {business_type.length > 0 ? (
                        <span
                          className="text-[11px] w-[430px]"
                          onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                          {Array.isArray(business_type)
                            ? business_type.join(", ")
                            : JSON.stringify(business_type)}
                        </span>
                      ) : (
                        <span
                          className="text-[11px] w-[430px]"
                          onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                          {t("addBusiness:selectIndustry")}
                        </span>
                      )}
                      <img
                        className="ltr:float-left rtl:float-right"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        src={
                          dropdownOpen
                            ? "/images/icons/arrow-up-purple.svg"
                            : "/images/icons/arrow-down-purple.svg"
                        }
                        alt="Toggle Dropdown"
                      />
                    </Dropdown.Toggle>
                    <Dropdown.Menu
                      className="w-[400px] h-[170px] bg-[#F5F4FF] overflow-y-scroll overflow-x-hidden p-[16px] shadow-lg scrollbar-visible"
                      show={dropdownOpen}
                      hidden={!dropdownOpen}
                    >
                      <InputGroup className="mb-1 bg-[#DCD9FF] rounded-[8px] flex flex-col justify-center items-center">
                        <FormControl
                          className="p-[8px]  bg-[#DCD9FF] w-[390px] border-0 focus:border-0 focus:outline-none focus:ring-0 placeholder-white rounded-[4px]"
                          placeholder={t("search")}
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          style={{
                            "::placeholder": {
                              color: "white",
                            },
                          }}
                        />
                      </InputGroup>
                      {filteredOptions.map((option, index) => (
                        <div
                          key={option.value}
                          className="flex items-center justify-start space-x-[6px] rtl:space-x-reverse mb-4"
                        >
                          <Form.Check className={`flex items-center space-x-[6px] rtl:space-x-reverse`}>
                            <Form.Check.Input
                              type="checkbox"
                              id={option.value}
                              value={option.value}
                              checked={business_type.includes(option.value)}
                              onChange={handlelistCkeckedd}
                              className="custom-checkbox"
                            />
                            <Form.Check.Label>{option.label}</Form.Check.Label>
                          </Form.Check>
                        </div>
                      ))}
                    </Dropdown.Menu>



                  </Dropdown>
                </div>



              </div>


            </div>


            {/* Business Operation Type */}
            <div className='flex w-[100%] justify-start items-start text-[14px] font-[500] h-[160px]'>

              <div className='flex flex-col items-start  w-[430px] text-[14px] font-[700] h-[160px]'>
                <div className='flex justify-start items-center w-[100%] h-[20px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                  <span>{t('addBusiness:q3')}</span>
                  <span className='text-[#8E54E9]'>*</span>
                  <img
                    onClick={handleToggleHelpMono_2}
                    src={'/images/icons/arrow-square-down.svg'}
                    className={`transition-transform duration-300 ${HelpMono2 ? 'rotate-180' : ''}`}
                    alt="Toggle"
                  />
                </div>
                {HelpMono2 && (
                  <div className='flex w-[310px] h-[40px] mt-[16px] text-justify bg-[#F5F4FF] p-[8px] rounded-[8px] '>
                    <span className='text-[12px] font-[400] text-[#8E54E9]'>
                      {t('addBusiness:hintmultiple')}
                    </span>
                  </div>
                )}
              </div>
              <div className='flex  w-[calc(100%-430px)] h-[160px]'>

                <QuestionCheckBox listOptions={businessOperationOptions} style={'text-[12px]'} listChecked={business_operation_type} setListhecked={setBusiness_operation_type} />


              </div>


            </div>


            {/* industry */}
            <div className='flex flex-col w-[100%] justify-start items-start  text-[14px] font-[500] h-[60px]'>

              <div className='flex w-[100%] justify-start items-start  text-[14px] font-[500] h-[30px]'>

                <div className='flex flex-col  justify-start items-start w-[430px]  h-[60px] text-[14px] font-[700]'>
                  <div className='flex justify-start items-center w-[100%] h-[20px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                    <span>{t('addBusiness:q4')}</span>
                    <span className='text-[#8E54E9]'>*</span>
                    <img
                      onClick={handleToggleHelpMono_3}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300  ${HelpMono3 ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </div>

                </div>
              
                <div className='flex w-[calc(100%-400px)]'>
                  <QuestionCheckBox listOptions={industryOptions} listChecked={industry} setListhecked={setIndustry} />
                </div>




              </div>

              <div className='flex w-full'>
                {HelpMono3 && (
                  <div className='flex w-fit  text-justify items-center bg-[#F5F4FF] p-[16px] rounded-[8px] h-[30px]'>
                    <span className='text-[12px] font-[400] text-[#8E54E9]'>
                      {t('addBusiness:hintmultiple')}
                    </span>
                  </div>
                )}

              </div>
            </div>


            {/* years_in_operation */}
            <div className='flex w-[100%] h-[50px]'>

              <div className='flex  justify-start items-center w-[430px]  text-[14px] font-[700] '>
                <div className='flex justify-start items-center w-[100%] h-[18px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                  <span >
                    <span>{t('addBusiness:q5')}</span>
                    <span className='inline-flex text-[#8E54E9] px-[4px]'>*</span>
                  </span>
                </div>

              </div>


              <div className='flex  w-[calc(100%-430px)] justify-start items-center text-[14px] font-[500] space-x-[4px] rtl:space-x-reverse'>
                <Form.Control
                  type="text"
                  placeholder={t('addBusiness:EnterNumber')}
                  className="w-[177px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]  "
                  value={years_in_operation}
                  onChange={(e) => setYears_in_operation(e.target.value)}
                />
                <span className='text-[#7F8184] text-[14px] font-[500]'>{t('addBusiness:years')}</span>
              </div>
            </div>






            {/* employee_count */}
            <div className='flex w-[100%] h-[50px]'>
              <div className='flex justify-start items-center w-[430px] h-[18px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                <span className=' space-x-[8px] space-x-reverse'><span>{t('addBusiness:q6')}</span>
                  <span className=' inline-flex text-[#8E54E9] px-[8px] '>*</span>
                </span>
              </div>

              <div className='flex w-[calc(100%-430px)] space-x-[32px] rtl:space-x-reverse text-[14px] font-[500]'>
                {[t('addBusiness:a6-1'), t('addBusiness:a6-2'), t('addBusiness:a6-3'), t('addBusiness:a6-4'), t('addBusiness:a6-6')].map((type) => (
                  <Form.Check key={type} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => setEmployee_count(type)}
                      checked={employee_count === type}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                  </Form.Check>
                ))}
              </div>
            </div>



            {/* currency */}


            <div className='flex  w-[100%] '>

              <div className='flex justify-start items-center w-[430px] h-[18px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                <span className='text-[13px] fontBold'> {t('addBusiness:commonCurrency')}</span>
                <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
              </div>

              <div className='flex  justify-start items-center text-[14px] w-[calc(100%-430px)] font-[500] ' >
                <Dropdown
                  show={dropdownOpenCu}
                  onToggle={(isOpen) => setDropdownOpenCu(isOpen)} // Properly set toggle state
                  className="flex w-[300px] "
                >
                  <Dropdown.Toggle
                    as={Button}
                    variant="link"
                    className="w-[300px] h-10 bg-[#F5F4FF] rounded-md flex justify-between items-center px-3"
                  >
                    {currency ? (
                      <span>{currency}</span>
                    ) : (
                      <span className="text-gray-500">{t('addBusiness:selectCurrency')}</span>
                    )}
                    <img
                      className="w-2"
                      src={
                        dropdownOpenCu
                          ? '/images/icons/arrow-up-purple.svg'
                          : '/images/icons/arrow-down-purple.svg'
                      }
                      alt="Toggle"
                    />
                  </Dropdown.Toggle>
                  <Dropdown.Menu
                    className="w-[300px] h-[170px] bg-[#F5F4FF] overflow-y-auto overflow-x-hidden scrollbar-none p-[16px] shadow-lg"
                    show={dropdownOpenCu}
                    hidden={!dropdownOpenCu}
                  >
                    <InputGroup className="w-[300px]">
                      <FormControl
                        placeholder={t('addBusiness:SearchCurrency')}
                        value={searchCurrency}
                        onChange={(e) => setSearchCurrency(e.target.value)}
                        className="bg-[#dcd9ff] rounded-md w-[270px] p-2 my-1 border-0 focus:border-0 focus:outline-none focus:ring-0 placeholder-white"
                      />
                    </InputGroup>
                    {filteredCurrencies.map((cur) => (
                      <Dropdown.Item
                        key={cur.value}
                        onClick={() => {
                          setCurrency(cur.label);
                          setDropdownOpenCu(false); // Close dropdown after selection
                        }}
                        className="flex flex-col text-sm py-2 px-3 hover:bg-[#dcd9ff] hover:text-white rounded-md"
                      >
                        {cur.label}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>

                </Dropdown>

              </div>
            </div>



            <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse pr-[80px] rtl:pl-[80px]'>
              <button
                className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
                onClick={handleNext}>
                {t('public:next')}
              </button>
            </div>








          </div>
          </fieldset>
        </>
      ) : (
        <div>Loading...</div>
      )}




      {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}

    </>
  );
};

export default StepOne;
