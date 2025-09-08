import React, { useRef, useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../Dashboard/components/AlertModal'

const StepTwo = ({ steps, currentStep, setCurrentStep, previousStep, setPreviousStep, getData, setGetData, getAnimationClass, validateFields, setvalidateFields, setIsAlertModalVisible, isAlertModalVisible }) => {

  const { t } = useTranslation(['public', 'addBusiness']);
  const { i18n } = useTranslation();



  const [brandProfileId, setBrandProfileId] = useState('');
  const [logoImage, setLogoImage] = useState(null);
  const [resume, setResume] = useState(null);
  const [organizationPostBox, setOrganizationPostBox] = useState('');
  const [workPhone, setWorkPhone] = useState('');
  const [postalAddress, setPostalAddress] = useState('');
  const [website, setWebsite] = useState('');
  const [haveWebsite, setHaveWebsite] = useState(false);
  const [facebook, setFacebook] = useState('');
  const [haveFacebook, setHaveFacebook] = useState(false);
  const [instagram, setInstagram] = useState('');
  const [haveInstagram, setHaveInstagram] = useState(false);
  const [youtube, setYoutube] = useState('');
  const [haveYoutube, setHaveYoutube] = useState(false);
  const [linkedin, setLinkedin] = useState('');
  const [haveLinkedin, setHaveLinkedin] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [percentComplete, setPercentComplete] = useState()
  const [errorPostalCode, setErrorPostalCode] = useState(false)

  const fileInputRef = useRef(null);
  const fileInputRefResume = useRef(null);

  const [fileNameResume, setFileNameResume] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {

    let value = e.target.value;
    let file = e.target.files[0];

    let fr = new FileReader()

    fr.onload = function () {
      let content = "data:" + file.type + ";base64, " + btoa(fr.result)

      setFileName(file.name);
      setLogoImage(content);
    }
    fr.readAsBinaryString(file)

  };

  const handleFileChangeResume = (e) => {

    let value = e.target.value;
    let file = e.target.files[0];

    let fr = new FileReader()

    fr.onload = function () {
      let content = "data:" + file.type + ";base64, " + btoa(fr.result)

      setFileNameResume(file.name);
      setResume(content);
    }
    fr.readAsBinaryString(file)

  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleButtonResumeClick = () => {
    fileInputRefResume.current.click();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (getData) {
        setBrandProfileId(getData._id);
        setOrganizationPostBox(getData.organization_post_box);
        setPostalAddress(getData.postal_address || '')
        setWorkPhone(getData.work_phone || '')
        setFacebook(getData.facebook)
        setInstagram(getData.instagram)
        setYoutube(getData.youtube);
        setLinkedin(getData.linkedin)
        setWebsite(getData.website);
        setLogoImage(getData.logo_image)
        setResume(getData.resume)
        setPercentComplete(getData.percentComplete)

        setDataLoaded(true);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [getData]);





  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep(currentStep - 1);
    }
  };



  const handleNextStep = () => {
    // setErrorPostalCode(true)
    // const isPostalAddressValid = organizationPostBox === '' || /^\d{10}$/.test(organizationPostBox);
    // if (!isPostalAddressValid) {
    //   setErrorPostalCode(true)
    //   setvalidateFields(false);
    //   return;
    // }
    if ((!haveWebsite && !website) || (!haveFacebook && !facebook) || (!haveInstagram && !instagram) || (!haveLinkedin && !linkedin) || (!haveYoutube && !youtube) || (!logoImage)) {
      setIsAlertModalVisible(true)
      setvalidateFields(false)
    } else {
              setDataLoaded(true)

      const url = '/api/v1/brands/stepone-brand-profile/';
      const data = {
        brandProfileId,
        logo_image: logoImage,
        resume,
        organization_post_box: organizationPostBox,
        work_phone: workPhone,
        postal_address: postalAddress,
        website,
        facebook,
        instagram,
        youtube,
        linkedin,
      };

      axios.post(url, data)
        .then(response => {
        setDataLoaded(false)

          console.log('Brand profile Added Step One:', response.data);
          setGetData(response.data);
        })
        .catch(error => {
          console.error('Error creating brand profile:', error);
        });

      if (currentStep < steps.length - 1) {
        setPreviousStep(currentStep);
        setCurrentStep(currentStep + 1);
      }

    }
  };


  return (
    <>
      {dataLoaded ? (
        <div className={`flex flex-col w-full  py-[32px] text-[#4d4d4d] space-y-[32px]  ${getAnimationClass}`}>
          <div className="flex w-full h-[50px]">
            <div className="flex ltr:float-left rtl:float-right w-full">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[18px] text-[13px] font-[500]">

                <div className="flex justify-start items-center w-fit text-[13px] font-[700]">
                  {t('addBusiness:q7')}*
                </div>

                <div className="custom-file-input ">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                    <div className="file-name">
                      {fileName || t('addBusiness:q7placeholder')}
                    </div>
                    <button
                      type="button"
                      className="custom-button"
                      onClick={handleButtonClick}
                    >
                      <img
                        src={'/images/icons/document-download.svg'}
                        alt="Choose File"
                      />
                    </button>
                  </div>
                  <img src={logoImage} className='w-[70px] h-auto' />

                </div>
              </div>
            </div>
          </div>

          <div className="flex w-full h-[50px]">
            <div className="flex ltr:float-left rtl:float-right w-full">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[18px] text-[13px] font-[500]">
                <div className="flex justify-start items-center w-fit text-[13px] font-[700]">
                  {t('addBusiness:q8')}
                </div>
                <div className="custom-file-input space-x-2">
                  <input
                    type="file"
                    ref={fileInputRefResume}
                    className="hidden"
                    onChange={handleFileChangeResume}
                  />
                  <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                    <div className="file-name">
                      {fileNameResume || t('addBusiness:q7placeholder')}
                    </div>
                    <button
                      type="button"
                      className="custom-button"
                      onClick={handleButtonResumeClick}
                    >
                      <img
                        src={'/images/icons/document-download.svg'}
                        alt="Choose File"
                      />
                    </button>
                  </div>

                  {resume &&
                    <a href={resume} download={'resume_copmay'} className="text-blue-500">
                      {t('public:download')}
                    </a>
                  }
                </div>
              </div>
            </div>
          </div>


          <div className="flex w-full h-[50px]">
            <div className="flex ltr:float-left rtl:float-right w-[50%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[18px] text-[13px] font-[500]">
                <div className="w-fit text-[13px] font-[700]">
                  {t('addBusiness:q9')}
                </div>
                <Form.Control
                  type="text"
                  placeholder={'0123456789'}
                  className="w-[177px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={organizationPostBox}
                  onChange={(e) => setOrganizationPostBox(e.target.value)}
                />
                {/* {errorPostalCode &&
                <span className='text-[#FF0101]' >فرمت کدپستی صحیح نیست</span>
                } */}
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[50%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse  w-[100%] h-[18px] text-[13px] font-[500]">
                <div className="w-fit text-[13px] font-[700]">
                  {t('addBusiness:q10')}
                </div>
                <Form.Control
                  type="text"
                  placeholder={'0212252228'}
                  className="w-[177px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={workPhone}
                  onChange={(e) => setWorkPhone(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="flex w-full h-[92px]">
            <div className="flex ltr:float-left rtl:float-right w-full">
              <div className="flex space-x-[16px] rtl:space-x-reverse w-[100%] h-[18px] text-[13px] font-[500]">
                <div className="w-fit text-[13px] font-[700] ">
                  {t('addBusiness:q11')}
                </div>
                <Form.Control
                  type="area"
                  as="textarea"
                  placeholder={''}
                  className="w-[70%] h-[67px] p-2 text-start bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] rounded-[4px] focus:outline-none focus:ring-0 focus:bg-[#F5F4FF]"
                  value={postalAddress}
                  onChange={(e) => setPostalAddress(e.target.value)}
                />
              </div>
            </div>
          </div>
          {/* Website */}
          <div className="flex w-full h-[40px] text-[#4d4d4d] text-[13px] font-[500]">
            <div className="flex ltr:float-left rtl:float-right w-[60%]">
              <div className="flex space-x-[16px] w-[100%] h-[40px]">
                <div className="flex w-[300px] justify-start items-center space-x-[8px] h-[40px] text-[13px] font-[700]">
                  {t('addBusiness:q12')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>

                </div>
                <Form.Control
                  type="text"
                  placeholder={'www.yoursitedomain.com'}
                  disabled={haveWebsite}
                  className="w-[400px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[40%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[40px] text-[13px] font-[500]">
                <Form.Check
                  key={'website'}
                  name="offering"
                  className="flex items-center space-x-[8px] rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    onChange={() => setHaveWebsite(!haveWebsite)}
                    type="checkbox"
                    checked={haveWebsite}
                    className="custom-checkbox"
                  />
                  <Form.Check.Label>
                    {t('addBusiness:q12-1')}
                  </Form.Check.Label>
                </Form.Check>
              </div>
            </div>
          </div>
          {/* Facebook */}
          <div className="flex w-full h-[40px] text-[#4d4d4d] text-[13px] font-[500]">
            <div className="flex ltr:float-left rtl:float-right w-[60%]">
              <div className="flex space-x-[16px] w-[100%] h-[40px]">
                <div className="flex w-[300px] justify-start items-center h-[40px] space-x-[8px] text-[13px] font-[700]">
                  {t('addBusiness:q13')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>

                </div>
                <Form.Control
                  type="text"
                  placeholder={'www.facebook.com/yourpagename'}
                  disabled={haveFacebook}
                  className="w-[400px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={facebook}
                  onChange={(e) => setFacebook(e.target.value)}
                />
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[40%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[40px] text-[13px] font-[500]">
                <Form.Check
                  key={'website'}
                  name="offering"
                  className="flex items-center space-x-[8px] rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    onChange={() => setHaveFacebook(!haveFacebook)}
                    type="checkbox"
                    checked={haveFacebook}

                    className="custom-checkbox"
                  />
                  <Form.Check.Label>
                    {t('addBusiness:q13-1')}
                  </Form.Check.Label>
                </Form.Check>
              </div>
            </div>
          </div>
          {/* Instagram */}
          <div className="flex w-full h-[40px] text-[#4d4d4d] text-[13px] font-[500]">
            <div className="flex ltr:float-left rtl:float-right w-[60%]">
              <div className="flex space-x-[16px] w-[100%] h-[40px]">
                <div className="flex w-[300px] justify-start items-center h-[40px] space-x-[8px] text-[13px] font-[700]">
                  {t('addBusiness:q14')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>

                </div>
                <Form.Control
                  type="text"
                  placeholder={'www.instagram.com/ypurpagename'}
                  disabled={haveInstagram}
                  className="w-[400px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                />
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[40%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[40px] text-[13px] font-[500]">
                <Form.Check
                  key={'website'}
                  name="offering"
                  className="flex items-center space-x-[8px] rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    onChange={() => setHaveInstagram(!haveInstagram)}
                    type="checkbox"
                    checked={haveInstagram}

                    className="custom-checkbox"
                  />
                  <Form.Check.Label>
                    {t('addBusiness:q14-1')}
                  </Form.Check.Label>
                </Form.Check>
              </div>
            </div>
          </div>
          {/* YouTube */}
          <div className="flex w-full h-[40px] text-[#4d4d4d] text-[13px] font-[500]">
            <div className="flex ltr:float-left rtl:float-right w-[60%]">
              <div className="flex space-x-[16px] w-[100%] h-[40px]">
                <div className="flex w-[300px] rtl:space-x-reverse justify-start space-x-[8px] items-center h-[40px] text-[13px] font-[700]">
                  {t('addBusiness:q15')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>

                </div>
                <Form.Control
                  type="text"
                  placeholder={'www.youtube/channelname | www.aparat.com/channelname'}
                  disabled={haveYoutube}
                  className="w-[400px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={youtube}
                  onChange={(e) => setYoutube(e.target.value)}
                />
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[40%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[40px] text-[13px] font-[500]">
                <Form.Check
                  key={'youtube'}
                  name="offering"
                  className="flex items-center space-x-[8px] rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    onChange={() => setHaveYoutube(!haveYoutube)}
                    type="checkbox"
                    checked={haveYoutube}

                    className="custom-checkbox"
                  />
                  <Form.Check.Label>
                    {t('addBusiness:q15-1')}
                  </Form.Check.Label>
                </Form.Check>
              </div>
            </div>
          </div>
          {/* LinkedIn */}
          <div className="flex w-full h-[40px] text-[#4d4d4d] text-[13px] font-[500]">
            <div className="flex float-left w-[60%]">
              <div className="flex space-x-[16px] w-[100%] h-[40px]">
                <div className="flex w-[300px] justify-start items-center h-[40px] space-x-[8px] text-[13px] font-[700]">
                  {t('addBusiness:q16')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]'>*</span>

                </div>
                <Form.Control
                  type="text"
                  placeholder={'www.linkedin.com/in/yourpageadress'}
                  disabled={haveLinkedin}
                  className="w-[400px] h-[37px] bg-[#F5F4FF] text-[#7F8184] text-[12px] font-[500] text-center rounded-[4px] focus:outline-none  focus:ring-0 focus:bg-[#F5F4FF]"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                />
              </div>
            </div>
            <div className="flex ltr:float-right rtl:float-left w-[40%]">
              <div className="flex justify-start items-center space-x-[16px] rtl:space-x-reverse w-[100%] h-[40px] text-[13px] font-[500]">
                <Form.Check
                  key={'linkedin'}
                  name="offering"

                  className="flex items-center space-x-[8px] rtl:space-x-reverse"
                >
                  <Form.Check.Input
                    onChange={() => setHaveLinkedin(!haveLinkedin)}
                    type="checkbox"
                    checked={haveLinkedin}

                    className="custom-checkbox"
                  />
                  <Form.Check.Label>
                    {t('addBusiness:q16-1')}
                  </Form.Check.Label>
                </Form.Check>
              </div>
            </div>


          </div>
          <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse pr-[80px] rtl:pl-[80px]'>
            <button
              className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8e54e9] text-[13px] font-[700]'
              onClick={handlePreviousStep} disabled={currentStep === 0}>
              {t('public:back')}
            </button>
            <button
              className='w-[78px] h-[37px] border bg-[#8E54E9] rounded-[4px] text-[#ffffff] text-[13px] font-[700]'
              onClick={handleNextStep} >
              {t('public:next')}
            </button>
          </div>
        </div>
      ) : (
          <>
                    <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
                        <img src={'/images/icons/640px-Loading_2.gif'} className='w-[200px] h-auto' />
                    </div>
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">

                    </div>
                </>
      )}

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

export default StepTwo;
