import React, { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { formatToShamsi } from '../../../utils/numberUtils';
import { Form } from 'react-bootstrap';
import { formatNumber } from '../../../utils/numberUtils';
import AlertModal from '../../../Dashboard/components/AlertModal'




const DataSeries = (props) => {
  const { t } = useTranslation(['public', 'analysis']);
  const { i18n } = useTranslation();

  const dataseries = props.dataseries || [];
  const setDataseries = props.setDataseries;
  const selectedBrand = props.selectedBrand;
  const [isAlertModalDelete, setIsAlertModalDelete] = useState(false)
  const [idDelete, setIdDelete] = useState()
  const [selectedRows, setSelectedRows] = useState([]);
  const [isAlertModalChooseDataseries, setIsAlertModalChooseDataseries] = useState(false)

  const [filters, setFilters] = useState({
    name: '',
    brand: '',
    status: '',
  });
  const [editingRow, setEditingRow] = useState(null);
  const [editedRow, setEditedRow] = useState({});
  const [editingRowOpen, setEditingRowOpen] = useState(false);

  const dropdownRef = useRef(null);



  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [filteredTypes, setFilteredTypes] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [filteredRows, setFilteredRows] = useState(dataseries);

  const handleRowSelection = (id) => {
    setSelectedRows((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((itemId) => itemId !== id)
        : [...prevSelected, id]
    );
  };
  // Update the filtered types for the dropdown
  useEffect(() => {
    const types = [...new Set(dataseries.map((item) => item.name))]; // Get unique types
    setFilteredTypes(types.filter((type) => type?.toLowerCase().includes(filters.name?.toLowerCase())));
  }, [filters.name, dataseries]);

  // Filter rows based on the selected type or input value
  useEffect(() => {
    if (!selectedType) {
      setFilteredRows(dataseries); // Reset to all rows when no filter is applied
    } else {
      setFilteredRows(dataseries.filter((item) => item.name?.toLowerCase().includes(selectedType?.toLowerCase())));
    }
  }, [selectedType, dataseries]);

  const handleInputChange = (e) => {
    setFilters({ name: e.target.value });
    setSelectedType(''); // Clear selected type when typing
  };

  const handleSelectType = (type) => {
    setSelectedType(type);
    setFilters({ name: type });
    setDropdownVisible(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);



  const handle_report_request = (id) => {
    const data = { id: id, selectedBrand };
    axios
      .post('api/v1/analysis/data-series/active-report-request/', data)
      .then((response) => {
        setDataseries(response.data);
      })
      .catch((error) => {
        console.error('Error creating DataSeries:', error);
      });
  };

  const handleFilterChange = (key, value) => {
    setFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
  };

  const handleEdit = (row) => {
    setEditingRow(row._id);
    setEditedRow(row);
    setEditingRowOpen(!setEditingRowOpen)
  };


  const handleSave = () => {
    // Call API to save edited row
    axios
      .post('api/v1/analysis/data-series/update/', editedRow)
      .then((response) => {
        const updatedData = dataseries.map((item) =>
          item._id === editedRow._id ? editedRow : item
        );
        setDataseries(updatedData);
        setEditingRow(null);
        setEditingRowOpen(false)
      })
      .catch((error) => {
        console.error('Error saving row:', error);
      });
  };


  const handleDel = async () => {
    setIsAlertModalDelete(false)
    try {
      await axios.delete(`/api/v1/analysis/data-series/del/${idDelete}/`)
      setDataseries(dataseries.filter(brand => brand._id !== idDelete));
    } catch (error) {
      console.error('There was an error deleting the brand!', error);
    }

  };

  const filteredData = dataseries.filter((item) => {
    const matchesName = item?.name?.toLowerCase().includes(filters.name?.toLowerCase());
    const matchesBrand = item?.brandprofile?.name
      ?.toLowerCase()
      .includes(filters.brand?.toLowerCase());
    const matchesStatus = item?.percentComplete?.toString().includes(filters.status);


    return matchesName && matchesBrand && matchesStatus;
  });

  const getUniqueOptions = (key) => {
    return [...new Set(dataseries.map((item) => item?.[key]).filter(Boolean))];
  };
  const handleBulkReportRequest = () => {
    const requests = selectedRows.map((id) =>
      axios.post('api/v1/analysis/data-series/active-report-request/', { id, selectedBrand })
    );

    Promise.all(requests)
      .then(() => {
        // Optionally, reload the data
        axios.get(`/api/v1/analysis/data-series/by-brand/${selectedBrand}/`)
          .then((res) => setDataseries(res.data));
        setSelectedRows([]);
      })
      .catch((error) => {
        console.error('Bulk report request error:', error);
      });
  };

  return (
    <>
      <div className="flex flex-col w-full h-full    text-[#4d4d4d]">
        <div className="inline-block min-w-full">
          <div className="sticky top-0 flex w-full justify-start items-center bg-[#DCD9FF] h-[40px] rounded-[8px] text-center text-[12px] font-[700] text-[#4d4d4d] z-10">

            {/* Search and Dropdown for Type */}
            <div ref={dropdownRef} className="flex flex-col items-start w-[250px] px-6 py-2 ">
              <div className="flex w-full justify-center items-center relative">
                <input
                  type="text"
                  value={filters.name}
                  onChange={handleInputChange}
                  className={`relative text-[#DCD9FF]  float-start text-[12px] rounded  text-center h-[30px] w-[250px] focus:outline-none ${dropdownVisible ? 'bg-white' : 'bg-[#f5f4ff]'} focus:ring-0 placeholder:text-[#8e54e9]`}
                  placeholder={t('analysis:type')}
                  onFocus={() => setDropdownVisible(true)}
                />



                <img
                  src="/images/icons/arrow-down-purple.svg"
                  alt="dropdown icon"
                  className="cursor-pointer m-2"
                  onClick={() => setDropdownVisible((prev) => !prev)}
                />
              </div>


              {/* Dropdown List */}
              {dropdownVisible && (
                <div className="absolute top-full ltr:left-[2px] rtl:right-[2px] w-[230px] border-0 mt-1 bg-[#F5F4FF] shadow-md rounded-md max-h-[200px] overflow-y-auto z-10">
                  {dataseries.map((item) => (
                    <div
                      key={item.name}
                      className="px-4 py-2 hover:bg-[#dcd9ff] cursor-pointer font-[500]"
                      onClick={() => handleSelectType(item.name)}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
            </div>



            {/* Filter by Status */}
            <div className="flex flex-col justify-center items-center w-[300px] text-center ">
              <span>{t('analysis:status')}</span>

            </div>

            <div className='flex w-[calc(100%-550px)] justify-end  '>
                <div className="flex items-center px-6 py-2">
                  <button
                    onClick={selectedRows.length > 0 ? handleBulkReportRequest : () => setIsAlertModalChooseDataseries(true)}
                    className=" text-[#8e54e9] px-4 py-2 rounded text-sm font-medium"
                  >
                    {t('analysis:ReportRequest')} ({formatNumber(selectedRows.length,i18n.language)})
                  </button>
                </div>
             
            </div>

          </div>

          <div className="flex flex-col  px-[20px] scrollbar-track-[#fff] overflow-x-hidden">
            {filteredRows.map((item, index) => (
              <React.Fragment key={index}>



                <div key={index} className={`flex w-full justify-start items-center h-[40px] my-5 text-left ltr:border-l-[3px] rtl:border-r-[3px] rounded-[2px] ${index === 0 ? 'ltr:border-l-[#75AAFF] rtl:border-r-[#75AAFF]' : index === 1 ? 'ltr:border-l-[#FFC701] rtl:border-r-[#FFC701]' : index === 2 ? 'ltr:border-l-[#04D826] rtl:border-r-[#04D826]' : index === 3 ? 'ltr:border-l-[#8E54E9] rtl:border-r-[#8E54E9]' : null}`}>

                  <div className="flex items-center justify-center w-[50px]">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(item._id)}
                      onChange={() => handleRowSelection(item._id)}
                      disabled={item.percentComplete < 100 || item.reportRequest}
                    />
                  </div>
                  <div className="flex flex-col justify-center  items-start text-left w-[250px] h-[40px] px-6 py-4 rounded-[2px]">
                    <Link className='fontBold' to={`/questionList/${item._id}`}>{item.name}</Link>
                    <span className='text-[11px] font-[500]'>
                      {i18n.language === 'en' ?
                        <span className="text-[11px] font-[500]">    {format(new Date(item.createdAt), 'dd MMM. yyyy')}</span>
                        :
                        <span className="text-[11px] font-[500]">{formatToShamsi(item.createdAt)}</span>
                      }                    </span>
                  </div>



                  <div className="flex justify-center items-center  w-[300px] ">
                    <div className="flex flex-col items-center w-full text-center">
                      <span className="text-[13px] font-[700] fontBold">{formatNumber(item.percentComplete, i18n.language)}%</span>
                      <span className="text-[11px] font-[400]">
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




                  {/* <div className="flex w-[20%] px-6 py-4 space-x-[32px] rtl:space-x-reverse">
                    {item.percentComplete < 100 ?

                      <button
                        className={`w-[100px] h-[30px] rounded-[4px] text-[#FFF] text-[12px] font-[500] transition-colors duration-500 cursor-not-allowed bg-[#a5a5a5] `}
                      >
                        {t('analysis:ReportRequest')}
                      </button>
                      :

                      <button
                        className={`w-[100px] h-[30px] rounded-[4px] text-[#FFF] text-[12px] font-[500] transition-colors duration-500 ${item.reportRequest ? 'bg-[#a5a5a5]' : 'bg-[#8E54E9]'} ${item.reportRequest ? 'cursor-not-allowed' : null} `}
                        onClick={() => handle_report_request(item._id)}
                      >
                        {item.reportRequest ? t('analysis:Requested') : t('analysis:ReportRequest')}
                      </button>


                    }

                  </div> */}


                  <div className="flex w-[20%] px-6 py-4 space-x-[32px] rtl:space-x-reverse">

                    <img src={'/images/icons/edit.svg'} onClick={() => handleEdit(item)} alt="edit icon" className='cursor-pointer' />
                    <img src={'/images/icons/trash.svg'} onClick={() => [setIdDelete(item._id), setIsAlertModalDelete(true)]} alt="trash icon" className='cursor-pointer' />
                  </div>

                </div>

                {/* Conditionally render the edit box below the current row */}
                {editingRow === item._id && (

                  <div className='flex w-[90%] justify-starts items-center h-[99px] text-[13px] p-[16px] space-x-[28px] rtl:space-x-reverse font-[500] text-[#4d4d4d] rounded-[10px] bg-[#F5F4FF]'>
                    <div className='flex items-center w-[400px] space-x-[14px] rtl:space-x-reverse'>
                      <span>{t('analysis:type')}<span className='text-[#8E54E9]'>*</span></span>
                      <Form.Control
                        className="flex justify-center items-center p-2 w-[270px] h-[37px] bg-[#FFF] rounded-[8px] focus:outline-none focus:ring-0 text-[13px] font-[300] custom-placeholder"
                        type="text"
                        value={editedRow.name || ''}
                        onChange={(e) =>
                          setEditedRow((prev) => ({ ...prev, name: e.target.value }))
                        }
                      />
                    </div>



                    <div className='flex w-[20%] space-x-[14px] rtl:space-x-reverse'>
                      <button onClick={() => handleSave()} className='w-[78px] h-[37px] text-[#FFF] bg-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                        {t('submit')}
                      </button>
                      <button onClick={() => [setEditingRow(null), setEditingRowOpen(false)]} className='w-[78px] h-[37px] text-[#8E54E9] border border-[#8E54E9] text-[13px] font-[700] rounded-[4px]'>
                        {t('cancel')}
                      </button>
                    </div>
                  </div>
                )}


              </React.Fragment>
            ))}
          </div>
        </div>
      </div>






      {isAlertModalDelete && (
        <>
          <div className="flex justify-center items-center  overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
            <div className="relative w-[445px] h-[344px] " >
              <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#F5F4FF] outline-none focus:outline-none">
                <div className=" flex flex-col w-full justify-center items-start  pt-[16px] pb-[45px] pr-[14px] pl-[14px] text-center space-y-[16px]">



                  <div className='flex flex-col justify-center items-center w-full pl-[34px] pr-[34px] text-[#4d4d4d] space-y-[28px]'>
                    <img src={'/images/icons/danger.svg'} className='w-[32px] h-auto' />

                    <span className='text-[13px] font-[500]'>
                      {t('analysis:deletedataseries')}
                    </span>

                    <div className='flex justify-end w-[100%] space-x-[16px] rtl:space-x-reverse'>
                      <button
                        className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
                        onClick={handleDel}>
                        {t('public:confirm')}
                      </button>
                      <button
                        className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[14px] font-[700]'
                        onClick={() => setIsAlertModalDelete(false)}>
                        {t('public:cancel')}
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

      {isAlertModalChooseDataseries && (
        <>
  <AlertModal
          title={t('public:notselect_title')}
          text={t('public:notselect_text')}
          onClick={() => setIsAlertModalChooseDataseries(false)} // Close modal handler
        />
        </>
      )}

    </>
  );
};

export default DataSeries;
