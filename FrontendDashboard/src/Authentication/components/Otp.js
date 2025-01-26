import React, { useRef } from 'react';

export default function Otp({ helper, otp, setOtp, top, left }) {
  const ref0 = useRef(null);
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);
  const ref5 = useRef(null);

  function isNumeric(n) {
    return !isNaN(parseFloat(n)) && isFinite(n);
  }

  return (
    <div
      className="mt-10"
      style={{
        display: 'flex',
        flexDirection: 'row',
        borderRadius: 5,
        justifyContent: 'center',
        direction: 'ltr',
      }}
    >
      <input
        type="tel"
        ref={ref0}
        maxLength="1"
        value={otp.slice(0, 1)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            ref1.current && ref1.current.focus(); // Add null check
          } else {
            setOtp(otp.slice(1));
          }
        }}
      />

      <input
        type="tel"
        ref={ref1}
        maxLength="1"
        value={otp.slice(1, 2)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            ref2.current && ref2.current.focus(); // Add null check
          } else {
            setOtp(otp.slice(0, 1) + otp.slice(2));
            ref0.current && ref0.current.focus(); // Add null check
          }
        }}
      />

      <input
        type="tel"
        ref={ref2}
        maxLength="1"
        value={otp.slice(2, 3)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            ref3.current && ref3.current.focus(); // Add null check
          } else {
            setOtp(otp.slice(0, 2) + otp.slice(3));
            ref1.current && ref1.current.focus(); // Add null check
          }
        }}
      />

      <input
        type="tel"
        ref={ref3}
        maxLength="1"
        value={otp.slice(3, 4)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            ref4.current && ref4.current.focus(); // Add null check
          } else {
            setOtp(otp.slice(0, 3) + otp.slice(4));
            ref2.current && ref2.current.focus(); // Add null check
          }
        }}
      />

      <input
        type="tel"
        ref={ref4}
        maxLength="1"
        value={otp.slice(4, 5)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            ref5.current && ref5.current.focus(); // Add null check
          } else {
            setOtp(otp.slice(0, 4));
            ref3.current && ref3.current.focus(); // Add null check
          }
        }}
      />

      <input
        type="tel"
        ref={ref5}
        maxLength="1"
        value={otp.slice(5, 6)}
        className="flex w-[60px] h-[60px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[24px] font-[700] rounded-[4px] text-[#4D4D4D]"
        onChange={(event) => {
          if (event.target.value !== '' && event.target.value.length === 1 && isNumeric(event.target.value)) {
            setOtp(otp + event.target.value);
            // Optionally handle completion here (e.g., submit the OTP)
          } else {
            setOtp(otp.slice(0, 5));
            ref4.current && ref4.current.focus(); // Add null check
          }
        }}
      />
    </div>
  );
}
