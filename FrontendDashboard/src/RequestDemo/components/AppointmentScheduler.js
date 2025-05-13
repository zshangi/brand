import availability from "../availability.json";
import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import FormRequest from "./FormRequest";
function AppointmentScheduler(props) {
    const onClick = props.onClick
   const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [availableTimes, setAvailableTimes] = useState([]);
    const [showForm, setShowForm] = useState(false)
    console.log(selectedDate)

  const validDates = Object.keys(availability); // ["2025-05-12", ...]

  const mapDays = ({ date }) => {
    const gregorian = date.toDate();
    const yyyy = gregorian.getFullYear();
    const mm = String(gregorian.getMonth() + 1).padStart(2, "0");
    const dd = String(gregorian.getDate()).padStart(2, "0");
    const formatted = `${yyyy}-${mm}-${dd}`;

    if (!validDates.includes(formatted)) {
      return {
        disabled: true,
        style: { color: "#ccc" }
      };
    }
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




    {showForm ?
    <div className="flex flex-col space-y-[48px] pb-[20px]">
   <div > 
    <p>مدت زمان جلسه : ۶۰ دقیقه</p>
    <p>این جلسه در تاریخ {selectedDate?.format?.("YYYY/MM/DD")}  راس ساعت {selectedTime} برگزار خواهد شد</p>
    <p>لطفا فرم زیر را جهت هماهنگی و ارسال لینک جلسه  تکمیل فرمایید</p>
    </div>    
    <FormRequest selectedTime = {selectedTime} selectedDate={selectedDate}/>
    </div>
    :
    <>
    <div className="flex items-center space-x-[16px] rtl:space-x-reverse  ">
        <label >
          لطفا تاریخ را انتخاب کنید
        </label>
        <DatePicker
         value={selectedDate}
         onChange={handleDateChange}
         calendar={persian}
         locale={persian_fa}
         mapDays={mapDays}
         format="YYYY/MM/DD"
          style={{ width: "195px",height: "40px", paddingLeft: "1rem", paddingRight: "1rem", border: "solid 1px #8e54e9"}} // Adjust input width
        />
      </div>
      {availableTimes.length > 0 && (
        <div className="flex flex-col border  border-[#8e54e9] space-y-[16px]  items-center w-[350px] h-fit p-[24px] rounded-[8px]">
        <p>زمانهای در دسترس</p>
          <div className="grid grid-cols-4 gap-[12px] justify-center ">
            {availableTimes.map((time) => (
              <button onClick={() => setSelectedTime(time)} className="flex border border-[#8e54e9]  p-[12px] w-[60px] h-[40px] rounded-[8px] hover:bg-[#8e54e9] hover:text-white hover:border-0" key={time}>{time}</button>
            ))}
          </div>
        </div>
      )}

    {selectedTime &&
       <> 
      <button  onClick={() => setShowForm(true)} className="flex justify-center items-center rounded-[8px] text-white bg-[#8e54e9] w-[170px] h-[40px]">ثبت زمان جلسه حضوری</button>
    
    </>
    }
    </>
    }
    
    </div>
  );
}
export default AppointmentScheduler;

