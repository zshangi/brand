import React, { useState, useEffect, useRef } from 'react'
import Breadcrumb from '../components/Breadcrumb_Simple'
import CompanyTable from './components/CompanyTable'
import Attention from '../components/Attention'
import Hint from '../components/Hint'
import { Form } from 'react-bootstrap';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../utils/numberUtils'
import AlertModal from '../../Dashboard/components/AlertModal'
import { Link } from 'react-router-dom'
import GuideModal from './components/GuideModal';
import { useNavigate } from "react-router-dom";


const AddBusiness = (props) => {
  const { t } = useTranslation('addBusiness');
  const { i18n } = useTranslation();
  let navigate = useNavigate();

  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [isAlertEndSubscriptionVisible, setIsAlertEndSubscriptionVisible] = useState(false);


  const { selectedBrand, setSelectedBrand, selectedBrandName, setSelectedBrandName } = props;

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));



  const [brands, setBrands] = useState()
  const [company, setCompany] = useState('')
  const [typeCompany, setTypeCompany] = useState('');

  const [brand, setBrand] = useState('')
  const [companies, setCompanies] = useState([]);
  const [isExistingCompany, setIsExistingCompany] = useState(false);
  const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false);
  const [last‌Brand, setLast‌Brand] = useState('')
  // ******************************************************************************

  const scrollTargetRef = useRef(null); // add this near top
  const [currentGuide, setCurrentGuide] = useState(4); // Controls which guide is visible

  const guideRef1 = useRef(null);
  const guideRef2 = useRef(null);
  const guideRef3 = useRef(null);

  const getCurrentRef = () => {
    switch (currentGuide) {
      case 1: return guideRef1;
      case 2: return guideRef2;
      case 3: return guideRef3;
      default: return null;
    }
  };

  const currentTargetRef = getCurrentRef();

  useEffect(() => {
    axios.get(`/api/v1/userProfile/get-guide-info/${userInfo.id}`)
      .then(response => {
        if (response.data.guideBrands_shown) {
          setCurrentGuide(4)

        } else {

          setCurrentGuide(1)
          // setTimeout(() => {
          //   scrollTargetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // }, 300); // wait a bit for render

          axios.post(`/api/v1/userProfile/mark-guideBrands-shown/${userInfo?.id}/`)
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
    { step: 1, content: t('addBusiness:firstGuide'), top: 310, corner: 780 },
    { step: 2, content: t('addBusiness:secondGuide'), top: 490, corner: 80 },
    { step: 3, content: t('addBusiness:thirdGuide'), top: 650, corner: 780 },


  ];
  const handleGuideClose = () => {
    setCurrentGuide(currentGuide + 1);
  };
  // ************************************************************************************


  const [HelpMono, setHelpMono] = useState(false)
  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }
  const [HelpMonosecondStep, setHelpMonosecondStep] = useState(false)
  const handleToggleHelpsecondStep = () => {
    setHelpMonosecondStep(!HelpMonosecondStep)
  }
  useEffect(() => {
    if (!userInfo?.id) return;

    axios.get(`/api/v1/brands/user/${userInfo.id}/`)
      .then((response) => {
        setBrands(response.data);
      })
      .catch((error) => {
        console.error('Error fetching brands:', error);
      });
  }, [userInfo?.id]);

  useEffect(() => {
    if (!userInfo?.id) return;

    axios.get(`/api/v1/companies/user/${userInfo.id}/`)
      .then(response => {
        setCompanies(response.data);
      })
      .catch(error => {
        console.error('Error fetching companies:', error);
      });
  }, [userInfo?.id]);



  const handleCompanyChange = (e) => {
    setCompany(e.target.value);
    setIsExistingCompany(companies.some(company => company.name === e.target.value));
  };

  const handleSubmit = async (e) => {
    if (company === '' || brand === '' || typeCompany === '') {
      setIsAlertModalVisible(true)
    } else {
      e.preventDefault();
      const data = {
        company_name: company,
        company_type: typeCompany,
        brand_name: brand,
        user_id: userInfo.id
      };

      axios.post('api/v1/brands/add-brand-profile/', data)
        .then(response => {
          console.log('Brand profile created:', response.data.brands);
          setBrands(response.data.brands);

          // Filter brands where company.user matches userInfo.id, then find max _id
          const filteredBrands = response.data.brands.filter(brand => brand.company?.user === userInfo.id);

          if (filteredBrands.length > 0) {
            const maxId = Math.max(...filteredBrands.map(brand => brand._id));
            setLast‌Brand(maxId);
          } else {
            // Optional: handle case where no brands belong to the user
            setLast‌Brand(null);
          }

          setBrand('');
          setCompany('');
          setIsAlertModalSubmit(true);
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });
    };
  }





  return (
    <>


      <div ref={guideRef3} className={`flex flex-col space-y-[32px]   bg-white w-[100%]  h-[1600px]  }`} >

        <div className='w-full bg-[#00017b] h-[50px] '>
          <div className='flex justify-center items-center w-full bg-[#DCD9FF] h-[50px]  ltr:rounded-tl-[20px] rtl:rounded-tr-[20px] '>
            {i18n.language === "fa" ?
              <span>با اشتراکی که شما خریداری کرده اید، می توانید تنها 1 کسب و کار / برند را در این بخش تعریف کنید. اگر مایل به تحلیل کسب و کارها/ برندهای بیشتری هستید، از <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>اینجا</Link>، پلن اشتراک خود را ارتقا دهید</span>
              :
              <span>With the subscription you have purchased, you can only define 2 businesses/brands in this section. If you would like to analyze more businesses/brands, upgrade your subscription plan from <Link className='text-[#8e54e9] font-bold' to={'/pricing'}>here</Link></span>
            }
          </div>
        </div>

        <Breadcrumb title={t('addBusiness:Breadcrumb')}
          brands={brands} setBrands={setBrands} selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand}
          setSelectedBrandName={setSelectedBrandName} selectedBrandName={selectedBrandName} />


        <div className={`flex flex-col px-[64px] space-y-[32px] w-full `}>
          <div className={` ${currentGuide === 4 ? 'flex' : 'hidden'}  flex-col  space-y-[32px]`}>
            <div className='flex  flex-col mb-[29px]  text-justify space-y-[32px] ' style={{ width: '100%' }} >
              <span className='text-[13px] font-[700] text-[#4d4d4d]'>{t('title')}</span>
              <span className='text-[13px] font-[400] text-[#4d4d4d] ' style={{ lineHeight: '22px' }}>
                {t('firstText')}
              </span>
              <span className='text-[13px] font-[400] text-[#4d4d4d]' style={{ lineHeight: '22px' }}>
                {t('addBusiness:secondText')}
              </span>
            </div>

            <Hint text={t('hint')} />

            <Attention title={t('addBusiness:attention')} />
          </div>
          <div className='flex flex-col mt-[37px]'  >

            <div className='flex flex-col w-full min-h-[140px]'>

              <div className='flex w-full h-[25px] space-x-[22px] rtl:space-x-reverse'>
                <div className='flex rounded-full w-[25px] bg-[#8E54E9] justify-center items-center text-[#FFF]'>  {formatNumber(1, i18n.language)}</div>
                <div className="h-[25px] font-[700] text-[13px]   ">
                  {t('addBusiness:firstStepTitle')}
                </div>
              </div>

              <div className='flex w-full h-[100%] '>

                <div className='flex w-[25px] justify-center '>
                  <div className='w-[3px] h-[100%] border-dashed border-l-[1px] border-l-[#8E54E9]'></div>
                </div>

                <div className="flex flex-col w-[calc(100%-25px)]  ">
                  <div className='flex flex-col'>

                    <div className='text-[13px] font-[400] text-[#4d4d4d] mb-[8px] leading-[30px] relative'>
                      <span>{t('addBusiness:firstStepQuestion')}</span>
                      <span className='text-[#8E54E9] pl-[4px] inline'>*</span>
                      <img
                        onClick={handleToggleHelpMono}
                        src={!HelpMono ? '/images/icons/arrow-square-down.svg' : '/images/icons/arrow-square-up.svg'}
                        className={`inline transition-transform duration-300 ml-[4px] ${HelpMono ? 'rotate-180' : ''}`}
                        style={{ verticalAlign: 'middle' }}
                      />
                    </div>

                    {/* HelpMono div with animation */}
                    <div className={`help-content rounded-[10px] ${HelpMono ? 'show' : ''}`}>
                      <div className='p-[16px] space-y-[12px]'>
                        <span className='leading-[32px] text-[13px]'>{t('helpText_1')}</span>

                      </div>

                    </div>

                  </div>

                  <div className='flex w-full space-x-[65px] h-[50px] items-center rtl:space-x-reverse ltr:pl-[38px] rtl:pr-[38px]'>
                    {[t('addBusiness:firstStepAnswer_1'), t('addBusiness:firstStepAnswer_2')].map((type) => (
                      <Form.Check key={type} name='offering' className='flex items-center space-x-[15px] rtl:space-x-reverse'>
                        <Form.Check.Input
                          onChange={() => setTypeCompany(type)}
                          checked={typeCompany === type}
                          type='radio'
                          className='custom-radio'
                        />
                        <Form.Check.Label>{type.charAt(0).toUpperCase() + type.slice(1)}</Form.Check.Label>
                      </Form.Check>
                    ))}
                  </div>
                </div>


              </div>
            </div>

            <div className='flex flex-col space-y-[10px]  w-full h-fit'>
              <div className='flex w-full h-[25px] space-x-[22px] rtl:space-x-reverse'>
                <div className='flex rounded-full w-[25px] bg-[#8E54E9] justify-center items-center text-[#FFF]'>{formatNumber(2, i18n.language)}</div>
                <div className="h-[25px] font-[700] text-[13px]  ">
                  {t('addBusiness:secondStepTitle')}
                </div>
              </div>

              <div className='flex w-full h-[100%]'>
                <div className='flex w-[25px] justify-center h-[100%]'>
                  <div className='w-[3px] h-[100%]'></div>
                </div>

                <div className="flex flex-col w-full space-y-[32px]">
                  <div className='flex flex-col '>

                    <div className='flex flex-col text-[13px] space-y-[10px] font-[400] text-[#4d4d4d]'>
                      {/* Use split to insert the image at the placeholder location */}
                      <span>{t('addBusiness:secondStepQuestion_1')}</span>
                      <div className='flex space-x-[4px] rtl:space-x-reverse'>
                        <span>{t('addBusiness:secondStepQuestion_2')}</span>
                        <span className='flex'>(<img src={'/images/icons/edit.svg'} />)</span>
                        <span>{t('addBusiness:secondStepQuestion_3')}</span>
                        <span className='text-[#8E54E9] pl-[4px] inline'>*</span>
                        <img
                          onClick={handleToggleHelpsecondStep}
                          src={!HelpMonosecondStep ? '/images/icons/arrow-square-down.svg' : '/images/icons/arrow-square-up.svg'}
                          className={`inline transition-transform duration-300 ml-[4px] ${HelpMonosecondStep ? 'rotate-180' : ''}`}
                          style={{ verticalAlign: 'middle' }}
                        />
                      </div>
                    </div>

                    {/* HelpMonosecondStep div with animation */}
                    <div className={` rounded-[10px] mt-[8px] help-content ${HelpMonosecondStep ? 'show' : ''}`}>
                      <div className='p-[16px] leading-[32px] text-[13px]'>
                        <span >{t('secondStephelp')}</span></div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>


          {/* Add New Company/Brand */}

          <div ref={scrollTargetRef} className='flex w-full items-center mt-[30px] mb-[30px] text-[13px] space-x-[40px] rtl:space-x-reverse font-[500] text-[#4d4d4d]'>
            <div className='flex items-center space-x-[4px] rtl:space-x-reverse'>
              <span className='ltr:pr-[8px] rtl:pl-[8px]'>{t('OrganizationCompanyForm')}<span className='text-[#8E54E9]'>*</span></span>

              <div>
                <Form.Control
                  className={`flex justify-center items-center p-2   w-[290px] h-[37px]  bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[13px] font-[300] custom-placeholder`}
                  placeholder={t('OrganizationCompanyFormplaceholder')}
                  key={company._id}
                  list="company-list"
                  id="company"
                  name="company"
                  value={company}
                  onChange={handleCompanyChange}
                />
                <datalist
                  className='bg-[#F5F4FF] w-[290px]'
                  id="company-list">
                  {companies.map(company => (
                    <option className='bg-[#F5F4FF] w-[190px]'
                      key={company._id} value={company.name} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className='flex items-center space-x-[4px] rtl:space-x-reverse'>

              <span className='ltr:pr-[8px] rtl:pl-[8px]'>{t('BusinessUnitBrandForm')}<span className='text-[#8E54E9]'>*</span></span>

              <Form.Control
                className={`flex justify-center items-center p-2   w-[269px] h-[37px]  bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[13px] font-[300] custom-placeholder`}
                placeholder={t('BusinessUnitBrandFormplaceholder')}
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
            <button onClick={handleSubmit}
              className='w-[78px] h-[37px] text-[#FFF] bg-[#8E54E9] text-[13px] font-[700] rounded-[4px] '>{t('add')}</button>
          </div>

          <div className='flex  w-[100%]   text-justify  pt-[16px] pb-[16px] rounded-[8px]'  >
            {brands &&
              brands.length > 0 ?
              <CompanyTable brands={brands} setBrands={setBrands} userInfo={userInfo} />
              :
              <span className='w-full text-center text-[#4d4d4d] font-[700]'>{t('public:nodata')}</span>
            }
          </div>



        </div>

      </div>
      {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)} // Close modal handler
        />
      )}

      {isAlertEndSubscriptionVisible && (
        <AlertModal
          title={t('public:alertendsubscription_title')}
          text={t('public:alertendsubscription_text')}
          onClick={() => setIsAlertEndSubscriptionVisible(false)} // Close modal handler
          icon={'/images/icons/danger.svg'}
          cancleButton={true}
          submitButton={`/pricing`}
        />
      )}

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
      {isAlertModalSubmit && (
        <AlertModal
          title={t('public:submitmodaladd_title')}
          text={t('addBusiness:suceessaddbusiness_text')}
          onClick={() =>
            setIsAlertModalSubmit(false) // Close modal
            // Redirect immediately
          } icon={'/images/icons/tick-square.svg'}
          submitButton={{
            text: t('addBusiness:completeBusiness'),
            onClick: () => navigate(`/add-business/${last‌Brand}`),
          }}

        />
      )}


    </>

  )
}



export default AddBusiness

