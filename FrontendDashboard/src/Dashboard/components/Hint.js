import React from 'react'

const Hint = (props) => {
    const text = props.text
    const mr= props.mr
    const ml = props.ml
  return (
    <div className={`flex justify-center  items-center  text-justify  ml-[${ml}px] mr-[${mr}px]  bg-[#F5F4FF] p-[16px] rounded-[4px]`} >
    <span className='text-[13px] font-[400] text-[#8E54E9] leading-[32px]'>
      {text}
    </span>
  </div>
  )
}

export default Hint
