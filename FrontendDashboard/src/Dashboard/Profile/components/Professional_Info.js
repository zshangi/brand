import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal'
import InputGroup from 'react-bootstrap/InputGroup';
import DropDownComponent from '../../../components/DropDown';
const Professional_Info = (props) => {
    const { t, i18n } = useTranslation(['public', 'profile', 'country']);
    const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
    const [setRed, setSetRed] = useState(false);

    const userProfile = props.userProfile
    const setUserProfile = props.setUserProfile
    const brands = props.brands
    const userId = props.userId
    const Submitdata = props.Submitdata
    const setSubmitdata = props.setSubmitdata

    const [confirm, setConfirm] = useState(false)
    const [error, setError] = useState(false)
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [mobile, setMobile] = useState('');
    const [workPhone, setWorkPhone] = useState('');
    const [jobPosition, setJobPosition] = useState('')
    const [education, setEducation] = useState('')
    const [organization, setOrganization] = useState('')
    const [resume, setResume] = useState('')
    const [country, setCountry] = useState('')
    const [city, setCity] = useState('')
    const [postBox, setPostBox] = useState('')
    const [address, setAddress] = useState('')
    const [professionalBio, setProfessionalBio] = useState('')



    const [selectedEducation, setSelectedEducation] = useState(t('profile:select')); // Track selected option
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const options = [
        { label: t('profile:dr'), value: 'dr' },
        { label: t('profile:DBA'), value: 'DBA' },
        { label: t('profile:master'), value: 'master' },
        { label: t('profile:MBA'), value: 'MBA' },
        { label: t('profile:bachelor'), value: 'bachelor' },
        { label: t('profile:associate'), value: 'associate' },
        { label: t('profile:diploma'), value: 'diploma' },
        { label: t('profile:underDiploma'), value: 'underDiploma' },

    ];

    const [dropdownCountryOpen, setDropdownCountryOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCountry, setSelectedCountry] = useState('');
    const dropdownCountryRef = useRef(null);

    const countryKeys = [
        "iran", "iraq", "italy", "jamaica", "japan", "jordan", "kazakhstan", "kenya",
        "korea", "kosovo", "kuwait", "kyrgyzstan", "laos", "latvia", "lebanon", "liberia",
        "libya", "lithuania", "luxembourg", "macedonia", "madagascar", "malawi", "malaysia",
        "maldives", "mali", "malta", "mexico", "micronesia", "moldova",
        "monaco", "mongolia", "montenegro", "morocco", "mozambique", "myanmar", "namibia",
        "nauru", "nepal", "netherlands", "newzealand", "nicaragua", "niger", "nigeria",
        "norway", "oman", "pakistan", "palau", "panama", "papua new guinea", "paraguay", "peru",
        "philippines", "poland", "portugal", "qatar", "romania", "russia", "rwanda",
        "saint kitts and nevis", "saint lucia", "saudiarabia", "senegal", "serbia", "seychelles",
        "sierra leone", "singapore", "sint maarten", "slovakia", "slovenia", "solomonislands",
        "somalia", "southafrica", "southkorea", "southsudan", "spain", "sudan",
        "suriname", "swaziland", "sweden", "switzerland", "syria", "tajikistan", "tanzania",
        "thailand", "timor-leste", "togo", "tonga", "trinidad and tobago", "tunisia", "turkey",
        "turkmenistan", "tuvalu", "uganda", "ukraine", "uk", "unitedarabemirates",
        "unitedstates", "uruguay", "uzbekistan", "vanuatu", "venezuela",
        "vietnam", "yemen", "zambia", "zimbabwe", "north macedonia", "cambodia"
    ];
    const filteredOptions = countryKeys
        .filter((key) =>
            t(`country:${key}`).toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map((key) => ({
            value: key,
            label: t(`country:${key}`),
        }));

    const handleRadioChange = (e) => {
        setSelectedCountry(e.target.value);
        setDropdownCountryOpen(false);
    };



    useEffect(() => {
        const timer = setTimeout(() => {
            if (userProfile) {

                setFirstName(userProfile?.firstName)
                setLastName(userProfile?.lastName)
                setMobile(userProfile?.Mobile)
                setWorkPhone(userProfile?.workPhone)
                setJobPosition(userProfile?.jobPosition)
                setOrganization(userProfile?.organization)
                setResume(userProfile?.resume)
                setSelectedCountry(userProfile?.country)
                setCity(userProfile?.city)
                setAddress(userProfile?.address)
                setProfessionalBio(userProfile?.professionalBio)
                setPostBox(userProfile?.postBox)
                setEducation(userProfile?.education)

            }
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    // upload resume
    const fileInputRefResume = useRef(null);
    const [fileNameResume, setFileNameResume] = useState('');

    const handleButtonResumeClick = () => {
        fileInputRefResume.current.click();
    };
    const handleFileChangeResume = (e) => {

        let value = e.target.value;
        let file = e.target.files[0];

        let fr = new FileReader()

        fr.onload = function () {
            let content = "data:" + file.type + ";base64, " + btoa(fr.result)

            console.log(content)
            setFileNameResume(file.name);
            setResume(content);
        }
        fr.readAsBinaryString(file)

    };
    const validateFields = () => {
        if (!firstName || !lastName || !mobile || !education || !selectedCountry || !city || !jobPosition || !address) {
            return false;
        }
        return true;
    };
    // Send data to userProfile
    const handleEditUserProfile = () => {
        setSetRed(false)
        if (validateFields()) {
            const data = {
                'firstName': firstName,
                'lastName': lastName,
                'Mobile': mobile,
                'education': education,
                'workPhone': workPhone,
                'jobPosition': jobPosition,
                'organization': organization,
                'resume': resume,
                'country': selectedCountry,
                'city': city,
                'address': address,
                'postBox': postBox,
                'professionalBio': professionalBio,

            }
            console.log(data)

            axios.post(`/api/v1/userProfile/userprofile-edit/${userId}/`, data)
                .then(response => {
                    setUserProfile(response.data)
                    setSubmitdata(true)
                })
                .catch(error => {
                    console.error('Error marking guide as shown:', error);
                });
        } else {
            setIsAlertModalVisible(true);
            setSetRed(true)

        }
    }


    return (

        <>

            <div className={`flex flex-col text-[14px] text-[#4d4d4d] p-[16px] font-[400]  h-[90vh] `}>
                <div className='mb-[32px]'>
                    <span className='font-[700]'>
                        {t('profile:professionalInformation')}
                    </span>
                </div>
                <div className='flex justify-center  xs:w-[100%]'>
                    <div className=' flex w-full h-[100%]   mb-[167px]'>

                        <div className='flex  flex-col  items-center w-[100%] md:w-[1000px]  space-y-[32px]'>


                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>

                                <div className='flex flex-col md:flex-row items-center w-[50%]'>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:firstName')}

                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className={`p-2 w-[100%] h-[37px] float-left rtl:float-right ${(!firstName & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} rounded-[8px]  focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={firstName}
                                            placeholder={t('profile:firstName')}
                                            onChange={(e) => setFirstName(e.target.value)}
                                        />

                                    </div>
                                </div>

                                <div className='flex items-center w-[50%]  '>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:lastName')}

                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className={`p-2  w-[100%]  h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] ${(!lastName & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={lastName}
                                            placeholder={t('profile:lastName')}
                                            onChange={(e) => setLastName(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>

                                <div className='flex items-center w-[50%]'>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:mobile')}

                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className={`p-2  w-[100%] h-[37px] float-left rtl:float-right ${(!mobile & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} rounded-[8px]  focus:outline-none  text-left  focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={mobile}
                                            placeholder={'0XXX - XXX - XXXX'} // Placeholder format when mobile is empty
                                            onChange={(e) => setMobile(e.target.value)}
                                        />

                                    </div>
                                </div>

                                <div className='flex items-center w-[50%] '>
                                    <span className='float-left rtl:float-right w-[110px]'>{t('profile:workPhone')} </span>
                                    <div className='  w-[calc(100%-110px)] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className='p-2  w-[100%] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none text-left  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={workPhone}
                                            placeholder={'0XX - XXX - XXXX'}
                                            onChange={(e) => setWorkPhone(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>

                                <div className='flex items-center w-[50%] '>
                                    <span className='float-left rtl:float-right w-[110px]'>
                                        {t('profile:education')}
                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className='  w-[calc(100%-110px)]  items-center h-[37px] float-right rtl:float-left'>
                                        <DropDownComponent
                                            field={education}
                                            setField={setEducation}
                                            list={options}
                                            dropdownOpen={dropdownOpen}
                                            setDropdownOpen={setDropdownOpen}
                                            setRed={setRed}
                                            searchable={false}
                                        />

                                    </div>
                                </div>

                                <div className='flex items-center w-[50%] '>
                                    <span className='flex text-start w-[110px]'>
                                        {t('profile:jobPosition')}
                                        <span className='text-[#8E54E9]'>*</span>

                                    </span>
                                    <div className='  w-[calc(100%-110px)] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className={`p-2 w-[100%] h-[37px] float-left rtl:float-right ${(!jobPosition & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={jobPosition}
                                            placeholder={t('profile:jobPosition')}
                                            onChange={(e) => setJobPosition(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>


                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>

                                <div className='flex items-center w-[50%] '>
                                    <span className='float-left w-[110px]'>{t('profile:Organization')} </span>
                                    <div className='  w-[calc(100%-110px)] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className='p-2 w-[100%] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={organization}
                                            onChange={(e) => setOrganization(e.target.value)}
                                            placeholder={t('profile:Organization')}
                                        />
                                    </div>
                                </div>

                                <div className='flex items-center w-[50%] '>
                                    <span className='float-left w-[110px]'>{t('profile:resume')}</span>
                                    <div className="w-[calc(100%-110px)] custom-file-input space-x-2">
                                        <input
                                            type="file"
                                            ref={fileInputRefResume}
                                            className="hidden"
                                            onChange={handleFileChangeResume}
                                        />
                                        <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                                            <div className="file-name text-[#ffffff] ">
                                                <span className='text-[#9da3ae]'>{fileNameResume || t('addBusiness:q7placeholder')}</span>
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


                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>


                                <div className='flex items-center w-[50%] '>
                                    <span className='float-left w-[110px]'>{t('profile:country')}<span className='text-[#8E54E9]'>*</span> </span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] float-right rtl:float-left'>

                                        <div className='flex  w-[100%]'>


                                            <DropDownComponent
                                                field={selectedCountry}
                                                setField={setSelectedCountry}
                                                list={filteredOptions}
                                                dropdownOpen={dropdownCountryOpen}
                                                setDropdownOpen={setDropdownCountryOpen}
                                                setRed={setRed}
                                                searchable={true}
                                            />




                                        </div>

                                    </div>
                                </div>

                                <div className='flex items-center w-[50%] '>
                                    <div className='w-[100%]'>
                                        <div className='flex float-start items-center  w-[50%]'>
                                            <span className='float-left w-[110px]'>{t('profile:stateCity')}<span className='text-[#8E54E9]'>*</span> </span>
                                            <Form.Control
                                                className={`p-2 w-[calc(100%-110px)] h-[37px] float-left rtl:float-right ${(!city & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]`}
                                                defaultValue={city}
                                                placeholder={t('profile:stateCity')}
                                                onChange={(e) => setCity(e.target.value)}
                                            />
                                        </div>
                                        <div className='flex float-end items-center space-x-[50px] rtl:space-x-reverse justify-start  w-[50%] '>


                                            <span className='flex  text-end justify-end w-[110px] '>{t('profile:postBox')}</span>
                                            <Form.Control
                                                className='p-2 w-[calc(100%-110px)] h-[37px] float-end bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                                defaultValue={postBox}
                                                placeholder={t('profile:postBox')}
                                                onChange={(e) => setPostBox(e.target.value)}
                                            />
                                        </div>

                                    </div>



                                </div>
                            </div>

                            <div className='flex flex-col md:flex-row md:space-x-[50px] md:rtl:space-x-reverse  w-[100%]'>

                                <div className='flex items-center w-[100%] '>
                                    <span className=' w-[110px]'>{t('profile:address')}</span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className={`p-2 w-[100%] h-[37px] float-left rtl:float-right ${(!address & setRed) ? 'border border-1 border-[#ff0101] bg-[#f4f5ff]' : 'bg-[#F5F4FF]'} rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={address}
                                            placeholder={t('profile:address')}
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* 
                            <div className='flex items-center w-[50%] '>
                                <span className='float-left rtl:float-right w-[110px]'>{t('profile:postBox')}</span>
                                <div className='  w-[calc(100%-110px)]items-center h-[37px] float-right'>
                                    <Form.Control
                                        className='p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                        defaultValue={postBox}
                                        onChange={(e) => setPostBox(e.target.value)}
                                    />
                                </div>
                            </div> */}
                            <div className='flex w-[100%] h-[100px]'>

                                <div className='flex items-start w-[100%] '>
                                    <span className='float-left w-[110px]'>{t('profile:professionalBio')} </span>
                                    <div className=' w-[calc(100%-110px)] items-center h-[37px] '>

                                        <Form.Control
                                            as="textarea"
                                            value={professionalBio}
                                            onChange={(e) => setProfessionalBio(e.target.value)}

                                            className='flex p-2 w-[900px] h-[97px] text-start float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none focus:ring-0 text-[12px] font-[300]'
                                            style={{ paddingTop: '8px', paddingLeft: '8px' }}
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className=' w-[100%]  '>
                                <button onClick={handleEditUserProfile} className='w-[78px] float-end h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
                                    {t('public:submit')}
                                </button>
                            </div>


                        </div>



                    </div>
                </div>
            </div>

            {/* Modal sent data */}
            {
                Submitdata ? (
                    <>
                        <div className={`flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D] ${Submitdata && 'blur-none'}`}>
                            <div className="relative w-[445px] h-[344px] " >
                                <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                                    <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[24px] pl-[24px] text-center space-y-[16px]">

                                        <div className='flex ltr:justify-end rtl:justify-start w-full h-[20px]'>
                                            <img onClick={() => setSubmitdata(false)} src={'/images/icons/close-square.svg'} />
                                        </div>

                                        <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                                            <img src={'/images/icons/tick-square.svg'} className='w-[32px] h-auto' />
                                            <span className='text-[18px] font-[700]'>
                                                {t('public:confirmData')}
                                            </span>
                                            <span className='text-[14px] font-[500]'>
                                                {t('public:thanksSubmitDataProfile')}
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

        </>



    )
}

export default Professional_Info
