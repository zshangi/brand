import React from 'react'

const RecentGroupActivities = () => {
  const data = [
    { name: 'arsalan kooshki', position: 'Sales manager', joinTime: '24/3/8', lastSeen: 'today at 14:00', photo: 'images/profile/ellipse.svg' },
    { name: 'arsalan kooshki', position: 'Sales manager', joinTime: '24/3/8', lastSeen: 'today at 14:00', photo: 'images/profile/ellipse.svg' },
    { name: 'arsalan kooshki', position: 'Sales manager', joinTime: '24/3/8', lastSeen: 'today at 14:00', photo: 'images/profile/ellipse.svg' },

  ];
  return (
    <div className='flex justify-center w-full h-full  '>

      <div className='flex flex-col w-full max-w-[1024px]  '>
        <div className={`sticky top-0 flex w-full h-[50px] rounded-[4px] justify-center items-center  text-[15px] font-[700] text-center`}>
          
          <div className=' w-[5%]'>

          </div>
          <div className=' w-[20%]'>
            Name
          </div>
          <div className=' w-[20%]'>
            Position
          </div>
          <div className=' w-[20%]'>
            Join Time
          </div>
          <div className=' w-[20%]'>
            Last Screen
          </div>
          <div className='w-[15%]'>
            Sort
          </div>
        </div>
        <div className='w-full'>
          {data.map((item, indx) => (
            <div key={indx} className={`flex w-full h-[50px] rounded-[4px] justify-center items-center  text-[14px] font-[500] text-center `}>
              <div className=' w-[5%]'>
                <img src={item.photo} />
              </div>
              <div className=' w-[20%]'>
                {item.name}
              </div>
              <div className=' w-[20%]'>
                {item.position}
              </div>
              <div className=' w-[20%]'>
                {item.joinTime}
              </div>
              <div className=' w-[20%]'>
                {item.lastSeen}
              </div>
              <div className='flex justify-center w-[15%] '>
                <img src={'/images/icons/sms-edit.svg'} />
              </div>
            </div>
          ))
          }

        </div>
      </div>

    </div>
  )
}

export default RecentGroupActivities
