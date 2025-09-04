import { useState, useRef, useEffect } from "react";
import { Calendar } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useTranslation } from 'react-i18next';
import { Form } from 'react-bootstrap';
import axios from 'axios';
import AlertModal from '../../components/AlertModal';
import DropDown from "../../../components/DropDown";
import { useNavigate } from "react-router-dom";

// Helper: Get last day of month
function getLastDayOfMonth(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    return new Date(year, month, 0).getDate();
}

// Helper: Calculate end date with max 30 days per month
function calculateEndDate(startDate, periodDays = 30) {
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + periodDays);

    const lastDay = getLastDayOfMonth(startDate);
    const maxDay = Math.min(30, lastDay);

    if (endDate.getDate() > maxDay) {
        endDate.setDate(maxDay);
    }

    return endDate;
}

// Helper: Generate periods around anchor
function generatePeriodOptions(anchorStart, anchorEnd, countBefore = 10, countAfter = 10) {
    const periodDays = Math.ceil((anchorEnd - anchorStart) / (1000 * 60 * 60 * 24));
    const options = [];

    const anchorTime = anchorStart.getTime();
    const periodMillis = periodDays * 24 * 60 * 60 * 1000;

    for (let i = -countBefore; i <= countAfter; i++) {
        const start = new Date(anchorTime + i * periodMillis);
        const end = calculateEndDate(start, periodDays);

        options.push({
            label: `${start.toLocaleDateString('fa-IR')} - ${end.toLocaleDateString('fa-IR')}`,
            value: { start, end },
            index: i
        });
    }

    return options;
}

