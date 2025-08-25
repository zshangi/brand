import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { format } from 'date-fns';
import AlertModal from '../Dashboard/components/AlertModal'

function getValueByPath(obj, path) {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
}

const MultiSelectDropdown = ({
  list,
  displayKey,
  selectedItems,
  setSelectedItems,
  onReportCreated,
  searchable = false,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const ref = useRef();
  const { t, i18n } = useTranslation(['public', 'report']);
  const [HelpMono, setHelpMono] = useState(false)
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
  const [successReport, setSuccessReport] = useState(false);

  const [isDataseriesModalVisible, setIsDataseriesModalVisible] = useState(false);
  console.log('list', list)
  const handleToggleHelpMono = () => {
    setHelpMono(!HelpMono)
  }
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSelect = (item) => {
    const alreadySelected = selectedItems.some((i) => i._id === item._id);
    if (alreadySelected) {
      setSelectedItems(selectedItems.filter((i) => i._id !== item._id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
    setDropdownOpen(false)
  };

  const isSelected = (item) =>
    selectedItems.some((i) => i._id === item._id);

  const filteredList = searchable
    ? list?.filter((item) =>
      (getValueByPath(item, displayKey) || "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    : list;

  const [pendingSubmission, setPendingSubmission] = useState(false);

  const [pendingReportPayload, setPendingReportPayload] = useState(null);

  const handleRequestReport = async () => {
    if (selectedItems.length === 0) {
      setIsDataseriesModalVisible(true);
      return; // جلوگیری از ادامه درخواست گزارش
    } else {
      const date = new Date();
      const reportName = `report-${format(date, 'yyyy-MM-dd-HH-mm')}`;
      const selectedIds = selectedItems.map(item => item._id);

      const payload = {
        name: reportName,
        dataseries: selectedIds,
        file: null,
      };

      try {
        const res = await axios.post('/api/v1/report/add-report/', payload, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        

        if (res.data.duplicate) {
          // تکراریه → نمایش مودال تأیید
          setPendingReportPayload(payload);
          setIsAlertModalVisible(true);
        } else {
          setSuccessReport(true)
          console.log('Report created:', res.data);
          onReportCreated?.(); // ⬅️ بروزرسانی لیست گزارش‌ها
        }
      } catch (error) {
        console.error('Error creating report:', error.response?.data || error.message);
      }
    }
  };



  const confirmDuplicateSubmission = async () => {
    if (!pendingReportPayload) return;
    try {
      const res = await axios.post('/api/v1/report/add-report/', {
        ...pendingReportPayload,
        force: true,
      });

      console.log('Report submitted after confirm:', res.data);
      onReportCreated?.(); // ⬅️ بروزرسانی لیست پس از تأیید
    } catch (err) {
      console.error('Error resubmitting report:', err.message);
    } finally {
      setIsAlertModalVisible(false);
      setPendingReportPayload(null);
    }
  };





  return (
    <>
      <div className='flex flex-col space-y-[8px] w-full text-[13px] font-[400] text-[#4d4d4d]'>

        <div className='flex w-full  justify-start items-center space-x-[10px] '>

          <div className='flex w-[450px] space-x-[8px] rtl:space-x-reverse'>
            {t('report:choosedatasery')}<span className='text-[#8E54E9] px-[2px]'>*</span>
            <img
              onClick={handleToggleHelpMono}
              src={'/images/icons/arrow-square-down.svg'}
              className={`transition-transform duration-300  px-[4px] ${HelpMono ? 'rotate-180' : ''}`}
            />
          </div>


          <div ref={ref} className="relative w-[calc(100%-600px)] ">
            <div
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="  px-4 py-2 cursor-pointer rounded bg-[#F5F4FF] text-[#4d4d4d] text-[11px]"
            >
              <span>{t('report:choosedataseries')}</span>
              <img
                className="mt-[5px] float-end"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                src={
                  dropdownOpen
                    ? "/images/icons/arrow-up-purple.svg"
                    : "/images/icons/arrow-down-purple.svg"
                }
                alt="Toggle Dropdown"
              />
            </div>

            {dropdownOpen && (
              <div className="absolute z-10 w-full mt-1 bg-[#F5F4FF]  rounded  overflow-y-auto shadow-md">
                {searchable && (
                  <div className="p-2 bg-[#F5F4FF] rounded-[8px]">

                    <input
                      type="text"
                      className="w-full  rounded px-2 py-1 text-sm focus:outline-none  focus:ring-0"
                      placeholder={t('public:search')}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                )}
                {filteredList?.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => toggleSelect(item)}
                    className={`px-4 py-2 cursor-pointer hover:bg-[#dcd4ff] ${isSelected(item) ? "bg-[#F5F4FF]" : ""
                      }`}
                  >
                    {getValueByPath(item, displayKey)}
                  </div>
                ))}
              </div>
            )}


          </div>

          <button onClick={handleRequestReport}
            className='w-[150px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'>
            {t('report:requestreport')}
          </button>

        </div>


        {HelpMono && (
          <div className='flex flex-col w-full space-y-[10px]  mt-[55px] text-justify bg-[#F5F4FF] px-[20px] py-[15px]  rounded-[8px]'>
            <span className='text-[12px] font-[400] text-[#8E54E9]'>
              {t('report:help_1')}
            </span>

            <span className='text-[12px] font-[400] text-[#8E54E9]'>
              {t('report:help_2')}
            </span>
          </div>
        )}
        {/* نمایش آیتم‌های انتخاب‌شده */}
        <div className="flex flex-wrap mt-2 gap-2 text-[#8e54e9] text-[11px]">
          {selectedItems.map((item) => (
            <span
              key={item._id}
              className=" px-2 py-1 rounded flex items-center"
            >

              <button
                onClick={() =>
                  setSelectedItems(
                    selectedItems.filter((i) => i._id !== item._id)
                  )
                }
                className="ml-2 rtl:mr-2 text-[#8e54e9] "
              >
                <img src={'/images/icons/close-square.svg'} className="w-[18px]" />
              </button> {getValueByPath(item, displayKey)}
            </span>
          ))}
        </div>

      </div>

      {isAlertModalVisible && (
        <AlertModal
          title={t('report:alertmodal_report_title')}
          text={t('report:alertmodal_report_text')}
          icon={'/images/icons/danger.svg'}
          cancleButton={true}
          onClick={() => {
            setIsAlertModalVisible(false);
            setPendingReportPayload(null);
          }}
          submitButton={{
            text: t('public:continue'),
            onClick: confirmDuplicateSubmission,
          }}
        />
      )}
      {isDataseriesModalVisible && (
        <AlertModal
          title={t('report:emptyselecteditems_title')}
          text={t('report:emptyselecteditems_text')}
          onClick={() => setIsDataseriesModalVisible(false)} // Close modal handler
        />
      )}

            {successReport && (
        <AlertModal
          title={t('درخواست گزارش شما با موفقیت ثبت شد')}
          text ={t('.گزارش شما نهایتا طی ۱۴ روز کاری آماده و از قسمت دانلود قابل دریافت می باشد. ')}
          onClick={() => setSuccessReport(false)}
          icon={'/images/icons/tick-square.svg'} // Close modal handler
        />
      )}
    </>
  );
};

export default MultiSelectDropdown;
