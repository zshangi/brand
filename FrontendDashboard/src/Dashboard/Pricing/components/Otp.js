import React, {createRef} from 'react';
import { Link } from 'react-router-dom'

export default function Otp({helper, otp, setOtp,top,left}) {
    
    const ref0 = createRef();
    const ref1 = createRef();
    const ref2 = createRef();
    const ref3 = createRef();
    const ref4 = createRef();
    const ref5 = createRef();

    function isNumeric(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
    }

    return(
        <div className='mt-10' style={{ display: 'flex', flexDirection: 'row', borderRadius: 5, justifyContent: 'center',direction:'ltr'}}
       >
            <input 
            type="tel"
            ref={ref0}
            maxLength="1"
            value={otp.slice(0,1)}
            className='flex w-[55px] h-[55px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[32px] font-[700] rounded-[4px] text-[#4D4D4D]'
            onChange={(event) => {
                if(event.target.value !== '' && event.target.value.length===1 && isNumeric(event.target.value)) {
                    setOtp(otp + event.target.value);
                    ref1.current.focus();
                } else {
                    if(event.target.value.length>1) {
                        setOtp(event.target.value.slice(1,2) + otp.slice(1));
                        ref1.current.focus();
                    } else {
                        setOtp(otp.slice(1));
                    }
                }
            }}
            />

            <input 
            type="tel"
            ref={ref1}
            maxLength="1"
            value={otp.slice(1,2)}
            className='flex w-[55px] h-[55px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[32px] font-[700] rounded-[4px] text-[#4D4D4D]'
            onChange={(event) => {
                if(event.target.value !== '' && event.target.value.length===1 && isNumeric(event.target.value)) {
                    setOtp(otp + event.target.value);
                    ref2.current.focus();
                } else {
                    if(event.target.value.length>1) {
                        setOtp(otp.slice(0, 1) + event.target.value.slice(1,2) + otp.slice(2));
                        ref2.current.focus();
                    } else {
                        setOtp(otp.slice(0, 1)+ otp.slice(2));
                        ref0.current.focus();
                    }
                }
            }}
            />

            <input 
            type="tel"
            ref={ref2}
            maxLength="1"
            value={otp.slice(2,3)}
            className='flex w-[55px] h-[55px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[32px] font-[700] rounded-[4px] text-[#4D4D4D]'
            onChange={(event) => {
                if(event.target.value !== '' && event.target.value.length===1 && isNumeric(event.target.value)) {
                    setOtp(otp + event.target.value);
                    ref3.current.focus();
                } else {
                    if(event.target.value.length>1) {
                        setOtp(otp.slice(0, 2) + event.target.value.slice(1,2) + otp.slice(3));
                        ref3.current.focus();
                    } else {
                        setOtp(otp.slice(0, 2)+ otp.slice(3));
                        ref1.current.focus();
                    }
                    
                }
            }}
            />

            <input 
            type="tel"
            ref={ref3}
            maxLength="1"
            value={otp.slice(3,4)}
            className='flex w-[55px] h-[55px] items-center justify-center text-center mr-4 bg-[#F5F4FF] text-[32px] font-[700] rounded-[4px] text-[#4D4D4D]'
            onChange={(event) => {
                if(event.target.value !== '' && event.target.value.length===1 && isNumeric(event.target.value)) {
                    setOtp(otp + event.target.value);
                    ref4.current.focus();
                } else {
                    if(event.target.value.length>1) {
                        setOtp(otp.slice(0, 3) + event.target.value.slice(1,2) + otp.slice(4));
                        ref4.current.focus();
                    } else {
                        setOtp(otp.slice(0, 3)+ otp.slice(4));
                        ref2.current.focus();
                    }
                }
            }}
            />

            <input 
            type="tel"
            ref={ref4}
            maxLength="1"
            value={otp.slice(4,5)}
            className='flex w-[55px] h-[55px] items-center justify-center text-center mr-5 bg-[#F5F4FF] text-[32px] font-[700] rounded-[4px] text-[#4D4D4D]'
            onChange={(event) => {
                if(event.target.value !== '' && event.target.value.length===1 && isNumeric(event.target.value)) {
                    setOtp(otp + event.target.value);
                    ref5.current.focus();
                } else {
                    if(event.target.value.length>1) {
                        setOtp(otp.slice(0, 4) + event.target.value.slice(1,2) );
                        ref5.current.focus();
                    } else {
                        setOtp(otp.slice(0, 4));
                        ref3.current.focus();
                    }
                }
            }}
            />

      

        </div>
    );
}