import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import LoginWithMedia from './LoginWithMedia';
import { useTranslation } from 'react-i18next';
import { register } from '../../Services/authService';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import AlertModal from '../../Dashboard/components/AlertModal';
import axios from 'axios';

function SignUp(props) {
  const { t, i18n } = useTranslation('auth');

  const activeTab = props.activeTab;
  const setActiveTab = props.setActiveTab;
  const setTermsModalContent = props.setTermsModalContent;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const [loading, setLoading] = useState(false);
  const [enableRegister, setEnableRegister] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Modal states
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [isNoMatchPasswordModalVisible, setIsNoMatchPasswordModalVisible] = useState(false);
  const [isEmailExistModal, setIsEmailExistModal] = useState(false);

  // Email validation regex
  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Mobile validation: starts with 09 and exactly 11 digits
  const isValidMobile = (mobile) => {
    const re = /^09\d{9}$/; // 09 followed by 9 digits → total 11
    return re.test(mobile);
  };

  // Real-time email validation
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (value && !isValidEmail(value)) {
      setEmailError(t('auth:invalidEmail'));
    } else {
      setEmailError('');
    }
  };

  // Real-time mobile validation
  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, ''); // Only digits
    if (value.length <= 11) {
      setMobile(value);
      if (value && !isValidMobile(value)) {
        setMobileError(t('auth:invalidMobile'));
      } else {
        setMobileError('');
      }
    }
  };

  // Validate all fields before submit
  const validateFields = () => {
    let isValid = true;
    const newEmailError = !email ? t('auth:required') : !isValidEmail(email) ? t('auth:invalidEmail') : '';
    const newMobileError = !mobile ? t('auth:required') : !isValidMobile(mobile) ? t('auth:invalidMobile') : '';
    const newPasswordError = !password ? t('auth:required') : '';
    const newConfirmPasswordError = !confirmPassword ? t('auth:required') : password !== confirmPassword ? t('auth:passwordNotMatch') : '';

    setEmailError(newEmailError);
    setMobileError(newMobileError);
    setPasswordError(newPasswordError);
    setConfirmPasswordError(newConfirmPasswordError);

    if (newEmailError || newMobileError || newPasswordError || newConfirmPasswordError) {
      isValid = false;
    }

    return isValid;
  };

  const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
  };

  const sendSMS = async (mobile, verificationCode) => {
    const payload = {
      sending_type: 'pattern',
      code: 'rvvyuigwzsrz85v',
      from_number: '+9890002459',
      recipients: [mobile],
      params: {
        code: verificationCode,
      },
    };

    try {
      const response = await axios.post('https://edge.ippanel.com/v1/api/send', payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'OWY4ZjQyNjYtMmMxMC00OWU1LTlhODEtOTA1NDEwOWI4OTFkMDUxZWNiNTM3ZDI4MmVmYjE2MDczMGRkY2VjODNiY2I=',
        },
      });
      console.log('✅ Message sent:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ SMS NOT SENT:', error?.response?.data?.meta?.message || error.message);
      return null;
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validateFields()) {
      setIsAlertModalVisible(true);
      return;
    }

    if (password !== confirmPassword) {
      setIsNoMatchPasswordModalVisible(true);
      return;
    }

    if (!termsAccepted) {
      setIsAlertModalVisible(true);
      return;
    }

    setEnableRegister(false);
    setLoading(true);

    const verificationCode = generateVerificationCode();
    const formattedMobile = `+98${mobile.slice(1)}`; // 09xx... → +989xx...

    try {
      await register(email, password, confirmPassword, formattedMobile, verificationCode);
      await sendSMS(formattedMobile, verificationCode);
      localStorage.setItem('userEmail', email);
      setActiveTab('verifycode');
      // Optionally reset form
      setEmail('');
      setMobile('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      if (err.message === 'Email already exists') {
        setIsEmailExistModal(true);
      } else {
        console.error(err);
      }
    } finally {
      setEnableRegister(true);
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <div className="flex flex-col w-full justify-start items-center h-full fontRegular">
      <div className="flex flex-col w-full max-w-[490px] space-y-[48px] items-center">
        <Form className="flex flex-col w-full max-w-[490px] items-start justify-center space-y-[16px] text-[12px]" onSubmit={handleRegister}>
          {/* Email Field */}
          <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="email">
            <Form.Label className="text-[13px] text-[#4d4d4d]">
              {t('username')}
              <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
            </Form.Label>
            <div className="relative w-full">
              <img src="/images/icons/sms.svg" className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" alt="email" />
              <Form.Control
                type="email"
                placeholder={t('usernameInput')}
                value={email}
                onChange={handleEmailChange}
                isInvalid={!!emailError}
                className={`w-full max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder ${
                  emailError ? 'border border-red-500' : ''
                }`}
              />
            </div>
            {emailError && <small className="text-red-500 mt-1">{emailError}</small>}
          </Form.Group>

          {/* Mobile Field (Persian Only) */}
          {i18n.language === 'fa' && (
            <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="mobile">
              <Form.Label className="text-[13px] text-[#4d4d4d]">
                تلفن همراه
                <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
              </Form.Label>
              <div className="relative w-full">
                <img src="/images/icons/call.svg" className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px] w-[20px] h-[20px]" alt="call" />
                <Form.Control
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="09123456789"
                  value={mobile}
                  onChange={handleMobileChange}
                  isInvalid={!!mobileError}
                  className={`w-full max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder ${
                    mobileError ? 'border border-red-500' : ''
                  }`}
                />
              </div>
              {mobileError && <small className="text-red-500 mt-1">{mobileError}</small>}
            </Form.Group>
          )}

          {/* Password */}
          <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="password">
            <Form.Label className="text-[13px] text-[#4d4d4d]">
              {t('password')}
              <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
            </Form.Label>
            <div className="relative">
              <img src="/images/icons/lock.svg" className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" alt="lock" />
              <Form.Control
                type={showPassword ? 'text' : 'password'}
                placeholder={t('passwordInput')}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (e.target.value) setPasswordError('');
                }}
                isInvalid={!!passwordError}
                className={`w-full max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder ${
                  passwordError ? 'border border-red-500' : ''
                }`}
              />
              <span onClick={togglePasswordVisibility} className="absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer">
                {showPassword ? <img src="/images/icons/eye.svg" alt="eye" /> : <img src="/images/icons/eye-slash.svg" alt="eye-slash" />}
              </span>
            </div>
            {passwordError && <small className="text-red-500 mt-1">{passwordError}</small>}
          </Form.Group>

          {/* Confirm Password */}
          <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="confirmPassword">
            <div className="relative">
              <img src="/images/icons/lock.svg" className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" alt="lock" />
              <Form.Control
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder={t('passwordConfirm')}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (e.target.value) setConfirmPasswordError('');
                }}
                isInvalid={!!confirmPasswordError}
                className={`w-full max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder ${
                  confirmPasswordError ? 'border border-red-500' : ''
                }`}
              />
              <span onClick={toggleConfirmPasswordVisibility} className="absolute ltr:right-[16px] rtl:left-[16px] top-[8px] cursor-pointer">
                {showConfirmPassword ? <img src="/images/icons/eye.svg" alt="eye" /> : <img src="/images/icons/eye-slash.svg" alt="eye-slash" />}
              </span>
            </div>
            {confirmPasswordError && <small className="text-red-500 mt-1">{confirmPasswordError}</small>}
          </Form.Group>

          {/* Terms Checkbox */}
          <Form.Check className="flex items-center pl-[12px] rtl:pr-[12px] space-x-1 rtl:space-x-reverse">
            <Form.Check.Input
              type="checkbox"
              checked={termsAccepted}
              onChange={() => setTermsAccepted(!termsAccepted)}
              className="custom-checkbox"
            />
            <Form.Check.Label className="flex items-center space-x-1 rtl:space-x-reverse">
              <span className="text-[#4d4d4d] text-[10px] pr-[2px] pl-[2px] font-[500]">{t('with')}</span>
              <button type="button" onClick={() => setTermsModalContent(true)} className="text-[10px] text-[#8E54E9]">
                {t('agree')}
              </button>
              <span className="text-[10px] text-[#4d4d4d]">{t('terms')}</span>
            </Form.Check.Label>
          </Form.Check>
        </Form>

        <div className="flex flex-col w-full space-y-[16px]">
          <Button
            onClick={handleRegister}
            disabled={!enableRegister}
            className="w-full max-w-[490px] h-[37px] text-white rounded-[4px] text-[14px] bg-[#8E54E9] hover:bg-[#6C1CE8] disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {t('signup')}
          </Button>

          <div className="w-full">
            <div className="flex space-x-[4px] rtl:space-x-reverse mt-3 text-[10px] font-[500] float-start">
              <span>{t('haveAccount')}</span>
              <Button className="text-[#8E54E9] pr-[4px] rtl:pl-[4px]" onClick={() => setActiveTab('login')}>
                {t('login')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <LoginWithMedia showModal={false} />

      {/* Modals */}
      {isAlertModalVisible && (
        <AlertModal
          title={t('public:required')}
          text={t('public:required_text')}
          onClick={() => setIsAlertModalVisible(false)}
          icon="/images/icons/warning.svg"
        />
      )}

      {isNoMatchPasswordModalVisible && (
        <AlertModal
          title={t('auth:passwordnotmatch_title')}
          text={t('auth:passwordnotmatch_text')}
          onClick={() => setIsNoMatchPasswordModalVisible(false)}
        />
      )}

      {isEmailExistModal && (
        <AlertModal
          title={t('auth:emailExist_title')}
          text={t('auth:emailExist_text')}
          onClick={() => setIsEmailExistModal(false)}
        />
      )}
    </div>
  );
}

export default SignUp;