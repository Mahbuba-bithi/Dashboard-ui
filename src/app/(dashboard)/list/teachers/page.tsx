import TableSearch from '@/components/TableSearch'
import React from 'react'
import Image from 'next/image'
import Pagination from '@/components/Pagination'
import Table from '@/components/Table'


const columns = [
    {
      header:"Info", accessor:"Info"
    },
    {
      header:"Teacher ID",
       accessor:"teacherId",
       className:"hidden md:table-cell"
    },
     {
      header:"Subjects",
       accessor:"subject",
       className:"hidden md:table-cell"
    },
    {
      header:"Classes",
       accessor:"classes",
       className:"hidden md:table-cell"
    },
    {
      header:"Phone",
       accessor:"phone",
       className:"hidden lg:table-cell"
    },
     {
      header:"Address",
       accessor:"address",
       className:"hidden lg:table-cell"
    },
     {
      header:"Actions",
       accessor:"actions",
      
    },
]


const TeacherListPage = () => {
    return(
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      {/* top */}
      <div className='flex items-center justify-between'>
        <h1 className=' hidden md:block text-lg font-semibold'>All Teachers</h1>
        <div className='flex flex-col md:flex-row items-center gap-4 w-full md:w-auto'>
            <TableSearch/>
            <div className='flex items-center gap-4 self-end'>
                <button>
                    <Image src="/filter.png" alt='' width={14} height={14}/>

                </button>
                <button>
                    <Image src="/sort.png" alt='' width={14} height={14}/>

                </button>
                <button>
                    <Image src="/plus.png" alt='' width={14} height={14}/>

                </button>
            </div>
        </div>
      </div>
       {/* list */}
      <Table columns = {columns}/>
     
      {/* pagination */}
       <Pagination/>
     





    </div>
    
    )
}

export default  TeacherListPage
