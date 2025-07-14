import React from 'react'

const TopBoxMainPage = ({title,startText,endText}) => {
  return (
    <div className='w-full bg-[#f4f5ff] h-[350px] rounded-[12px] px-[63px] py-[44px]'>
     <div className='flex flex-col space-y-[20px] w-full lg:w-[calc(100%-500px)] float-start' >
        <span className='text-[20px] font-[700]'>{title}</span>
     {startText}
    </div>
      <div className='hidden lg:flex flex-col w-[500px] float-end items-end' >

        {endText}
     </div>
    </div>
  )
}

export default TopBoxMainPage
