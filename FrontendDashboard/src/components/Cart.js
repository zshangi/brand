import React from 'react'

const Cart = () => {
  return (
    <div className='flex flex-col w-[235px] h-[124px] bg-[#F5F4FF] rounded-[20px] ltr:border-l-8 rtl:border-r-8 border-l-[#75AAFF]  rtl:border-r-[#75AAFF]  p-7 text-[#4d4d4d]'>
    <span className='text-[14px] font-[700]'>{t('salesGrowth')}</span>
    <span className='text-[14px] font-[500] text-[#7F8184]'>{t('previousperiodvsthisperiod')}</span>
    <div className='w-[100%] flex'>
        <div className='w-[100%] float-left text-[32px] font-[700]'>4.1%</div>
        <div className='flex flex-col w-[20px] float-right'>
            <img src={'/images/icons/polygonGreen.svg'} />
            <span className='text-[14px] font-[500]'>+9%</span>
        </div>
    </div>
</div>
  )
}

export default Cart
