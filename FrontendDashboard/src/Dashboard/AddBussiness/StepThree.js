import React, { useState, useEffect } from 'react';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'
import { useNavigate } from 'react-router-dom';

const StepThree = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData,getAnimationClass }) => {
     const navigate = useNavigate();

  const { t } = useTranslation(['public', 'addBusiness']);

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const [brandProfileId, setBrandProfileId] = useState('');
  const [offering_type, setOffering_type] = useState('');
  const [logoImage, setLogoImage] = useState(null);
  const [industry, setIndustry] = useState();
  const [business_type, setBusiness_type] = useState();
  const [years_in_operation, setYears_in_operation] = useState('');
  const [employee_count, setEmployee_count] = useState('');
  const [business_market_description, setBusiness_market_description] = useState('');
  const [serious_competitors_count, setSerious_competitors_count] = useState('');
  const [serious_competitors_num, setSerious_competitors_num] = useState('')
  const [business_operation_type, setBusiness_operation_type] = useState('')
  const [percentComplete, setPercentComplete] = useState()
  const [currency, setCurrency] = useState('');

  const [dataLoaded, setDataLoaded] = useState(false);
  const [showModalSubmit, setShowModalSubmit] = useState(false)
  const [responseData, setResponseData] = useState(null);  // New state to store response data
  const [brand, setBrand] = useState('');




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
        setBusiness_market_description(getData.business_market_description || '');
        setSerious_competitors_count(getData.serious_competitors_count || '');
        setPercentComplete(getData.percentComplete)

        setOffering_type(getData.offering_type || '');
        setLogoImage(getData.logo_image || '');



        // Check if industry and business_type are not null before processing
        const parsedIndustry = getData.industry
          ? JSON.parse(getData.industry.replace(/'/g, '"'))
          : [];
        const parsedBusinessType = getData.business_type
          ? JSON.parse(getData.business_type.replace(/'/g, '"'))
          : [];

        const parsedBusiness_operation_type = getData.business_operation_type
          ? JSON.parse(getData.business_operation_type.replace(/'/g, '"'))
          : [];

        // Ensure industry and business_type are arrays
        setIndustry(Array.isArray(parsedIndustry) ? parsedIndustry : [parsedIndustry]);
        setBusiness_type(Array.isArray(parsedBusinessType) ? parsedBusinessType : [parsedBusinessType]);
        setBusiness_operation_type(Array.isArray(parsedBusiness_operation_type) ? parsedBusiness_operation_type : [parsedBusiness_operation_type]);

        setYears_in_operation(getData.years_in_operation || '');
        setEmployee_count(getData.employee_count || '');
        setDataLoaded(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [getData]);

  const handledescriptionChange = (type) => {
    setBusiness_market_description(type);
  };

  const handlecompetitorsChange = (type) => {
    setSerious_competitors_count(type);
  };



  const handleBack = () => {
    setPreviousStep(currentStep);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };
  const validateFields = () => {
    if (!business_market_description || !serious_competitors_count || !offering_type || !years_in_operation || !business_type.length || !business_operation_type.length || !industry.length || !employee_count || !currency) {
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (validateFields()) {
              setDataLoaded(true)

      let newPercent = percentComplete === 100 ? 100 : percentComplete + 20;
      setPercentComplete(newPercent);
      console.log('New percentComplete:', newPercent);
  
      const url = '/api/v1/brands/stepone-brand-profile/';
      const data = {
        brandProfileId,
        business_market_description,
        serious_competitors_count,
        serious_competitors_num,
        percentComplete: newPercent
      };
  
      axios.post(url, data)
        .then(response => {
                  setDataLoaded(false)

          setResponseData(response.data);
          setBrand(response.data);

        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });
  

  
      await navigate(`/report-data-business/${brandProfileId}`)
    } else {
      setIsAlertModalVisible(true);
    }
  };
  const confirmData = () =>{
      
    const url = '/api/v1/brands/confirm-data/';
    const data = {
      brandProfileId,
    };

    axios.post(url, data)
      .then(response => {
        setResponseData(response.data);
        setBrand(response.data);

      })
      .catch(error => {
        console.error('Error creating brand profile:', error);
      });


    setShowModalSubmit(false);
    navigate('/brands')
  } 

  
  
  const [HelpMono_a17_1_hint, setHelpMono_a17_1_hint] = useState(false)
  const [HelpMono_a17_2_hint, setHelpMono_a17_2_hint] = useState(false)
  const [HelpMono_a17_3_hint, setHelpMono_a17_3_hint] = useState(false)
  const [HelpMono_a17_4_hint, setHelpMono_a17_4_hint] = useState(false)
  const [HelpMono_a17_5_hint, setHelpMono_a17_5_hint] = useState(false)

  const handleToggleHelpMono_a17_1_hint = () => [setHelpMono_a17_1_hint(!HelpMono_a17_1_hint), setHelpMono_a17_2_hint(false), setHelpMono_a17_3_hint(false), setHelpMono_a17_4_hint(false), setHelpMono_a17_5_hint(false)];
  const handleToggleHelpMono_a17_2_hint = () => [setHelpMono_a17_2_hint(!HelpMono_a17_2_hint), setHelpMono_a17_1_hint(false), setHelpMono_a17_3_hint(false), setHelpMono_a17_4_hint(false), setHelpMono_a17_5_hint(false)];
  const handleToggleHelpMono_a17_3_hint = () => [setHelpMono_a17_3_hint(!HelpMono_a17_3_hint), , setHelpMono_a17_2_hint(false), setHelpMono_a17_1_hint(false), setHelpMono_a17_4_hint(false), setHelpMono_a17_5_hint(false)];
  const handleToggleHelpMono_a17_4_hint = () => [setHelpMono_a17_4_hint(!HelpMono_a17_4_hint), , setHelpMono_a17_2_hint(false), setHelpMono_a17_3_hint(false), setHelpMono_a17_1_hint(false), setHelpMono_a17_5_hint(false)];
  const handleToggleHelpMono_a17_5_hint = () => [setHelpMono_a17_5_hint(!HelpMono_a17_5_hint), , setHelpMono_a17_2_hint(false), setHelpMono_a17_3_hint(false), setHelpMono_a17_4_hint(false), setHelpMono_a17_1_hint(false)];

  return (
    <>
      {dataLoaded ? (
        <>
          <div className={`flex flex-col w-[100%] h-screen py-[32px] text-[#4d4d4d] space-y-[48px] ${getAnimationClass}`}>

            <div className='flex  w-[100%] '>


              <div className='flex justify-start items-center w-[400px] h-[18px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                <span>{t('addBusiness:q17')}</span>
                <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
              </div>

              <div className='flex flex-col  w-[calc(100%-400px)] h-[180px] justify-start items-center space-y-[22px] rtl:space-x-reverse text-[14px] font-[500]'>

                <div className='grid grid-cols-2 w-full gap-3'>


                  <Form.Check key={t('addBusiness:a17-1')} name='business_market_description' className='flex items-center space-x-[5px] rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => handledescriptionChange(t('addBusiness:a17-1'))}
                      checked={business_market_description === t('addBusiness:a17-1')}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{t('addBusiness:a17-1').charAt(0).toUpperCase() + t('addBusiness:a17-1').slice(1)}</Form.Check.Label>
                    <img
                      onClick={handleToggleHelpMono_a17_1_hint}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300 ${HelpMono_a17_1_hint ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </Form.Check>

                  <Form.Check key={t('addBusiness:a17-2')} name='business_market_description' className='flex items-center space-x-1 rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => handledescriptionChange(t('addBusiness:a17-2'))}
                      checked={business_market_description === t('addBusiness:a17-2')}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{t('addBusiness:a17-2').charAt(0).toUpperCase() + t('addBusiness:a17-2').slice(1)}</Form.Check.Label>
                    <img
                      onClick={handleToggleHelpMono_a17_2_hint}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300 ${HelpMono_a17_2_hint ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </Form.Check>

                  <Form.Check key={t('addBusiness:a17-5')} name='business_market_description' className='flex items-center space-x-1 rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => handledescriptionChange(t('addBusiness:a17-5'))}
                      checked={business_market_description === t('addBusiness:a17-5')}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{t('addBusiness:a17-5').charAt(0).toUpperCase() + t('addBusiness:a17-5').slice(1)}</Form.Check.Label>
                    <img
                      onClick={handleToggleHelpMono_a17_3_hint}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300  ${HelpMono_a17_3_hint ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </Form.Check>

                  <Form.Check key={t('addBusiness:a17-4')} name='business_market_description' className='flex items-center space-x-1 rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => handledescriptionChange(t('addBusiness:a17-4'))}
                      checked={business_market_description === t('addBusiness:a17-4')}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{t('addBusiness:a17-4').charAt(0).toUpperCase() + t('addBusiness:a17-4').slice(1)}</Form.Check.Label>
                    <img
                      onClick={handleToggleHelpMono_a17_4_hint}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300 ${HelpMono_a17_4_hint ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </Form.Check>

                  <Form.Check key={t('addBusiness:a17-3')} name='business_market_description' className='flex items-center space-x-1 rtl:space-x-reverse'>
                    <Form.Check.Input
                      onChange={() => handledescriptionChange(t('addBusiness:a17-3'))}
                      checked={business_market_description === t('addBusiness:a17-3')}
                      type='radio'
                      className='custom-radio'
                    />
                    <Form.Check.Label>{t('addBusiness:a17-3').charAt(0).toUpperCase() + t('addBusiness:a17-3').slice(1)}</Form.Check.Label>
                    <img
                      onClick={handleToggleHelpMono_a17_5_hint}
                      src={'/images/icons/arrow-square-down.svg'}
                      className={`transition-transform duration-300  ${HelpMono_a17_5_hint ? 'rotate-180' : ''}`}
                      alt="Toggle"
                    />
                  </Form.Check>


                </div>



                {HelpMono_a17_1_hint && (
                  <div className='flex w-[100%] justify-start items-center space-x-[52px] bg-[#f5f4ff] p-[16px] rtl:space-x-reverse text-[14px] font-[500]'>
                     <span className='text-[12px] font-[400] text-[#8E54E9] leading-[32px]'>

                      {t('addBusiness:a17_1_hint')}
                    </span>
                  </div>
                )}

                {HelpMono_a17_2_hint && (
                  <div className='flex w-[100%] justify-start items-center space-x-[52px] bg-[#f5f4ff] p-[16px] rtl:space-x-reverse text-[14px] font-[500]'>
                     <span className='text-[12px] font-[400] text-[#8E54E9] leading-[32px]'>

                      {t('addBusiness:a17_2_hint')}
                    </span>
                  </div>
                )}

                {HelpMono_a17_3_hint && (
                  <div className='flex w-[100%] justify-start items-center space-x-[52px] rtl:space-x-reverse  bg-[#f5f4ff] p-[16px] text-[14px] font-[500]'>
                     <span className='text-[12px] font-[400] text-[#8E54E9] leading-[32px]'>

                      {t('addBusiness:a17_3_hint')}
                    </span>
                  </div>
                )}

                {HelpMono_a17_4_hint && (
                  <div className='flex w-[100%] justify-start items-center space-x-[52px] rtl:space-x-reverse  bg-[#f5f4ff] p-[16px] text-[14px] font-[500]'>
                     <span className='text-[12px] font-[400] text-[#8E54E9] leading-[32px]'>

                      {t('addBusiness:a17_4_hint')}
                    </span>
                  </div>
                )}

                {HelpMono_a17_5_hint && (
                  <div className='flex w-[100%] justify-start items-center space-x-[52px] rtl:space-x-reverse  bg-[#f5f4ff] p-[16px] text-[14px] font-[500]'>
                     <span className='text-[12px] font-[400] text-[#8E54E9] leading-[32px]'>

                      {t('addBusiness:a17_5_hint')}
                    </span>
                  </div>
                )}

              </div>
            </div>


            <div className='flex w-[100%] h-[50px] '>
              <div className='flex justify-start items-center w-[400px] h-[18px] text-[14px] font-[700] space-x-[5px] rtl:space-x-reverse'>
                <span>{t('addBusiness:q18')}</span>
                <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>
              </div>

              <div className='flex flex-col w-[calc(100%-400px)] justify-start items-center space-y-[22px]  text-[14px] font-[500]'>

                <div className='flex w-full space-x-[42px] rtl:space-x-reverse'>
                  {[t('addBusiness:a18-1'), t('addBusiness:a18-2')].map((type) => (
                    <Form.Check key={type} name='offering' className='flex items-center space-x-1 rtl:space-x-reverse'>
                      <Form.Check.Input
                        onChange={() => handlecompetitorsChange(type)}
                        checked={serious_competitors_count === type}
                        type='radio'
                        className='custom-radio'
                      />
                      <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                    </Form.Check>
                  ))}
                </div>

                {(serious_competitors_count === t('addBusiness:a18-2')) &&
                  <div className='flex justify-start items-start w-[100%] space-x-[16px] rtl:space-x-reverse h-[18px] text-[14px] font-[700]'>
                    <span> {t('addBusiness:q18_1')} </span>
                    <Form.Control
                      type="text"
                      className="w-[177px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[11px] font-[400] text-center rounded-[4px focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                      value={serious_competitors_num}
                      onChange={(e) => setSerious_competitors_num(e.target.value)}
                    />

                  </div>
                }
              </div>

            </div>


            <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse ltr:pr-[50px] rtl:pl-[50px]'>
              <button
                className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8e54e9] text-[14px] font-[700]'
                onClick={handleBack}>
                {t('public:back')}
              </button>
              <button
                className='w-[88px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#ffffff] text-[14px] font-[700]'
                onClick={handleSubmit}>
                {t('public:review_information')}
              </button>
            </div>







          </div>
        </>
      ) : (
            <>
                    <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <img src={'/images/icons/640px-Loading_2.gif'} className='w-[200px] h-auto' />
                    </div>
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">

                    </div>
                </>
      )}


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
                      <span className='text-[16px] font-[900]'>{t('public:submitMessage_2')}</span>

                    </div>

                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:offering')}</span>
                      <span className=' text-[12px] font-[700]'>{brand.offering_type}</span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>
                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:businessType')}</span>
                      <span className=' text-[12px] font-[700]'>
                        {typeof brand.business_type === 'string' && brand.business_type.startsWith('[')
                          ? JSON.parse(brand.business_type).join(', ')
                          : brand.business_type
                        }                      </span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>
                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:businessOperation')}</span>
                      <span className=' text-[12px] font-[700]'>
                        {typeof brand.business_operation_type === 'string' && brand.business_operation_type.startsWith('[')
                          ? JSON.parse(brand.business_operation_type).join(', ')
                          : brand.business_operation_type
                        }

                      </span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>
                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:industry')}</span>
                      <span className=' text-[12px] font-[700]'>
                        {typeof brand.industry === 'string' && brand.industry.startsWith('[')
                          ? JSON.parse(brand.industry).join(', ')
                          : brand.industry
                        }
                      </span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>
                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px]  font-[400] '>{t('addBusiness:YearinOperation')}</span>
                      <span className=' text-[12px] font-[700]'>{brand.years_in_operation}</span>
                      <span className='text-[12px] font-[400] w-fit'>{t('public:year')}</span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>

                    <div className='flex w-full space-x-[8px] rtl:space-x-reverse items-center justify-start'>
                      <div className='w-[10px] h-[10px] rounded-full bg-[#8E54E9] m-1'></div>
                      <span className='text-[12px]  font-[400] '>{t('addBusiness:EmployeeCount')}</span>
                      <span className=' text-[12px] font-[700]'> {brand.employee_count}</span>
                      <span className='text-[12px] font-[400] w-fit'>{t('addBusiness:ast')}</span>

                    </div>




                  </div>

                  <div className="flex  w-full flex-col items-center justify-center  rounded-b space-y-3">
                    <button onClick={confirmData}
                      className="flex justify-center items-center w-full h-[37px] rounded-[4px] text-white  font-[700] tex-[14px]   bg-[#8E54E9]"
                      type="button"
                    >
                      {t('public:confirm')}
                    </button>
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
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                    icon={'/images/icons/warning.svg'}

        />
      )}


    </>
  );
};

export default StepThree;