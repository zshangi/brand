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
          <div className={`flex flex-col w-[33%] bg-[#F5F4FF] space-y-[10px] rounded-[20px] pt-[18px] pb-[18px] pl-[27px] pr-[27px] ltr:border-l-8 ltr:border-l-[${color}] rtl:border-r-8 rtl:border-r-[${color}]  text-[#4d4d4d]`} >
                                     <div className='flex w-[100%]'>
                                     <div className='flex flex-col w-full  justify-center space-y-[9px]'>
                                                      <span className='text-[13px] font-[700] '>{title}</span>
                                                      <span className='text-[11px] font-[400] text-[#7F8184]'>{subTitle}</span>
      
                                                  </div>
                                            <div className='flex flex-col float-right w-[18px]'>
                                            <img onClick={onClick}  className="cursor-pointer" src={'/images/icons/menu.svg'} />
                                            </div>
                                        </div>
                                                
                                              

                                                  <div className='w-[100%] flex h-[43px] items-center '>
                                                      <div className='w-[100%] float-left text-[20px] font-[700] '>{formatNumber(value, i18n.language)} {type}</div>
                                                      <div className='flex flex-col w-[90px] items-center float-right space-y-[8px] ' style={{ direction: 'ltr' }}>
                                                          {(growValue < 0) ?
                                                              <>
                                                                  <img src={'/images/icons/polygonRed.svg'} className='w-[25px] h-[25px]' />
                                                                  <span className='text-[12px] font-[500] '>{formatNumber(growValue, i18n.language)} {type}</span>
                                                              </>
                                                              :
                                                              null
                                                          }
                                                          {(growValue > 0) ?
                                                              <>
      
                                                                  <img src={'/images/icons/polygonGreen.svg'} className='w-[25px] h-[25px]' />
                                                                  <span className='text-[12px] font-[500] '>{formatNumber(growValue, i18n.language)} {type}</span>
                                                              </>
                                                              :
                                                              null
                                                          }
                                                      </div>
                                                  </div>
                                              </div>
  )
}

export default CartChart
