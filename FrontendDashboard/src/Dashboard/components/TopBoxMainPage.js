import React from 'react'

const TopBoxMainPage = ({title,startText,endText}) => {
  return (
    <div className='w-full bg-[#f4f5ff] h-[350px] rounded-[12px] p-[50px] '>
     <div className='flex flex-col space-y-[20px] w-full xl:w-[calc(100%-350px)] float-start' >
        <span className='text-[16px] font-[700]'>{title}</span>
     {startText}
    </div>
      <div className='hidden xl:flex flex-col xl:w-[350px] float-end items-end' >

        {endText}
     </div>
    </div>
  )
}

export default TopBoxMainPage
