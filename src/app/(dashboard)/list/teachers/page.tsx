import TableSearch from '@/components/TableSearch'
import React from 'react'
import Image from 'next/image'
import Pagination from '@/components/Pagination'
import Table from '@/components/Table'
import { teachersData } from '@/lib/data'

type Teacher = {
  id: number;
  teacherId: string;
  name: string;
  email?: string;
  photo: string;
  phone: string;
  subjects: string[];
  classes: string[];
  address: string;
};

const columns = [
  {
    header: 'Info',
    accessor: 'info',
  },
  {
    header: 'Teacher ID',
    accessor: 'teacherId',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Subjects',
    accessor: 'subjects',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Classes',
    accessor: 'classes',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Phone',
    accessor: 'phone',
    className: 'hidden lg:table-cell',
  },
  {
    header: 'Address',
    accessor: 'address',
    className: 'hidden lg:table-cell',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const TeacherListPage = () => {
  const renderRow = (item: Teacher) => (
    <tr key={item.id} className='border-b border-gray-200'>
      <td className='flex items-center gap-3 py-3'>
        <Image
          src={item.photo}
          alt={item.name}
          width={40}
          height={40}
          className='w-10 h-10 rounded-full object-cover'
        />
        <div>
          <p className='font-medium text-gray-900'>{item.name}</p>
          <p className='text-xs text-gray-500'>{item.email}</p>
        </div>
      </td>
      <td className='hidden md:table-cell'>{item.teacherId}</td>
      <td className='hidden md:table-cell'>{item.subjects.join(', ')}</td>
      <td className='hidden md:table-cell'>{item.classes.join(', ')}</td>
      <td className='hidden lg:table-cell'>{item.phone}</td>
      <td className='hidden lg:table-cell'>{item.address}</td>
      <td>
        <button className='rounded bg-sky-100 px-2 py-1 text-xs font-medium text-sky-600'>View</button>
      </td>
    </tr>
  );

  return (
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      <div className='flex items-center justify-between'>
        <h1 className='hidden md:block text-lg font-semibold'>All Teachers</h1>
        <div className='flex flex-col md:flex-row items-center gap-4 w-full md:w-auto'>
          <TableSearch />
          <div className='flex items-center gap-4 self-end'>
            <button>
              <Image src='/filter.png' alt='' width={14} height={14} />
            </button>
            <button>
              <Image src='/sort.png' alt='' width={14} height={14} />
            </button>
            <button>
              <Image src='/plus.png' alt='' width={14} height={14} />
            </button>
          </div>
        </div>
      </div>

      <Table columns={columns} rows={teachersData} renderRow={renderRow} />

      <Pagination />
    </div>
  );
};

export default TeacherListPage
