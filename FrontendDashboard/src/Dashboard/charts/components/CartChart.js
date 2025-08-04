import React from 'react'
import { formatNumber } from '../../../utils/numberUtils';
import { useTranslation } from 'react-i18next';

const CartChart = (props) => {
    const value = props.value || 0
    const growValue = props.growValue || 0
      const title = props.title

      const subTitle = props.subTitle
       const color = props.color
        const onClick = props.onClick
         const type = props.type
        const { t, i18n } = useTranslation(['public', 'chart']);
    
  return (
<div
  className={`flex flex-col w-[100%] bg-[#F5F4FF] space-y-[10px] rounded-[20px] pt-[18px] pb-[18px] pl-[27px] pr-[27px] ltr:border-l-8 rtl:border-r-8 text-[#4d4d4d]`}
  style={{
    borderLeftColor: color,
    borderRightColor: color,
  }}
>                                     <div className='flex w-[100%]'>
                                     <div className='flex flex-col w-full  justify-center space-y-[9px]'>
                                                      <span className='text-[13px] font-[700] '>{title}</span>
                                                      <span className='text-[11px] font-[400] text-[#7F8184]'>{subTitle}</span>
      
                                                  </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                            <img onClick={onClick}  className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                                
                                              

                                                  <div className='w-[100%] flex h-[43px] items-center '>
                                                      <div className='w-[100%] float-left text-[18px] font-[700] '>{formatNumber(value, i18n.language)} {type}</div>
                                                      <div className='flex flex-col w-[50px] items-start float-right space-y-[8px] ' style={{ direction: 'ltr' }}>
                                                          {(growValue < 0) &&
                                                              <>
                                                                  <img src={'/images/icons/polygonRed.svg'} className='w-[25px] h-[25px]' />
                                                                  <span className='text-[12px] font-[500] '>{formatNumber(growValue, i18n.language)} %</span>
                                                              </>
                                                           
                                                          }
                                                          {(growValue > 0) &&
                                                              <>
      
                                                                  <img src={'/images/icons/polygonGreen.svg'} className='w-[25px] h-[25px]' />
                                                                  <span className='text-[12px] font-[500] '>{formatNumber(growValue, i18n.language)} %</span>
                                                              </>
                                                          
                                                          }
                                                      </div>
                                                  </div>
                                              </div>
  )
}

export default CartChart
