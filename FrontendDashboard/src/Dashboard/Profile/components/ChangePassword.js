import React, { useState, useEffect } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import { getUserDetailsAction, updateUserProfileAction, userLogoutAction } from '../../../actions/userActions'
import { useSelector, useDispatch } from 'react-redux'
import AlertModal from '../../components/AlertModal'
import { changePassword } from "../../../Services/authService"

const ChangePassword = (props) => {

    const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
    const dispatch = useDispatch()
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [setRed, setSetRed] = useState(false);
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false);

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));


    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [ModalChangePassword, setModalChangePassword] = useState(false)

    const validateFields = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            return false;
        }
        return true;
    };

    // useEffect(() => {
    //     if (userProfile?.user?.has_password) {
    //         console.log('has password')
    //     } else {
    //         console.log(userProfile)
    //     }
    // }, []);

    const handleSubmit = async () => {
        if (validateFields()) {

            if (newPassword !== confirmPassword) {
                setMessage(t('auth:passwordnotmatch'))
            }

            try {
                let email =userInfo.username
                const userData = await changePassword(email,currentPassword,newPassword,confirmPassword);
                console.log("User data after login:", userData);
                setIsAlertModalSubmit(true)



            } catch (err) {
                console.error("Login failed:", err.message);
            }

        } else {
            setIsAlertModalVisible(true);
            setSetRed(true)

        }
    }
    return (
        <>
            <div className='flex flex-col w-[665px] float-left space-y-[32px] text-[14px] font-[400]'>
                {message && (
                    <div className="text-red-500 w-full text-center text-sm mb-4">
                        {message}
                    </div>
                )}
                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[135px]'>{t('auth:passwordCurrent')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className={`w-[490px] h-[37px] float-left ${(!currentPassword & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'} 
            rounded-[8px] font-[500] p-2 focus:outline-none  focus:ring-0`} type="password"
                        placeholder={t('auth:password')} controlId="validationCustom01"
                        onChange={(e) => setCurrentPassword(e.target.value)}
                    />

                </div>


                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[140px]'>{t('auth:newpassword')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className={`w-[490px] h-[37px] float-left ${(!newPassword & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'}
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0`}
                        type="password" placeholder={t('auth:newpassword')}
                        onChange={(e) => setNewPassword(e.target.value)} />

                </div>

                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[140px]'>{t('auth:passwordConfirm')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className={`w-[490px] h-[37px] float-left ${(!confirmPassword & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'}
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0`} type="password"
                        placeholder={t('auth:passwordConfirm')}
                        onChange={(e) => setConfirmPassword(e.target.value)} />

                </div>
                <div className='flex justify-end space-x-[24px] rtl:space-x-reverse items-center w-[639px] '>
                    <button
                        className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'>
                        {t('public:cancel')}
                    </button>
                    <button
                        onClick={handleSubmit} className='w-[78px] h-[37px] bg-[#8E54E9]  rounded-[4px] text-[#FFF] text-[14px] font-[700] '>
                        {t('public:submit')}
                    </button>

                </div>

            </div>

            {ModalChangePassword ? (
                <>
                    <div className="justify-center my-[150px] flex overflow-x-hidden  fixed inset-0 z-50 outline-none focus:outline-none">
                        <div className="relative w-[444px] h-[342px]" >
                            {/*content*/}
                            <div className="border-0  shadow-lg relative flex flex-col justify-content-center w-full outline-none focus:outline-none rounded-[24px] p-[24px]" style={{ backgroundColor: '#F5F4FF', textAlign: 'center' }}>

                                {/* <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px] pt-[5px] '>
                                    <img onClick={() => setModalRedirectLogin(false)}
                                        src={'/images/icons/close-square.svg'} />
                                </div> */}

                                <div className="relative  flex flex-col justify-content-center items-center space-y-[20px]">
                                    <div className='flex justify-end rtl:justify-start w-full h-[20px]'>
                                        <img src={'/images/icons/close-square.svg'} onClick={() => setModalChangePassword(false)} />
                                    </div>
                                    <div className='w-full flex justify-center'>
                                        <img src="/images/icons/tick-square.svg" style={{ width: '32px', height: '32px' }} />

                                    </div>

                                    <span className="text-[16px] font-[900] text-[#4D4D4D]"></span>
                                    <div className='flex flex-col space-y-[1px]'>

                                        <span className="text-center text-[12px] font-[500]  " style={{ lineHeight: '30px' }}>
                                            {t('profile:changepasswordmodal')}
                                        </span>
                                    </div>

                                </div>






                            </div>
                        </div>
                    </div>
                    <div className="opacity-65 fixed inset-0 z-40 bg-black "></div>
                </>
            ) : null}


            {isAlertModalVisible && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsAlertModalVisible(false)} // Close modal handler
                />
            )}

{isAlertModalSubmit && (
                <AlertModal
                    title={t('auth:passwordChangeSuccessTitle')}
                    text={t('auth:passwordChangeSuccessText')}
                    onClick={() => setIsAlertModalSubmit(false)} // Close modal handler
                    icon={'/images/icons/tick-square.svg'}
                />
            )}
        </>
    )
}

export default ChangePassword
