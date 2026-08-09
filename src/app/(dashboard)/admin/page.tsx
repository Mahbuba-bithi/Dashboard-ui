import Announcement from '@/components/Announcements'
import AttendanceChart from '@/components/AttendanceChart'
import CountChart from '@/components/CountChart'
import EventCalender from '@/components/EventCalender'
import FinanceChart from '@/components/FinanceChart'
import UserCard from '@/components/UserCard'
import React from 'react'

const AdminPage = () => {
  return (
    <div className='h-[calc(100vh-5rem)] min-h-0 overflow-hidden p-4 flex flex-col lg:flex-row items-stretch gap-4'>
      
           {/* left side */}
      <div className='w-full lg:w-2/3 min-w-0 min-h-0 flex flex-col gap-8 lg:h-full'>
      {/* Usercards */}
     
      <div className='flex gap-4 justify-between flex-wrap'>
       <UserCard type='student'/>
       <UserCard type='teacher'/>
       <UserCard type='parent'/>
       <UserCard type='staff'/>
       </div>
      
       {/* middle chart */}
      <div className='flex flex-1 min-h-0 flex-col gap-8 overflow-y-auto pr-2'>
        <div className='flex gap-4 flex-col lg:flex-row items-stretch'>
         {/* count chart */}
      <div className='w-full lg:w-1/3 min-h-[25rem]'>
       <CountChart/>
       </div>
          {/* attendence chart */}
         <div className='w-full lg:w-2/3 min-h-[25rem]'>
          <AttendanceChart/>
          </div>
         </div>
       {/* bottom chart */}
        <div className='w-full flex-1 min-h-[25rem]'>
         <FinanceChart/>
        </div>
      </div>
      </div>


       {/* right side */}
      <div className='w-full lg:w-1/3 min-h-0 flex flex-col gap-8 overflow-y-auto pr-2'>
       <EventCalender/>
       <Announcement/>
      </div>


    </div>
  )
}

export default AdminPage
