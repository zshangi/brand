import availability from "../availability.json";
import { useState } from "react";
import { Calendar } from "react-multi-date-picker"; // اصلاح import
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import FormRequest from "./FormRequest";
import { formatNumber } from '../../utils/numberUtils'
import { useTranslation } from 'react-i18next';

function AppointmentScheduler(props) {
      const { t, i18n } = useTranslation(['public', 'chart']);
  
  const onClick = props.onClick;
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const validDates = Object.keys(availability);

  const isSameDay = (d1, d2) =>
    d1?.year === d2?.year &&
    d1?.month?.number === d2?.month?.number &&
    d1?.day === d2?.day;

  const mapDays = ({ date }) => {
    const gregorian = date.toDate();
    const yyyy = gregorian.getFullYear();
    const mm = String(gregorian.getMonth() + 1).padStart(2, "0");
    const dd = String(gregorian.getDate()).padStart(2, "0");
    const formatted = `${yyyy}-${mm}-${dd}`;

    const isValid = validDates.includes(formatted);
    const isSelected = selectedDate && isSameDay(date, selectedDate);

    if (!isValid) {
      return {
        disabled: true,
        style: { color: "#ccc" },
      };
    }

    return {
      style: {
        borderRadius: "50%",
        backgroundColor: isSelected ? "#8e54e9" : "#dcd9ff",
        color: isSelected ? "#fff" : "#4d4d4d",
      },
    }; 
  };

  const handleDateChange = (value) => {
    setSelectedDate(value);
    const gregorian = value.toDate();
    const yyyy = gregorian.getFullYear();
    const mm = String(gregorian.getMonth() + 1).padStart(2, "0");
    const dd = String(gregorian.getDate()).padStart(2, "0");
    const formatted = `${yyyy}-${mm}-${dd}`;
    setAvailableTimes(availability[formatted] || []);
  };

  return (
    <div className="flex flex-col space-y-[32px] items-center">
      {showForm ? (
        <div className="flex flex-col space-y-[48px] pb-[20px] text-[12px]">
          <div>
            <p>مدت زمان جلسه : ۶۰ دقیقه</p>
            <p>
              این جلسه در تاریخ {selectedDate?.format?.("YYYY/MM/DD")}  راس ساعت{" "}
              {selectedTime} برگزار خواهد شد
            </p>
            <p>لطفا فرم زیر را جهت هماهنگی و ارسال لینک جلسه تکمیل فرمایید</p>
          </div>
          <FormRequest selectedTime={selectedTime} selectedDate={selectedDate} />
        </div>
      ) : (
        <>
          <div className="flex items-center space-x-[16px] rtl:space-x-reverse">

            <Calendar
              value={selectedDate}
              onChange={handleDateChange}
              calendar={persian}
              locale={persian_fa}
              mapDays={mapDays}
              format="YYYY/MM/DD"
              className="custom-calendar"
              open // این ویژگی تقویم را باز نگه می‌دارد
              onlyCalendar // فقط تقویم نمایش داده می‌شود
            />
          </div>

          {availableTimes.length > 0 && (
            <div className="flex flex-col space-y-[16px] items-center w-[450px] h-fit p-[24px] rounded-[8px]">
              <div className="flex justify-center items-center space-x-[10px] rtl:space-x-reverse">
                {availableTimes.map((time) => (
                  <button
                    onClick={() => setSelectedTime(time)}
                    className={`flex  ${selectedTime === time ? "bg-[#8e54e9] text-white border-0" : "border border-[#8e54e9]"} p-[12px] w-[60px] h-[40px] rounded-[8px] hover:bg-[#8e54e9] hover:text-white hover:border-0`}
                    key={time}
                  >
                    {formatNumber(time, i18n.language)}
                  </button>
                ))}
              </div>
            </div>
          )}
            {selectedTime &&
            <button
              onClick={() => setShowForm(true)}
              className="flex justify-center items-center rounded-[8px] text-white bg-[#8e54e9] w-[170px] h-[40px]"
            >
              تنظیم زمان جلسه
            </button>
}
        </>
      )}
    </div>
  );
}

export default AppointmentScheduler;
