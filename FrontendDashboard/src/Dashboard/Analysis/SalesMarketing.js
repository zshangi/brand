import React, { useState, useEffect } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import DataSeries from './components/DataSeries'
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { use } from 'i18next';
import AlertModal from '../components/AlertModal';
import { formatNumber } from '../../utils/numberUtils'
import { useLocation, useNavigate } from "react-router-dom";

const Salemarketing = (props) => {
  const { t, i18n } = useTranslation(['public', 'analysis']);
  let navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [dataseries_name, setDataseries_name] = useState('')
  const [dataseries, setDataseries] = useState('')
  const [disableDataSeries, setDisableDataSeries] = useState(false)
  const [disablePage, setDisablePage] = useState(true)

  const [selectedBrandModal, setSelectedBrandModal] = useState(false)
  const [modalNoSetting, setModalNoSetting] = useState(false)
  const [isDataseryEmpty, setIsDataseryEmpty] = useState(false)

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);


  const [firstGuide, setFirstGuide] = useState(false)
  const [secondGuide, setSecondGuide] = useState(false)
  const [thirdGuide, setThirdGuide] = useState(false)
  const [forthGuide, setForthGuide] = useState(false)
  const [fifthGuide, setFifthGuide] = useState(false)


  const [guideShown, setGuideShown] = useState(false);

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
  useEffect(() => {
    axios.get(`/api/v1/userProfile/get-guide-info/${userInfo.id}`)
      .then(response => {
        setGuideShown(response.data.guideAnalysis_shown);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, [guideShown]);


  const onCloseFirstGuide = () => {
    setFirstGuide(false)
    setSecondGuide(true)
    axios.post(`/api/v1/userProfile/mark-guideAnalysis-shown/${userInfo.id}/`)
      .then(response => {
        console.log('Guide marked as shown');
      })
      .catch(error => {
        console.error('Error marking guide as shown:', error);
      });


  }

  const onCloseSecondGuide = () => {
    setSecondGuide(false)
    setFirstGuide(false)

    setThirdGuide(true)
  }

  const onCloseThirdGuide = () => {
    setThirdGuide(false)
    setForthGuide(true);
    setFirstGuide(false)

  }

  const onCloseForthGuide = () => {
    setForthGuide(false)
    setFifthGuide(true);
    setFirstGuide(false)

  }

  const onCloseFifthGuide = () => {
    setFifthGuide(false)
    setDisablePage(false);

  }

  const [HelpMono, setHelpMono] = useState(false)

  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }

  const handle_add_Dataseries = (e) => {

    axios.get(`/api/v1/analysis/initial-setting/${selectedBrand}/`)
      .then(response => {

        if (dataseries_name === '') {
          setIsDataseryEmpty(true)
        } else {
          e.preventDefault();
          const data = {
            name: dataseries_name,
            brandprofile: selectedBrand,
          };
          axios.post('api/v1/analysis/data-series/add-data-series/', data)
            .then(response => {
              console.log('DataSeries created:', response.data);
              setDataseries(response.data.dataseries); // Set the updated list of brands
            })
            .catch(error => {
              console.error('Error creating DataSeries:', error);
            });
        }
      })
      .catch(error => {
        setModalNoSetting(true);
      });


  }

  useEffect(() => {


    axios.get(`/api/v1/analysis/data-series/${selectedBrand}/`)
      .then(response => {
        setDataseries(response.data);
        console.log(dataseries)
      })
      .catch(error => {
        console.error('Error fetching companies:', error);
      });

    axios.get(`/api/v1/analysis/initial-setting/${selectedBrand}/`)
      .then(response => {
        if (Object.keys(response.data.data).length === 0) {  // Corrected condition
          setDisablePage(true);
          setFirstGuide(true)
        } else {
          setDisablePage(false);
        }
      })
      .catch(error => {
        console.error('Error fetching initial setting:', error);
        setDisableDataSeries(true);
      });
  }, [selectedBrand]);
  
const handleInitialSetting = () => {
  if (selectedBrand) {
    axios.get(`/api/v1/analysis/initial-setting/${selectedBrand}/`)
      .then(response => {
        // If API call is successful (200 OK), redirect to initial-setting
        navigate(`/initial-setting`);
        console.log('test2');
      })
      .catch(error => {
        if (error.response && error.response.status === 404) {
          // If API returns 404, it means no InitialSetting exists
          navigate(`/initial-setting`);
          console.log('test1');
        } else {
          // Any other error (network error, server error, etc.)
          setDisableDataSeries(true);
        }
      });
  } else {
    setSelectedBrandModal(true);
  }
};


  return (
    <>


      <div className={`flex flex-col space-y-[32px]  h-screen  }`} style={{ width: '100%' }}>


        <div className='w-full bg-[#00017b] h-[50px] '>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
            {i18n.language === "fa" ?
              <span>پیش از ورود اطلاعات در این قسمت، مطمئن شوید تنظیمات مربوط کسب و کار/ برند خود را انجام داده باشید. فقط کافی است این تنظیمات را یکبار انجام دهید! </span>
              :
              <span>Before entering information in this section, make sure you have configured your business/brand settings. You only need to do this once!</span>
            }
          </div>
        </div>


        <Breadcrumb title={t('analysis:Breadcrumb_saleMarketing')}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedBrandName={selectedBrandName}
          setSelectedBrandName={setSelectedBrandName}
          brands={brands}
          setBrands={setBrands}
          percentComplete={percentComplete}
          setPercentComplete={setPercentComplete}
        />


        <div className={`flex flex-col space-y-[32px] px-[48px]    }`} style={{ width: '100%' }}>

          {/* Attention */}
          <div className=' w-[100%] h-[50px]   bg-[#DCD9FF]  p-[16px]  rounded-[8px]'  >
            <div className='flex float-left rtl:float-right'>
              <img src={'/images/icons/danger.svg'} className='w-[21px] h-[20px]' />
              <span className='text-[13px] font-[700] pr-[16px] pl-[8px]'>{t('public:attention')}</span>
              <span className='text-[12px] font-[700] h-full '>
                {t('analysis:salemerketingAttention', { brand: `”${selectedBrandName}“` })}
              </span>
            </div>
            <div className='flex w-[100px] h-full justify-end float-right rtl:float-left items-center'>

              <button onClick={handleInitialSetting} className=' flex justify-center items-center w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                {t('public:setting')}
              </button>



            </div>
          </div>


          <Hint mr={48} ml={48} text={t('analysis:salemerketingHint')} />

          <div className='flex flex-col text-[13px] space-y-[10px] font-[400]  text-[#4d4d4d]'>
            <span className="leading-[32px]">
              {t('analysis:salemerketing_text_1')}
            </span>

            <div className="flex items-center space-x-[2px] rtl:space-x-reverse">

              <span>{t('addBusiness:secondStepQuestion_2')}</span>
              <span className='flex'>(<img src={'/images/icons/edit.svg'} />)</span>
              <span>{t('analysis:salemerketing_text_11')}</span>
            </div>

          </div>


          <div className={`flex flex-col w-full h-full space-y-[24px]  `}>
            <div className='flex h-[40px] justify-start items-center space-x-[10px] mr-[48px] ml-[48px]'>
              <span className='flex space-x-[8px] rtl:space-x-reverse w-[170px] text-[13px] font-[400] text-[#4d4d4d]'>
                {t('analysis:Dataseriesname')}<span className='text-[#8E54E9] px-[2px]'>*</span>
                <img
                  onClick={handleToggleHelpMono}
                  src={'/images/icons/arrow-square-down.svg'}
                  className={`transition-transform duration-300  px-[4px] ${HelpMono ? 'rotate-180' : ''}`}
                />

              </span>
              <Form.Control
                className='p-2 h-[37px] float-left bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                style={{ width: 'calc(100% - 265px)' }}
                placeholder={t('analysis:Enteryourdataseriesname')}
                onChange={(e) => setDataseries_name(e.target.value)}
                value={dataseries_name}
              />

              <button onClick={handle_add_Dataseries} className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
                {t('public:add')}
              </button>

            </div>
            {HelpMono && (
              <div className='flex flex-col w-full space-y-[10px]  mt-[16px] text-justify bg-[#F5F4FF] px-[20px] py-[15px]  rounded-[8px]'>
                <span className='text-[12px] font-[400] text-[#8E54E9]'>
                  {t('analysis:salemerketing_help_1')}  {t('analysis:salemerketing_help_2')}
                </span>

                <span className='text-[12px] font-[400] text-[#8E54E9]'>
                  {t('analysis:salemerketing_help_3')}
                </span>
              </div>
            )}
            <div className='flex  justify-center  w-[100%] h-full px-[48px]  '  >
              {dataseries ?
                <DataSeries dataseries={dataseries} setDataseries={setDataseries} selectedBrand={selectedBrand} />
                :
                <div>Loading</div>
              }
            </div>
          </div>

        </div>
      </div>


      {/* Guide Modal */}
      {firstGuide && guideShown && (
        <>
          <div className="relative z-50" onClick={onCloseFirstGuide} style={{ left: '21%', top: '110px', position: 'absolute' }}>
            {/* The connecting line */}
            <div className="absolute" style={{ left: '-50px', top: '50%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
              {/* The bullet */}
              <div className="absolute left-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]"></div>
            </div>

            <div className="absolute" style={{ left: '-350px', top: '40%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
              {/* The bullet */}
              <div className="absolute left-0 top-[-6px] w-[300px] p-2 h-[30px]  bg-[#f5f4ff] rounded-sm shadow-lg">
                <span className='text-[11px] text-[#4d4d4d] float-right' >برند آکادمی</span>
                <img className='float-left' src={'/images/icons/arrow-down.svg'} />
              </div>
            </div>

            <div className="relative w-[391px] h-[114px]">
              <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[114px] pt-[5px] pb-[18px] pl-[10px] pr-[10px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
                <div className="flex flex-col w-full justify-center items-center text-center ">



                  <div className='flex justify-start h-[80px] items-center w-full text-[#4d4d4d]'>
                    <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[24px] font-[700] w-[44px] h-[44px]'>
                      {formatNumber(1)}
                    </div>
                    <div className='text-[12px] font-[500] float-left w-[270px] text-justify pr-[32px]'>
                      ابتدا از این قسمت، کسب و کار/ برندی را که قصد دارید آنرا تحلیل کنید، انتخاب نمائید
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="opacity-50 fixed inset-0 z-40 bg-black "></div>

        </>
      )}


      {secondGuide && (
        <div className="relative z-50" onClick={onCloseSecondGuide} style={{ left: '10%', top: '185px', position: 'absolute' }}>
          {/* The connecting line */}
          <div className="absolute" style={{ left: '-50px', top: '50%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            {/* The bullet */}
            <div className="absolute left-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]"></div>
          </div>

          <div className="absolute" style={{ left: '-130px', top: '40%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            {/* The bullet */}
            <div className="absolute justify-center left-0 top-[-6px] w-[78px] p-2 h-[37px]  bg-[#8E54E9] rounded-sm shadow-lg">
              <span className='text-[13px] font-[700] text-[#fff]  text-center' > {t('public:setting')} </span>
            </div>
          </div>

          <div className="relative w-[391px] h-[114px]">
            <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[114px] pt-[5px] pb-[18px] pl-[10px] pr-[10px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
              <div className="flex flex-col w-full justify-center items-center text-center ">



                <div className='flex justify-start  space-x-[16px] rtl:space-x-reverse h-[80px] items-center w-full text-[#4d4d4d]'>
                  <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[24px] font-[700] w-[44px] h-[44px]'>
                    {formatNumber(2)}
                  </div>
                  <div className='text-[12px] font-[500] float-left w-[280px] text-justify'>
                    اگر برای نخستین بار قصد ورود اطلاعات در خصوص کسب و کار/ برندی که انتخاب کرده اید را دارید، در ابتدا از این بخش، تنظیمات مربوط به آنرا انجام دهیدبرای هر کسب و کار/ برند تنها کافی است یکبار این تنظیمات انجام شود
                  </div>
                </div>


              </div>


            </div>
          </div>
        </div>
      )}


      {thirdGuide && (
        <div className="relative z-50" onClick={onCloseThirdGuide} style={{ left: '15%', top: '360px', position: 'absolute' }}>
          {/* The connecting line */}
          <div className="absolute" style={{ left: '-50px', top: '50%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            <div className="absolute left-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]">

            </div>
          </div>

          <div className="absolute" style={{ left: '-130px', top: '40%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            <div className="absolute justify-center left-0 top-[-6px] w-[78px] p-2 h-[37px]  bg-[#8E54E9] rounded-sm shadow-lg">
              <span className='text-[13px] font-[700] text-[#fff]  text-center' > {t('analysis:add')} </span>
            </div>
          </div>

          <div className="relative w-[391px] h-[114px]">
            <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[114px] pt-[5px] pb-[18px] pl-[10px] pr-[10px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
              <div className="flex flex-col w-full justify-center items-center text-center ">

                <div className='flex justify-start  space-x-[16px] rtl:space-x-reverse h-[80px] items-center w-full text-[#4d4d4d]'>
                  <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[24px] font-[700] w-[44px] h-[44px]'>
                    {formatNumber(3)}
                  </div>
                  <div className='text-[12px] font-[500] float-left w-[280px] text-justify'>
                    {t('analysis:guide_3')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      )}


      {forthGuide && (
        <div className="flex w-[100%] justify-start   z-50" onClick={onCloseForthGuide} style={{ right: '18%', top: '550px', position: 'absolute' }}>
          {/* The connecting line */}
          <div className="absolute" style={{ right: '250px', top: '30%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            <div className="absolute right-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]">

            </div>
          </div>



          <div className="relative w-[70%] h-[114px]">
            <div
              className="flex w-full justify-center items-center h-[40px] text-left"
            >
              <div
                className={`flex flex-col justify-center items-start text-left w-[20%] h-[40px] px-6 py-4 rounded-[2px] ltr:border-l-[3px] rtl:border-r-[3px] text-[13px]  border-l-[#75AAFF] rtl:border-r-[#75AAFF]' }`}
              >
                <span>{t('analysis:guide_4_title')}</span>
                <span className='text-[12px] font-[500]'>
                  {t('analysis:guide_4_date')}</span>


              </div>

              <div className="flex items-center w-[30%] px-6 py-4">
                <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[114px] pt-[5px] pb-[18px] pl-[10px] pr-[10px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
                  <div className="flex flex-col w-full justify-center items-center text-center ">



                    <div className='flex justify-start  space-x-[16px] rtl:space-x-reverse h-[80px] items-center w-full text-[#4d4d4d]'>
                      <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[24px] font-[700] w-[44px] h-[44px]'>
                        {formatNumber(4)}
                      </div>
                      <div className='text-[12px] font-[500] float-left w-[280px] text-justify'>
                        {t('analysis:guide_4')}
                      </div>
                    </div>


                  </div>


                </div>
              </div>



              <div className="flex w-[20%] px-6 py-4 justify-center items-center">
                {t('analysis:3_month')}
              </div>

              <div className="flex w-[13%] px-6 py-4 justify-center items-center">
                <div className=" justify-center left-0 top-[-6px] w-[15s0px] p-2 h-[37px]  bg-[#8E54E9] rounded-sm shadow-lg">
                  <span className='text-[11px] font-[700] text-[#fff]  text-center' > {t('analysis:reportRequest')} </span>
                </div>
              </div>
              <div className="flex justify-end w-[15%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                <img src={'/images/icons/edit.svg'} alt="edit icon" className='cursor-pointer' />
                <img src={'/images/icons/trash.svg'} alt="trash icon" />
              </div>
            </div>




          </div>

        </div>

      )}

      {fifthGuide && (
        <div className="flex w-[100%] justify-start  z-50" onClick={onCloseFifthGuide} style={{ right: '18%', top: '550px', position: 'absolute' }}>
          {/* The connecting line */}
          <div className="absolute" style={{ right: '730px', top: '25%', transform: 'translateY(-70%)', width: '80px', height: '1px', backgroundColor: '#8E54E9' }}>
            <div className="absolute left-0 top-[-6px] w-[12px] h-[12px] rounded-full bg-[#01FF2A]">

            </div>
          </div>



          <div className="relative w-[70%] h-[114px]">
            <div
              className="flex w-full justify-center items-center h-[40px] text-left"
            >
              <div
                className={`flex flex-col justify-center items-start text-left w-[20%] h-[40px] px-6 py-4 rounded-[2px] ltr:border-l-[3px] rtl:border-r-[3px] text-[13px]  border-l-[#75AAFF] rtl:border-r-[#75AAFF]' }`}
              >
                <span>{t('analysis:guide_4_title')}</span>
                <span className='text-[12px] font-[500]'>
                  {t('analysis:guide_4_date')}</span>


              </div>

              <div className="flex items-center w-[40%] px-6 py-4">
                <div className="rounded-[20px] shadow-lg relative flex flex-col w-[391px] h-[114px] pt-[5px] pb-[18px] pl-[10px] pr-[10px] bg-[#F5F4FF] outline-none focus:outline-none border-r-8 border-r-[#8E54E9] ltr:border-l-8 border-l-[#8E54E9]">
                  <div className="flex flex-col w-full justify-center items-center text-center ">


                    <div className='flex justify-start  space-x-[16px] rtl:space-x-reverse h-[80px] items-center w-full text-[#4d4d4d]'>
                      <div className='flex justify-center items-center rounded-full bg-[#8E54E9] text-[#fff] text-[24px] font-[700] w-[44px] h-[44px]'>
                        {formatNumber(5)}
                      </div>
                      <div className='text-[12px] font-[500] float-left w-[280px] text-justify'>
                        {t('analysis:guide_5')}
                      </div>
                    </div>


                  </div>


                </div>
              </div>



              <div className="flex w-[13%] px-6 py-4 justify-center items-center">
                <div className=" justify-center left-0 top-[-6px] w-[15s0px] p-2 h-[37px]  bg-[#8E54E9] rounded-sm shadow-lg">
                  <span className='text-[11px] font-[700] text-[#fff]  text-center' > {t('analysis:reportRequest')} </span>
                </div>
              </div>
              <div className="flex justify-end w-[15%] px-6 py-4 space-x-4 rtl:space-x-reverse">
                <img src={'/images/icons/edit.svg'} alt="edit icon" className='cursor-pointer' />
                <img src={'/images/icons/trash.svg'} alt="trash icon" />
              </div>
            </div>




          </div>

        </div>

      )}


      {/* {selected Modal} */}

      {
        selectedBrandModal ? (
          <AlertModal title={t('analysis:selectedBrandModal_title')} text={t('analysis:selectedBrandModal_text')} onClick={() => setSelectedBrandModal(!selectedBrandModal)} />
        ) : null}


      {
        modalNoSetting ? (
          <AlertModal title={t('analysis:modalNoSetting_title')} text={t('analysis:modalNosetting_text')} onClick={() => setModalNoSetting(false)} />
        ) : null}

      {isDataseryEmpty &&
        <AlertModal title={''} text={t('public:required')} onClick={() => setIsDataseryEmpty(false)} />

      }

    </>
  );
};

export default Salemarketing; 