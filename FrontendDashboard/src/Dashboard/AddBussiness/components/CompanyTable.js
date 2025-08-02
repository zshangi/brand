import React, { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Form } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import AlertModal from '../../../Dashboard/components/AlertModal'
import { formatToShamsi } from '../../../utils/numberUtils'

const CompanyTable = (props) => {
  const { t } = useTranslation(['public', 'addBusiness']);
  const { i18n } = useTranslation();

  const brands = props.brands;
  const setBrands = props.setBrands
  let navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDropdownOpenBrands, setIsDropdownOpenBrands] = useState(false);
  const [isDropdownOpenPercent, setIsDropdownOpenPercent] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState(t('addBusiness:showAll'));
  const [selectedBrand, setSelectedBrand] = useState(t('addBusiness:showAll'));
  const [selectedPercent, setSelectedPercent] = useState(t('addBusiness:showAll'));

  const [filteredBrands, setFilteredBrands] = useState([]);
  const [showEditBox, setShowEditBox] = useState(false)
  const [companyName, setCompanyName] = useState('')
  const [brandName, setBrandName] = useState('')
  const [idEdit, setIdEdit] = useState('')
  const [companyId, setCompanyId] = useState('')
  const [isAlertModalDelete, setIsAlertModalDelete] = useState(false)
  const [idDelete, setIdDelete] = useState()
  const [successDelete, setSuccessDelete] = useState(false)

  // Get unique company names, brand names, and percentages
  const uniqueCompanies = [...new Set(brands.map((item) => item.company.name))];
  const uniqueBrands = [...new Set(brands.map((item) => item.name))];
  const uniquePercent = [...new Set(brands.map((item) => item.percentComplete))];

  // Handle updates when brands prop changes
  useEffect(() => {
    setFilteredBrands(brands); // Set the filtered brands to the new brands
  }, [brands]);


  // Handle company selection from the dropdown
  const handleCompanySelect = (companyName) => {
    setSelectedCompany(companyName);
    setSelectedBrand(t('addBusiness:showAll'));
    setSelectedPercent(t('addBusiness:showAll'));
    setIsDropdownOpen(false);

    // Filter the brands based on the selected company name
    if (companyName === t('addBusiness:showAll')) {
      setFilteredBrands(brands); // Show all brands when "All" is selected
    } else {
      setFilteredBrands(brands.filter((item) => item.company.name === companyName));
    }
  };

  const uniqueIndustries = [
    ...new Set(
      brands.map((item) =>
        typeof item.industry === 'string' && item.industry.startsWith('[')
          ? JSON.parse(item.industry).join(', ')
          : item.industry
      )
    ),
  ];
  const [selectedIndustry, setSelectedIndustry] = useState(t('addBusiness:showAll'));
  const [isDropdownOpenIndustry, setIsDropdownOpenIndustry] = useState(false);

  const handleBrandSelect = (brandName) => {
    setSelectedBrand(brandName);
    setSelectedCompany(t('addBusiness:showAll'));
    setSelectedPercent(t('addBusiness:showAll'));
    setIsDropdownOpenBrands(false);

    // Filter the brands based on the selected brand name
    if (brandName === t('addBusiness:showAll')) {
      setFilteredBrands(brands); // Show all brands when "All" is selected
    } else {
      setFilteredBrands(brands.filter((item) => item.name === brandName));
    }
  };

  const handlePercentSelect = (percentName) => {
    setSelectedPercent(percentName);
    setSelectedBrand(t('addBusiness:showAll'));
    setSelectedCompany(t('addBusiness:showAll'));
    setIsDropdownOpenPercent(false);

    // Filter the brands based on the selected percent completion
    if (percentName === t('addBusiness:showAll')) {
      setFilteredBrands(brands); // Show all brands when "All" is selected
    } else {
      setFilteredBrands(brands.filter((item) => item.percentComplete === percentName));
    }
  };
  const handleNavigateBusinessForm = (id) => {
    navigate(`/add-business/${id}`);
  }
  const handleNavigateReprotData = (id) => {
    navigate(`/report-data-business/${id}`);
  }
  const handleEdit = (id) => {
    setShowEditBox(!showEditBox)
  }
  const handleEditSubmit = (id) => {
    const data = {
      company_name: companyName,
      brand_name: brandName,
      brand_id: idEdit,
      user_id: userInfo.id,
      company_id: companyId
    };

    axios.post('api/v1/brands/edit-brand-profile/', data)
      .then((response) => {
        setBrands(response.data);
        setShowEditBox(false)
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });

  }

  const handleDeleteBrand = async () => {
    setIsAlertModalDelete(false)
    try {
      await axios.delete(`/api/v1/brands/del/${idDelete}/`, {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });
      setBrands(brands.filter(brand => brand._id !== idDelete));
      setSuccessDelete(true)
    } catch (error) {
      console.error('There was an error deleting the brand!', error);
    }

  };

  const handleIndustrySelect = (industryName) => {
    setSelectedIndustry(industryName);
    setSelectedCompany(t('addBusiness:showAll'));
    setSelectedBrand(t('addBusiness:showAll'));
    setSelectedPercent(t('addBusiness:showAll'));
    setIsDropdownOpenIndustry(false);

    if (industryName === t('addBusiness:showAll')) {
      setFilteredBrands(brands);
    } else {
      setFilteredBrands(
        brands.filter((item) => {
          const industry = typeof item.industry === 'string' && item.industry.startsWith('[')
            ? JSON.parse(item.industry).join(', ')
            : item.industry;
          return industry === industryName;
        })
      );
    }
  };
  const dropdownContainerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
        setIsDropdownOpenBrands(false);
        setIsDropdownOpenPercent(false);
        setIsDropdownOpenIndustry(false);

      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const [isAlertModalEdit, setIsAlertModalEdit] = useState(false)
  return (
    <>
      {filteredBrands.length > 0 ? (
        <div className="flex flex-col w-full ">
          <div className="inline-block min-w-full">

            <div ref={dropdownContainerRef} className="sticky  ref={dropdownContainerRef}top-0 flex w-full justify-start items-center bg-[#DCD9FF] h-[50px] rounded-[8px] text-center text-[12px] font-[700] text-[#8e54e9]">
              {/* Dropdown for company */}

              <div
                className="relative flex  items-center w-[20%]  py-4 space-x-[8px] rtl:space-x-reverse cursor-pointer"
                onClick={() => {
                  setIsDropdownOpen(!isDropdownOpen);
                  setIsDropdownOpenBrands(false);
                  setIsDropdownOpenPercent(false);
                  setIsDropdownOpenIndustry(false)

                }}>
                <span className='px-[32px] '>{t('addBusiness:type')}</span>
                {/* <span className="text-[12px] font-[500]">{selectedCompany}</span> */}
                <img
                  src={'/images/icons/arrow-down-purple.svg'}
                  alt="dropdown arrow"
                  className="cursor-pointer"

                />
                {isDropdownOpen && (
                  <div className="absolute top-full ltr:left-[10px] rtl:right-[10px] w-[210px] border-0 mt-1 bg-[#F5F4FF] shadow-md rounded-md max-h-[200px] overflow-y-auto z-10">
                    <div
                      className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff] "
                      onClick={() => handleCompanySelect(t('addBusiness:showAll'))}
                    >
                      {t('addBusiness:showAll')}
                    </div>
                    {uniqueCompanies.map((companyName, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]  "
                        onClick={() => handleCompanySelect(companyName)}
                      >
                        {companyName}
                      </div>
                    ))}
                  </div>
                )}
              </div>



              <div className="relative  flex justify-center items-center w-[300px] px-6 py-4 space-x-[8px] rtl:space-x-reverse cursor-pointer"
                onClick={() => {
                  setIsDropdownOpenBrands(!isDropdownOpenBrands);
                  setIsDropdownOpen(false);
                  setIsDropdownOpenPercent(false);
                  setIsDropdownOpenIndustry(false)

                }}>
                <span>{t('addBusiness:BusinessUnitBrand')}</span>
                {/* <span className="text-[12px] font-[500]">{selectedBrand}</span> */}
                <img
                  src={'/images/icons/arrow-down-purple.svg'}
                  alt="dropdown arrow"
                  className="cursor-pointer"

                />
                {isDropdownOpenBrands && (
                  <div className="absolute top-full ltr:left-[10px] rtl:right-[10px] w-[210px] border-0 mt-1 bg-[#F5F4FF] shadow-md rounded-md max-h-[200px] overflow-y-auto z-10">
                    <div
                      className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]  "
                      onClick={() => handleBrandSelect(t('addBusiness:showAll'))}
                    >
                      {t('addBusiness:showAll')}
                    </div>
                    {uniqueBrands.map((brandName, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]  "
                        onClick={() => handleBrandSelect(brandName)}
                      >
                        {brandName}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative flex justify-center items-center w-[300px] px-6 py-4 space-x-[8px] rtl:space-x-reverse cursor-pointer"
                onClick={() => {
                  setIsDropdownOpenPercent(!isDropdownOpenPercent);
                  setIsDropdownOpen(false);
                  setIsDropdownOpenBrands(false);
                  setIsDropdownOpenIndustry(false)

                }}>
                <span>{t('addBusiness:status')}</span>
                {/* <span className="text-[12px] font-[500]">{selectedPercent}</span> */}
                <img
                  src={'/images/icons/arrow-down-purple.svg'}
                  alt="dropdown arrow"
                  className="cursor-pointer"
                />
                {isDropdownOpenPercent && (
                  <div className="absolute top-full ltr:left-[10px] rtl:right-[10px] w-[210px] border-0 mt-1 bg-[#F5F4FF] shadow-md rounded-md max-h-[200px] overflow-y-auto z-10">
                    <div
                      className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]  "
                      onClick={() => handlePercentSelect(t('addBusiness:showAll'))}
                    >
                      {t('addBusiness:showAll')}
                    </div>
                    {uniquePercent.map((percent, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]  "
                        onClick={() => handlePercentSelect(percent)}
                      >
                        {percent}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="relative flex justify-center items-center w-[300px] px-6 py-4 space-x-[8px] rtl:space-x-reverse cursor-pointer"
                onClick={() => {
                  setIsDropdownOpenIndustry(!isDropdownOpenIndustry);
                  setIsDropdownOpen(false);
                  setIsDropdownOpenBrands(false);
                  setIsDropdownOpenPercent(false);
                }}
              >
                <span>{t('addBusiness:Typeofbusiness')}</span>
                <img
                  src={'/images/icons/arrow-down-purple.svg'}
                  alt="dropdown arrow"
                  className="cursor-pointer"
                />
                {isDropdownOpenIndustry && (
                  <div className="absolute top-full ltr:left-[10px] rtl:right-[10px] w-[210px] border-0 mt-1 bg-[#F5F4FF] shadow-md rounded-md max-h-[200px] overflow-y-auto z-10">
                    <div
                      className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]"
                      onClick={() => handleIndustrySelect(t('addBusiness:showAll'))}
                    >
                      {t('addBusiness:showAll')}
                    </div>
                    {uniqueIndustries.map((industry, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 cursor-pointer hover:bg-[#dcd9ff]"
                        onClick={() => handleIndustrySelect(industry)}
                      >
                        {industry}
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            <div className="flex flex-col justify-start items-center  overflow-x-hidden p-[20px]">
              {filteredBrands.map((item, index) => {
                const colors = ['#75AAFF', '#FFC701', '#8E54E9', '#26A69A'];
                const color = colors[index % colors.length];

                return (
                  <>

                    <React.Fragment key={index}>
                      <div className="flex w-full justify-start items-center h-[60px]  text-left  cursor-pointer">
                        <div
                          onClick={() => item.percentComplete == 100 ? handleNavigateReprotData(item._id) : handleNavigateBusinessForm(item._id)}
                          className={`flex flex-col justify-center items-start text-left w-[300px] h-[40px] px-6 py-4 rounded-[3px] ltr:border-l-[5px] rtl:border-r-[5px]`}
                          style={i18n.language === 'en' ? { borderLeftColor: color } : { borderRightColor: color }}
                        >
                          <span className=' '>{item.company.name}</span>

                          {i18n.language === 'en' ?
                            <span className="text-[11px] font-[500]">{format(new Date(item.company.createdAt), 'dd MMM. yyyy')}</span>

                            :
                            <span className="text-[11px] font-[500]">{formatToShamsi(item.company.createdAt)}</span>

                          }
                        </div>

                        <div onClick={() => handleNavigateBusinessForm(item._id)} className="flex justify-center items-center w-[300px] px-6 py-4 cursor-pointer">
                          <div className="flex flex-col items-center  ">
                            <span>{item.name}</span>
                          </div>
                        </div>

                        <div onClick={() => handleNavigateBusinessForm(item._id)} className="flex justify-center items-center w-[300px] px-6 py-4">
                          <div className="flex flex-col text-center">
                            <span className=' '>{item.percentComplete}%</span>
                            <span className="text-[11px] font-[500]">
                              {item.percentComplete === 100 &&
                                <span>{t('public:completed')}</span>
                              }
                              {item.percentComplete === 0 &&
                                <span>{t('public:notStart')}</span>
                              }
                              {item.percentComplete > 0 && item.percentComplete < 100 &&
                                <span>{t('public:pending')}</span>
                              }

                            </span>
                          </div>
                        </div>

                        <div className="flex justify-center w-[300px] px-6 py-4">
                          {typeof item.industry === 'string' && item.industry.startsWith('[')
                            ? JSON.parse(item.industry).join(', ')
                            : item.industry
                          }
                        </div>

                        <div className="flex justify-end w-[200px] px-6 py-4 space-x-4 rtl:space-x-reverse">
                          <img
                            src={'/images/icons/edit.svg'}
                            alt="edit icon"
                            className="cursor-pointer"
                            onClick={() => {
                              setBrandName(item.name);
                              setCompanyName(item.company.name);
                              setIdEdit(item._id);
                              setCompanyId(item.company._id)
                              setShowEditBox((prev) => (prev === item._id ? null : item._id)); // Toggle visibility per row
                            }}
                          />
                          <img onClick={() => [setIdDelete(item._id), setIsAlertModalDelete(true)]} src={'/images/icons/trash.svg'} alt="trash icon" />
                        </div>
                      </div>





                      {/* Conditionally render the edit box below the current row */}
                      <div
                        className={`transition-all duration-500 ease-in-out overflow-hidden ${showEditBox === item._id ? 'opacity-100 max-h-[500px] scale-100' : 'opacity-0 max-h-0 scale-95  mb-50px] pointer-events-none'
                          } flex w-full items-center text-[13px] p-[16px] space-x-[28px] rtl:space-x-reverse font-[500] text-[#4d4d4d] rounded-[10px] bg-[#F5F4FF]`}
                      >
                        <div className='flex items-center w-[400px] space-x-[14px] rtl:space-x-reverse'>
                          <div className='flex space-x-[4px] rtl:space-x-reverse'>
                            <span>{t('addBusiness:OrganizationCompanyForm')}</span>
                            <span className='text-[#8E54E9]'>*</span>
                          </div>
                          <Form.Control
                            className="flex justify-center items-center p-2 w-[269px] h-[37px] bg-[#FFF] rounded-[8px] focus:outline-none focus:ring-0 text-[13px] font-[300] custom-placeholder"
                            placeholder={t('addBusiness:OrganizationCompanyFormplaceholder')}
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                          />
                        </div>

                        <div className='flex justify-center items-center w-[400px] space-x-[14px] rtl:space-x-reverse'>
                          <div className='flex space-x-[4px] rtl:space-x-reverse'>
                            <span>{t('addBusiness:BusinessUnitBrandForm')}</span>
                            <span className='text-[#8E54E9]'>*</span>
                          </div>
                          <Form.Control
                            className="flex justify-center items-center p-2 w-[269px] h-[37px] bg-[#fff] rounded-[8px] focus:outline-none focus:ring-0 text-[13px] font-[300] custom-placeholder"
                            placeholder={t('addBusiness:BusinessUnitBrandFormplaceholder')}
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                          />
                        </div>

                        <div className='flex w-[calc(100%-800px)] justify-end space-x-[14px] rtl:space-x-reverse'>
                          <button onClick={() => setShowEditBox(null)} className='w-[78px] h-[37px] text-[#8E54E9] border border-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                            {t('cancel')}
                          </button>
                          <button onClick={() => handleEditSubmit(idEdit)} className='w-[78px] h-[37px] text-[#FFF] bg-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                            {t('submit')}
                          </button>

                        </div>
                      </div>

                    </React.Fragment>
                    {isAlertModalEdit && (
                      <AlertModal
                        title={t('addBusiness:modalEditBusinessTitle')}
                        text={t('addBusiness:modalEditBusinessText')}
                        onClick={() => setIsAlertModalEdit(false)} // Close modal handler
                        icon={'/images/icons/danger.svg'}
                        cancleButton={true}
                        submitButton={`/add-business/${item._id}`}

                      />
                    )
                    }


                  </>
                );
              })}
            </div>


          </div>
        </div>
      ) : (
        <div></div>
      )}

      {isAlertModalDelete && (
        <>
          <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
            <div className="relative w-[445px] h-[344px] " >
              <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[14px] pl-[14px] text-center space-y-[16px]">



                  <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                    <img src={'/images/icons/danger.svg'} className='w-[32px] h-auto' />


                    <span className='text-[18px] font-[700]'>
                      {t('public:confirmDelete')}
                    </span>
                    <span className='text-[13px] font-[500]'>
                      {t('addBusiness:deleteBrand')}
                    </span>
                    <div className='flex justify-center w-[100%] space-x-[16px] rtl:space-x-reverse'>
                      <button
                        className='w-[78px] h-[37px] border border-[#8E54E9] rounded-[4px] text-[#8E54E9] text-[14px] font-[700]'
                        onClick={() => setIsAlertModalDelete(false)}>
                        {t('public:cancel')}
                      </button>
                      <button
                        className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
                        onClick={handleDeleteBrand}>
                        {t('public:confirm')}
                      </button>

                    </div>

                  </div>







                </div>

              </div>
            </div>
          </div>
          <div className="opacity-60 fixed inset-0 z-40 bg-black "></div>

        </>
      )}

              {successDelete && (
                                    <AlertModal
                                        title={t('public:delete_modal_title')}
                                        text={t('public:delete_modal_text')}
                                        onClick={() => 
                                            setSuccessDelete(false) // Close modal
                                                        // Redirect immediately
                                        } icon={'/images/icons/tick-square.svg'}

                                    />
                                )}

      {/* ******************************************************************************* */}





    </>
  );
};

export default CompanyTable;
