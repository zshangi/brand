import React, { useState, useEffect } from 'react'
import Form from 'react-bootstrap/Form';
import { useTranslation } from 'react-i18next';
import { getUserDetailsAction, updateUserProfileAction, userLogoutAction } from '../../../actions/userActions'
import { useSelector, useDispatch } from 'react-redux'

const ChangePassword = (props) => {

    const { t, i18n } = useTranslation(['public', 'profile', 'auth']);
    const dispatch = useDispatch()

    const userLogin = useSelector(state => state.userLogin)
    const { userInfo } = userLogin
    console.log(userInfo)
    const userProfile = props.userProfile
    const setUserProfile = props.setUserProfile

    const [password, setPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [ModalChangePassword, setModalChangePassword] = useState(false)

    useEffect(() => {
        if (userProfile?.user?.has_password) {
            console.log('has password')
        } else {
            console.log(userProfile)
        }
    }, [userProfile]);

    const handleSubmit = async () => {
        if (newPassword !== confirmPassword) {
            setMessage(t('auth:passwordnotmatch'))
        }

        try {
            const response = dispatch(updateUserProfileAction({
                'id': userInfo.id,
                'password': password,
                'newPassword': newPassword,
                'confirmPassword': confirmPassword
            }))
            if (response.data.detail === 'Current password is incorrect.') {
                setMessage(t('auth:Currentpasswordisincorrect'))
            } else {
                setModalChangePassword(true)
            }


        } catch (error) {
            if (error.response && error.response.data.detail === 'Current password is incorrect.') {
                setMessage(t('auth:Currentpasswordisincorrect')); // Use translation key here
            } else {
                setMessage(t('auth:Currentpasswordisincorrect')); // Fallback for other errors
            }
        }
    }
    return (
        <>
            <div className='flex flex-col w-[665px] float-left space-y-[32px] text-[14px] font-[400]'>
                {message && (
                    <div className="text-red-500 text-sm mb-4">
                        {message}
                    </div>
                )}
                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[135px]'>{t('auth:passwordCurrent')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF] 
            rounded-[8px] font-[500] p-2 focus:outline-none  focus:ring-0' type="password"
                        placeholder={t('auth:password')} controlId="validationCustom01"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                </div>


                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[140px]'>{t('auth:newpassword')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF] 
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0'
                        type="password" placeholder={t('auth:newpassword')}
                        onChange={(e) => setNewPassword(e.target.value)} />

                </div>

                <div className='flex items-center w-full space-x-[16px]'>
                    <span className='w-[140px]'>{t('auth:passwordConfirm')}<span className='text-[#8E54E9] pl-[4px]'>*</span> </span>
                    <Form.Control className='w-[490px] h-[37px] float-left bg-[#F5F4FF]
            rounded-[8px] font-[300] text-[12px] p-2 focus:outline-none  focus:ring-0' type="password"
                        placeholder={t('auth:passwordConfirm')}
                        onChange={(e) => setConfirmPassword(e.target.value)} />

                </div>
                <div className='flex justify-end space-x-[24px] rtl:space-x-reverse items-center w-[639px] '>

                    <button
                        onClick={handleSubmit} className='w-[78px] h-[37px] bg-[#8E54E9]  rounded-[4px] text-[#FFF] text-[14px] font-[700] '>
                        {t('public:submit')}
                    </button>
                    <button
                        className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'>
                        {t('public:cancel')}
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

        </>
    )
}

export default ChangePassword
