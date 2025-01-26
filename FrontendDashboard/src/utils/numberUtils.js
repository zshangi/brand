// utils/numberUtils.js
import moment from 'moment-jalaali';

export const convertNumberToPersian = (number) => {
    const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
    return number.toString().replace(/\d/g, (digit) => persianDigits[digit]);
  };
  
export const formatNumber = (number, language) => {
    return language === 'fa'
      ? convertNumberToPersian(number.toLocaleString('fa-IR'))
      : number.toLocaleString();
  };
export const removeFormatting = (input) => {
    return input.replace(/,/g, ''); 
};
  

const persianMonthNames = [
  'فروردین', // 1
  'اردیبهشت', // 2
  'خرداد', // 3
  'تیر', // 4
  'مرداد', // 5
  'شهریور', // 6
  'مهر', // 7
  'آبان', // 8
  'آذر', // 9
  'دی', // 10
  'بهمن', // 11
  'اسفند' // 12
];

// Utility function to format a date to Shamsi (Jalali) with Persian month names
export const formatToShamsi = (date) => {
  const momentDate = moment(date);
  const day = momentDate.format('jDD'); // Get the day
  const monthIndex = momentDate.jMonth(); // Get the month index (0-11)
  const year = momentDate.format('jYYYY'); // Get the year

  // Combine the formatted date with Persian month names
  return `${day} ${persianMonthNames[monthIndex]} ${year}`;
};