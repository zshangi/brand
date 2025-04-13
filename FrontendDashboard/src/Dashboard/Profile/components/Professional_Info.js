import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import AlertModal from '../../components/AlertModal'
import InputGroup from 'react-bootstrap/InputGroup';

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
        "maldives", "mali", "malta", "marshall islands", "mexico", "micronesia", "moldova",
        "monaco", "mongolia", "montenegro", "morocco", "mozambique", "myanmar", "namibia",
        "nauru", "nepal", "netherlands", "new zealand", "nicaragua", "niger", "nigeria",
        "norway", "oman", "pakistan", "palau", "panama", "papua new guinea", "paraguay", "peru",
        "philippines", "poland", "portugal", "qatar", "romania", "russia", "rwanda",
        "saint kitts and nevis", "saint lucia", "saint vincent and the grenadines", "samoa",
        "san marino", "sao tome and principe", "saudi arabia", "senegal", "serbia", "seychelles",
        "sierra leone", "singapore", "sint maarten", "slovakia", "slovenia", "solomon islands",
        "somalia", "south africa", "south korea", "south sudan", "spain", "sri lanka", "sudan",
        "suriname", "swaziland", "sweden", "switzerland", "syria", "tajikistan", "tanzania",
        "thailand", "timor-leste", "togo", "tonga", "trinidad and tobago", "tunisia", "turkey",
        "turkmenistan", "tuvalu", "uganda", "ukraine", "uk", "united arab emirates",
        "united states", "uruguay", "uzbekistan", "vanuatu", "vatican city", "venezuela",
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
    }, [userProfile]);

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
        if (!firstName || !lastName || !mobile || !education || !selectedCountry || !city || !jobPosition) {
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

                        <div className='flex  flex-col  items-center w-[100%] md:w-[1000px] float-left rtl:float-right space-y-[32px]'>

                         
                            <div className='flex w-[100%]'>

                                <div className='flex items-center w-[515px]'>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:firstName')}

                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className='w-[409px] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className={`p-2 w-[380px] h-[37px] float-left rtl:float-right ${(!firstName & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'} rounded-[8px]  focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={firstName}
                                            placeholder={'0XXX - XXX - XXXX'} // Placeholder format when mobile is empty
                                            onChange={(e) => setFirstName(e.target.value)}
                                        />

                                    </div>
                                </div>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left rtl:float-right w-[110px]'>{t('profile:lastName')} </span>
                                    <div className=' w-[409px] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className={`p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] ${(!lastName & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'} focus:outline-none   focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={lastName}
                                            placeholder={'0XX - XXX - XXXX'}
                                            onChange={(e) => setLastName(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className='flex w-[100%]'>

                                <div className='flex items-center w-[515px]'>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:mobile')}

                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className='w-[409px] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className={`p-2 w-[380px] h-[37px] float-left rtl:float-right ${(!mobile & setRed) ? 'bg-[#FAA0A0] placeholder-white' : 'bg-[#F5F4FF]'} rounded-[8px]  focus:outline-none  text-left  focus:ring-0 text-[12px] font-[300]`}
                                            defaultValue={mobile}
                                            placeholder={'0XXX - XXX - XXXX'} // Placeholder format when mobile is empty
                                            onChange={(e) => setMobile(e.target.value)}
                                        />

                                    </div>
                                </div>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left rtl:float-right w-[110px]'>{t('profile:workPhone')} </span>
                                    <div className=' w-[409px] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className='p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none text-left  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={workPhone}
                                            placeholder={'0XX - XXX - XXXX'}
                                            onChange={(e) => setWorkPhone(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className='flex w-[100%]'>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left rtl:float-right w-[110px]'>
                                        {t('profile:education')}
                                        <span className='text-[#8E54E9]'>*</span>
                                    </span>
                                    <div className=' w-[409px] items-center h-[37px] float-right rtl:float-left'>
                                        <Dropdown
                                            className='w-[380px] bg-[#F5F4FF] rounded-[8px] text-[13px] font-[500]'
                                            show={dropdownOpen}
                                            onToggle={() => setDropdownOpen(!dropdownOpen)}
                                        >
                                            <Dropdown.Toggle
                                                as={Button}
                                                variant="link"
                                                className="p-2 items-center w-[380px] bg-[#F5F4FF] rounded-[8px] text-[#7F8184] text-[12px] font-[300]"
                                            >
                                                <span className='float-left rtl:float-right'>
                                                    <span className='text-[#9da3ae]'>{education || t('profile:select')}</span>
                                                </span>
                                                <img
                                                    className='float-right rtl:float-left m-2'
                                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                                    src={dropdownOpen ? '/images/icons/arrow-up-purple.svg' : '/images/icons/arrow-down-purple.svg'}
                                                    alt="Toggle Dropdown"
                                                />
                                            </Dropdown.Toggle>

                                            <Dropdown.Menu className="flex flex-col w-[380px] h-[100px] bg-[#F5F4FF]  shadow-lg" style={{ display: !dropdownOpen && 'none' }}>
                                                {options.map((option) => (
                                                    <Dropdown.Item
                                                        key={option.value}
                                                        onClick={() => {
                                                            setEducation(option.label);  // Set selected job position
                                                            setDropdownOpen(false);        // Close dropdown
                                                        }}
                                                        className="p-2 bg-[#F5F4FF] space-x-2 text-[#4d4d4d]"
                                                    >
                                                        {option.label}
                                                    </Dropdown.Item>
                                                ))}
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </div>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left w-[110px]'>
                                        {t('profile:jobPosition')}
                                        <span className='text-[#8E54E9]'>*</span>

                                    </span>
                                    <div className=' w-[409px] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className='p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={jobPosition}
                                            placeholder={t('profile:jobPosition')}
                                            onChange={(e) => setJobPosition(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>


                            <div className='flex w-[100%]'>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left w-[110px]'>{t('profile:Organization')} </span>
                                    <div className=' w-[409px] items-center h-[37px] float-right rtl:float-left'>
                                        <Form.Control
                                            className='p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={organization}
                                            onChange={(e) => setOrganization(e.target.value)}
                                            placeholder={t('profile:Organization')}
                                        />
                                    </div>
                                </div>

                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left w-[110px]'>{t('profile:resume')}</span>
                                    <div className="custom-file-input space-x-2">
                                        <input
                                            type="file"
                                            ref={fileInputRefResume}
                                            className="hidden"
                                            onChange={handleFileChangeResume}
                                        />
                                        <div className="file-input-wrapper flex space-x-[5px] rtl:space-x-reverse">
                                            <div className="file-name text-[#ffffff]">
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


                            <div className='flex w-[100%]'>


                                <div className='flex items-center w-[515px] '>
                                    <span className='float-left w-[110px]'>{t('profile:country')}<span className='text-[#8E54E9]'>*</span> </span>
                                    <div className=' w-[380px] items-center h-[37px] float-right rtl:float-left'>

                                        <div className='flex  w-[100%]'>

                                            <Dropdown
                                                className="bg-[#F5F4FF] rounded-[8px]"
                                                show={dropdownCountryOpen}
                                                onToggle={() => setDropdownCountryOpen(!dropdownCountryOpen)}
                                            >
                                                <Dropdown.Toggle
                                                    as={Button}
                                                    variant="link"
                                                    className="w-[380px] h-[37px] bg-[#F5F4FF] rounded-[8px] flex justify-start items-center pl-[12px] pr-[12px] text-left rtl:text-right text-[#7F8184] text-[10px] font-[300]"
                                                >
                                                    <span className="text-[11px] w-[380px]">
                                                        {selectedCountry ? t(`country:${selectedCountry}`) : t("country", { ns: "profile" })}
                                                    </span>
                                                    <img
                                                        className="ltr:float-left rtl:float-right"
                                                        onClick={() => setDropdownCountryOpen(!dropdownCountryOpen)}

                                                        src={
                                                            dropdownCountryOpen
                                                                ? "/images/icons/arrow-up-purple.svg"
                                                                : "/images/icons/arrow-down-purple.svg"
                                                        }
                                                        alt="Toggle Dropdown"
                                                    />
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu className="w-[380px] h-[170px] bg-[#F5F4FF] overflow-y-scroll overflow-x-hidden p-[16px] shadow-lg">
                                                    <InputGroup className="mb-1 bg-[#DCD9FF] rounded-[8px]">
                                                        <FormControl
                                                            className="p-[8px] bg-[#DCD9FF] w-[350px] border-0 focus:outline-none placeholder-white rounded-[4px]"
                                                            placeholder={t("search", { ns: 'public' })}
                                                            value={searchTerm}
                                                            onChange={(e) => setSearchTerm(e.target.value)}
                                                        />
                                                    </InputGroup>

                                                    {filteredOptions.map((option) => (
                                                        <div key={option.value} className="flex items-center mb-4 ">
                                                            <Form.Check type="radio" className="flex items-center space-x-[8px] rtl:space-x-reverse">
                                                                <Form.Check.Input
                                                                    type="radio"
                                                                    name="countryRadio"
                                                                    id={option.value}
                                                                    value={option.value}
                                                                    checked={selectedCountry === option.value}
                                                                    onChange={handleRadioChange}
                                                                />
                                                                <Form.Check.Label htmlFor={option.value}>
                                                                    {option.label}
                                                                </Form.Check.Label>
                                                            </Form.Check>
                                                        </div>
                                                    ))}
                                                </Dropdown.Menu>
                                            </Dropdown>



                                        </div>

                                    </div>
                                </div>

                                <div className='flex items-center w-[515px] '>
                                    <div className='w-[100%]'>
                                        <div className='flex float-start items-center  w-[50%]'>
                                            <span className='float-left w-[110px]'>{t('profile:stateCity')}<span className='text-[#8E54E9]'>*</span> </span>
                                            <Form.Control
                                                className='p-2 w-[100px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                                defaultValue={city}
                                                placeholder={t('profile:stateCity')}
                                                onChange={(e) => setCity(e.target.value)}
                                            />
                                        </div>
                                        <div className='flex float-end items-center space-x-[24px] rtl:space-x-reverse justify-start  w-[50%]'>


                                            <span className='float-left'>{t('profile:postBox')}</span>
                                            <Form.Control
                                                className='p-2 w-[160px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                                defaultValue={postBox}
                                                placeholder={t('profile:postBox')}
                                                onChange={(e) => setPostBox(e.target.value)}
                                            />
                                        </div>

                                    </div>



                                </div>
                            </div>

                            <div className='flex w-[100%]'>

                                <div className='flex items-center w-[100%] '>
                                    <span className=' w-[110px]'>{t('profile:address')}</span>
                                    <div className=' w-[100%] items-center h-[37px] float-right'>
                                        <Form.Control
                                            className='p-2 w-[900px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                            defaultValue={address}
                                            placeholder={t('profile:address')}
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* 
                            <div className='flex items-center w-[515px] '>
                                <span className='float-left rtl:float-right w-[110px]'>{t('profile:postBox')}</span>
                                <div className=' w-[409px] items-center h-[37px] float-right'>
                                    <Form.Control
                                        className='p-2 w-[380px] h-[37px] float-left rtl:float-right bg-[#F5F4FF] rounded-[8px] focus:outline-none  focus:ring-0 text-[12px] font-[300]'
                                        defaultValue={postBox}
                                        onChange={(e) => setPostBox(e.target.value)}
                                    />
                                </div>
                            </div> */}
                            <div className='flex w-[100%] h-[100px]'>

                                <div className='flex items-start w-[100%] '>
                                    <span className='float-left w-[120px]'>{t('profile:professionalBio')} </span>
                                    <div className=' w-[100%] items-center h-[37px] '>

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


                            <div className=' w-[50%] float-left'>
                                <button onClick={handleEditUserProfile} className='float-left w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'>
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
