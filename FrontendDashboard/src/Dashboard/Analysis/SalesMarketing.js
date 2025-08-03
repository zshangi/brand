import React, { useState, useEffect, useRef } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import DataSeries from './components/DataSeries'
import axios from 'axios';
import { useTranslation } from 'react-i18next';

import AlertModal from '../components/AlertModal';
import { formatNumber } from '../../utils/numberUtils'
import { useLocation, useNavigate } from "react-router-dom";
import GuideModal from './components/GuideModal';
import Spotlight from './components/Spotlight';

const Salemarketing = (props) => {
  const { t, i18n } = useTranslation(['public', 'analysis']);
  let navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [dataseries_name, setDataseries_name] = useState('')
  const [dataseries, setDataseries] = useState('')
  const [disableDataSeries, setDisableDataSeries] = useState(false)
  const [disablePage, setDisablePage] = useState(true)
  const [currentGuide, setCurrentGuide] = useState(20); // Controls which guide is visible
 const [isAlertModalSubmit,setIsAlertModalSubmit] = useState(false);

  const [selectedBrandModal, setSelectedBrandModal] = useState(false)
  const [modalNoSetting, setModalNoSetting] = useState(false)
  const [isDataseryEmpty, setIsDataseryEmpty] = useState(false)

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);

  const guideRef1 = useRef(null);
  const guideRef2 = useRef(null);
  const guideRef3 = useRef(null);
  const guideRef4 = useRef(null);

  const getCurrentRef = () => {
    switch (currentGuide) {
      case 1: return guideRef1;
      case 2: return guideRef2;
      case 3: return guideRef3;
      case 4: return guideRef4;
      default: return null;
    }
  };

  const currentTargetRef = getCurrentRef();


  const [guideShown, setGuideShown] = useState(false);
  const dataseriesInputRef = useRef(null);
  const brandSelectorRef = useRef(null);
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
               if (response.data.guideAnalysis_shown) {
                    setCurrentGuide(20)

                } else {

                    setCurrentGuide(1)
                       axios.post(`/api/v1/userProfile/mark-guideAnalysis-shown/${userInfo?.id}/`)
                                    .then(response => {
                                        console.log('Guide marked as shown');
                                    })
                                    .catch(error => {
                                        console.error('Error marking guide as shown:', error);
                                    });
                }

      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, []);



  const guides = [
    { step: 1, content: t('analysis:firstGuide'), top: 110, corner: 380 },
    { step: 2, content: t('analysis:secondGuide'), top: 185, corner: 360 },
    { step: 3, content: t('analysis:thirdGuide'), top: 510, corner: 340 },
    { step: 4, content: t('analysis:forthGuide'), top: 580, corner: 320 },


  ];
  const handleGuideClose = () => {
    setCurrentGuide(currentGuide + 1);
  };


  const HighlightOverlay = ({ highlightRef }) => {
    const [spotlightStyle, setSpotlightStyle] = useState(null);

    useEffect(() => {
      if (highlightRef?.current) {
        const rect = highlightRef.current.getBoundingClientRect();
        const padding = 10;
        setSpotlightStyle({
          top: rect.top - padding,
          left: rect.left - padding,
          width: rect.width + padding * 2,
          height: rect.height + padding * 2,
        });
      }
    }, [highlightRef]);

    return (
      <div className="fixed inset-0 z-40 pointer-events-none">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        {spotlightStyle && (
          <div
            className="absolute z-50 ring-4 ring-[#8E54E9] rounded-[12px] transition-all duration-300"
            style={{
              ...spotlightStyle,
              background: 'transparent',
              boxShadow: '0 0 0 9999px rgba(0,0,0,0.6)',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>
    );
  };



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
              setDataseries(response.data.dataseries);
              setDataseries_name('')
              setIsAlertModalSubmit(true)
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
          navigate(`/initialSettingSubmitted/${selectedBrand}`);
        })
        .catch(error => {
          if (error.response && error.response.status === 404) {
            // If API returns 404, it means no InitialSetting exists
            navigate(`/initial-setting`);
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


      <div className={`flex flex-col space-y-[32px]  }`} style={{ width: '100%' }}>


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


        <div className={`flex flex-col space-y-[32px] px-[64px]    }`} style={{ width: '100%' }}>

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

              <button onClick={handleInitialSetting} className={` flex justify-center items-center w-[78px] h-[37px] bg-[#8E54E9] 
              rounded-[4px] text-[#FFF] text-[13px] font-[700] 
`}>
                {t('public:setting')}
              </button>



            </div>
          </div>


          <Hint text={t('analysis:salemerketingHint')} />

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
            <div className='flex h-[40px] justify-start items-center space-x-[10px] '>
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
            <div className='flex  justify-center  w-[100%] h-full   '  >
               <DataSeries ref={guideRef4} dataseries={dataseries} setDataseries={setDataseries} selectedBrand={selectedBrand} />
              
            </div>
          </div>

        </div>
      </div>

 

      {/* Guide Modal */}
      {currentGuide > 0 && currentGuide <= guides.length && (
        <GuideModal
          step={guides[currentGuide - 1].step}
          content={guides[currentGuide - 1].content}
          onClose={handleGuideClose}
          top={guides[currentGuide - 1].top}
          corner={guides[currentGuide - 1].corner}

        />
      )}


      {currentGuide > 0 && currentGuide <= guides.length && currentTargetRef?.current && (
        <Spotlight targetRef={currentTargetRef} />
      )}

      {/* {selected Modal} */}

      {
        selectedBrandModal ? (
          <AlertModal title={t('analysis:selectedBrandModal_title')} text={t('analysis:selectedBrandModal_text')} onClick={() => setSelectedBrandModal(!selectedBrandModal)} />
        ) : null}


      {
        modalNoSetting ? (
          <AlertModal 
          title={t('analysis:modalNoSetting_title')}
           text={t('analysis:modalNosetting_text')} 
           onClick={() => setModalNoSetting(false)}
           icon={'/images/icons/warning.svg'} />
        ) : null}

      {isDataseryEmpty &&
        <AlertModal 
        title={t('public:required')}
         text={t('public:required_text')} 
         onClick={() => setIsDataseryEmpty(false)} 
         />

      }

      {isAlertModalSubmit && (
                                    <AlertModal
                                        title={t('public:submitmodal_title')}
                                        text={t('public:submitmodal_text')}
                                        onClick={() => 
                                            setIsAlertModalSubmit(false) // Close modal
                                                        // Redirect immediately
                                        } icon={'/images/icons/tick-square.svg'}

                                    />
                                )}
    </>
  );
};

export default Salemarketing; 