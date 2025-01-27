import React, { useState } from 'react'
import RecentGroupActivities from './RecentGroupActivities';

const RecentActivities = () => {
  const [activeComponent, setActiveComponent] = useState(1)
  const data = [
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
    { activity: 'Email', desc: 'your email was cahged', date: '22/2/2 14:30' },
  ];
  return (
    <div className='flex justify-center w-full h-full  '>
      {activeComponent == 1 &&
        <div className='flex flex-col w-full max-w-[1024px]  '>
          <div className='w-full p-4 sticky top-0 bg-white'>
            <div className='flex w-[220px] items-center float-left space-x-[18px]'>
              <img src={'/images/profile/profile.svg'} />
              <span className='text-[14px] font-[700] text-[#4d4d4d]'>SHAHRIAR SHAFIEE</span>
              <img onClick={() => setActiveComponent(2)} src={'/images/icons/arrow-down-purple.svg'} />

            </div>
            <div className='flex w-[180px] items-center float-right space-x-[56px]'>
              <span className='text-[14px] font-[700] text-[#4d4d4d]'>By date</span>
              <span className='text-[14px] font-[700] text-[#8E54E9]'>By group</span>
            </div>
          </div>
          <div className='w-full'>
            {data.map((item, indx) => (
              <div key={indx} className={`flex w-full h-[50px] p-2 rounded-[4px] items-center justify ${indx % 2 ? 'bg-[#FFF]' : 'bg-[#F5F4FF]'}`}>
                <div className='flex w-[30%]'>
                  {item.activity}
                </div>
                <div className='flex w-[40%]'>
                  {item.desc}
                </div>
                <div className='flex w-[30%] justify-end'>
                  {item.date}
                </div>
              </div>
            ))
            }

          </div>
        </div>
      }
      {activeComponent == 2 &&
        <RecentGroupActivities />
      }
    </div>
  )
}

export default RecentActivities
