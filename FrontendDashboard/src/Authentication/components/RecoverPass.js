
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function RecoverPass(props) {
  const { t } = useTranslation(['public', 'auth']);

  const activeTab = props.activeTab
  const setActiveTab = props.setActiveTab
  const showForgot = props.showForgot
  const tokenRecover = props.tokenRecover

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  const query = useQuery();
  const token = query.get('token');  

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!tokenRecover) {
      setError(t('auth:Invalidexpiredtoken'));
    }
  }, [tokenRecover]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(t('auth:Passwordsdonotmatch'));
      return;
    }

    try {
      const response = await axios.post('/api/v1/users/reset-password/', {
        tokenRecover,
        password
      });

      if (response.data.success) {
        setSuccess(true);
      }
    } catch (err) {
      setError("An error occurred while resetting the password.");
    }
  };

  return (
    <div>

      {error && <div>{error}</div>}
      {success ? (
        <>
        <div >{t('auth:Passwordresetsuccessfully')}</div>
        <Button onClick={() =>setActiveTab('login')}
        className=' w-[100%] max-w-[490px] mt-[20px] h-[37px] text-[#8E54E9] rounded-[4px] text-[14px] font-[700] border border-[#8E54E9] bg-[#fff] '>
        {t('auth:Backtologin')}
      </Button>
      </>
      ) : (
        <div className={`flex flex-col w-full justify-star items-center h-[100%]  ${showForgot && 'blur-sm'}  `}>

          <div className={`flex flex-col  w-[100%] max-w-[490px] space-y-[48px] `}>

            <div className="flex flex-col w-full justify-center items-center  space-y-2 text-center">
              {/* <span className="text-[18px] font-[700] text-[#4D4D4D]  justify-center items-center ">
                {t('auth:ResetYourpassword')}
              </span> */}

            </div>

            <div className="flex flex-col w-full justify-start items-center  space-y-[16px] text-left rtl:text-right">

              <Form.Group className="flex flex-col space-y-[12px] w-full " controlId="exampleForm.ControlInput1">
              <Form.Label className='font-[900] text-[12px] text-[#4d4d4d] '>{t('auth:password')}<span className='text-[#8E54E9] pl-[4px]' >*</span></Form.Label>
                <div className='relative items-center  ' >
                <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder={t('auth:password')}
                    className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none  focus:ring-0 custom-placeholder"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span onClick={togglePasswordVisibility} className='absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer'  >
                    {showPassword ? <img src={'/images/icons/eye.svg'} /> : <img src={'/images/icons/eye-slash.svg'} />}
                  </span>
                </div>

              </Form.Group>

              <Form.Group className="mb-5" controlId="exampleForm.ControlInput1">
              <Form.Label className='font-[900] text-[12px] text-[#4d4d4d] '>
                  {t('auth:passwordConfirm')}
                  <span className='text-[#8E54E9] pl-[4px] rtl:pr-[4px]' >*</span></Form.Label>

                <div className='relative items-center w-[490px] mt-2' >
                <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                <Form.Control
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder={t('auth:passwordConfirm')}
                    className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none  focus:ring-0 custom-placeholder"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
              
                  <span onClick={toggleConfirmPasswordVisibility} className='absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer'  >
                    {showConfirmPassword ? <img src={'/images/icons/eye.svg'} /> : <img src={'/images/icons/eye-slash.svg'} />}
                  </span>
                </div>
              </Form.Group>

</div>
              <div className='flex flex-col  w-[100%] space-y-[16px]'>

                <Button onClick={handleSubmit}
                  className=' w-[100%] max-w-[490px] h-[37px] text-white rounded-[4px] text-[14px] font-[700] bg-[#8E54E9] '>
                  {t('public:submit')}
                </Button>

                <Button onClick={() =>setActiveTab('login')}
                  className=' w-[100%] max-w-[490px] h-[37px] text-[#8E54E9] rounded-[4px] text-[14px] font-[700] border border-[#8E54E9] bg-[#fff] '>
                  {t('auth:Backtologin')}
                </Button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecoverPass;