function DataSeriesPeriodPicker({ sp, selectedBrand, setDataseries, dataseries }) {
    const [dataseries_name, setDataseries_name] = useState('');
    const [selectedDate, setSelectedDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [openCalendar, setOpenCalendar] = useState(false);
    const [isAlertModalSubmit, setIsAlertModalSubmit] = useState(false);
    const [isDataseryEmpty, setIsDataseryEmpty] = useState(false);
    const [isDatasery, setIsDatasery] = useState(false);
    const [lastDatasery, setLastDatasery] = useState();
    let navigate = useNavigate();

    const [periodOptions, setPeriodOptions] = useState([]);
    const [selectedPeriodIndex, setSelectedPeriodIndex] = useState(null); // index like -10 to +10
    {/* State for dropdown */ }
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [modalNoSetting, setModalNoSetting] = useState(false)

    {/* Effect to sync dates when period is selected */ }
    useEffect(() => {
        if (selectedPeriodIndex !== null && periodOptions.length > 0) {
            const selectedOption = periodOptions.find(opt => opt.index === selectedPeriodIndex);
            if (selectedOption) {
                setSelectedDate(selectedOption.value.start);
                setEndDate(selectedOption.value.end);
            }
        }
    }, [selectedPeriodIndex, periodOptions]);
    const { t } = useTranslation(['public', 'analysis']);
    const calendarRef = useRef();
    const [HelpMono, setHelpMono] = useState(false);

    const handleToggleHelpMono = () => {
        setHelpMono(!HelpMono);
    };

    // Close calendar if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setOpenCalendar(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // When dataseries changes, check if we have any and generate options
    useEffect(() => {
        if (dataseries.length > 0) {
            setIsDatasery(true);

            // Find the earliest series (anchor)
            const sorted = [...dataseries].sort((a, b) => new Date(a.start_date) - new Date(b.start_date));
            const first = sorted[0];

            if (first?.start_date && first?.end_date) {
                const anchorStart = new Date(first.start_date);
                const anchorEnd = new Date(first.end_date);

                const options = generatePeriodOptions(anchorStart, anchorEnd, 10, 10);
                setPeriodOptions(options);

                // Default to original period (index 0 offset)
                setSelectedPeriodIndex(0);
                setSelectedDate(anchorStart);
                setEndDate(calculateEndDate(anchorStart, sp));
            }
        } else {
            setIsDatasery(false);
            setPeriodOptions([]);
        }
    }, [dataseries, sp]);

    const handleDateChange = (value) => {
        if (!value) return;
        const gregorianDate = value.toDate(); // Convert to native Date
        setSelectedDate(gregorianDate);
        setOpenCalendar(false);

        const calculatedEnd = calculateEndDate(gregorianDate, sp);
        setEndDate(calculatedEnd);
    };


    const handle_add_Dataseries = async (e) => {
        e.preventDefault(); // ✅ Move this to the top

        try {
            // Check inputs first
            if (!dataseries_name || !selectedDate) {
                setIsDataseryEmpty(true);
                return;
            }

            // Fetch initial setting
            const settingResponse = await axios.get(
                `/api/v1/analysis/initial-setting/${selectedBrand}/`
            );

            // Format dates
            const startDateStr = selectedDate.toISOString().split('T')[0];
            const endDateStr = endDate.toISOString().split('T')[0];

            const data = {
                name: dataseries_name,
                brandprofile: selectedBrand,
                startDate: startDateStr,
                endDate: endDateStr,
            };

            // Create data series
            const createResponse = await axios.post(
                '/api/v1/analysis/data-series/add-data-series/',
                data
            );

            // ✅ Update state — no await needed
            setDataseries(createResponse.data.dataseries);

            setLastDatasery(createResponse.data.dataseries_id);

            // Reset form
            setDataseries_name('');
            setIsAlertModalSubmit(true);
            setSelectedDate(null);
            setEndDate(null);
            setSelectedPeriodIndex(null);

        } catch (error) {
            if (error.response?.status === 404) {
                setModalNoSetting(true);
            } else {
                console.error('Error creating DataSeries:', error);
            }
        }
    };

    return (
        <>
            <div className='flex w-full h-[40px] justify-start items-center space-x-[10px]'>
                <span className='flex space-x-[8px] rtl:space-x-reverse w-[170px] text-[13px] font-[400] text-[#4d4d4d]'>
                    {t('analysis:Dataseriesname')}
                    <span className='text-[#8E54E9] px-[2px]'>*</span>
                    <img
                        onClick={handleToggleHelpMono}
                        src={'/images/icons/arrow-square-down.svg'}
                        className={`transition-transform duration-300 px-[4px] ${HelpMono ? 'rotate-180' : ''}`}
                    />
                </span>

                <Form.Control
                    className='p-2 h-[37px] float-left bg-[#F5F4FF] rounded-[8px] focus:outline-none focus:ring-0 text-[12px] font-[300]'
                    style={{ width: '330px' }}
                    placeholder={t('analysis:Enteryourdataseriesname')}
                    onChange={(e) => setDataseries_name(e.target.value)}
                    value={dataseries_name}
                />

                {/* Conditional Input: Calendar or Dropdown */}
                {/* Dropdown or Calendar */}
                <div className="relative z-20 w-[250px]" ref={calendarRef} >
                    {isDatasery && periodOptions.length > 0 ? (
                        <DropDown
                            field={selectedPeriodIndex}
                            setField={setSelectedPeriodIndex}
                            list={periodOptions.map(opt => ({
                                value: opt.index,
                                label: opt.label
                            }))}
                            dropdownOpen={dropdownOpen}
                            setDropdownOpen={setDropdownOpen}
                            searchable={true}
                            setRed={false}
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setOpenCalendar(!openCalendar)}
                            className="w-[250px] h-[37px] bg-[#f5f4ff] text-[#4d4d4d] rounded-[4px] text-[13px]"
                        >
                            {selectedDate
                                ? selectedDate.toLocaleDateString('fa-IR-u-nu-latn')
                                : "انتخاب تاریخ"
                            }
                        </button>
                    )}

                    {!isDatasery && openCalendar && (
                        <div className="absolute z-50 mt-2">
                            <Calendar
                                value={selectedDate}
                                onChange={handleDateChange}
                                calendar={persian}
                                locale={persian_fa}
                                format="YYYY/MM/DD"
                                className="custom-calendar"

                            />

                        </div>
                    )}
                </div>

                <button
                    onClick={handle_add_Dataseries}
                    className='w-[78px] h-[37px] bg-[#8E54E9] rounded-[4px] text-[#FFF] text-[13px] font-[700]'
                >
                    {t('public:add')}
                </button>
                {/* {selectedDate && endDate && (
                    <div className=" flex space-x-[20px] space-x-reverse justify-center items-center  h-[45px] w-[300px] rounded bg-[#F5F4FF] text-sm ">
                        <p><span className="text-[#8e54e9]">تاریخ شروع: </span>{selectedDate instanceof Date ? selectedDate.toLocaleDateString('fa-IR') : selectedDate.format("YYYY/MM/DD")}</p>
                        <p><span className="text-[#8e54e9]">تاریخ پایان: </span>{endDate.toLocaleDateString("fa-IR")}</p>
                    </div>
                )} */}
            </div>

            {HelpMono && (
                <div className='flex flex-col w-full space-y-[10px] mt-[16px] text-justify bg-[#F5F4FF] px-[20px] py-[15px] rounded-[8px]'>
                    <span className='text-[12px] font-[400] text-[#8E54E9]'>
                        {t('analysis:salemerketing_help_1')} {t('analysis:salemerketing_help_2')}
                    </span>
                    <span className='text-[12px] font-[400] text-[#8E54E9]'>
                        {t('analysis:salemerketing_help_3')}
                    </span>
                </div>
            )}



            {isAlertModalSubmit && (
                <AlertModal
                    title={t('public:submitmodaladd_title')}
                    text={t('public:submitmodal_text')}
                    onClick={() => setIsAlertModalSubmit(false)}
                    icon={'/images/icons/tick-square.svg'}
                    submitButton={{
                        text: t('analysis:completeQuestionnaire'),
                        onClick: () => navigate(`/questionnaire/${lastDatasery}`),
                    }} />

            )}

            {isDataseryEmpty && (
                <AlertModal
                    title={t('public:required')}
                    text={t('public:required_text')}
                    onClick={() => setIsDataseryEmpty(false)}
                />
            )}
            {
                modalNoSetting ? (
                    <AlertModal
                        title={t('analysis:modalNoSetting_title')}
                        text={t('analysis:modalNosetting_text')}
                        onClick={() => setModalNoSetting(false)}
                        icon={'/images/icons/warning.svg'} />
                ) : null}
        </>
    );
}

export default DataSeriesPeriodPicker;