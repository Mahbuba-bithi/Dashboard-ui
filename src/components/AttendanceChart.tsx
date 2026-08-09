"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', present: 60, absent: 40 },
  { name: 'Feb', present: 70, absent: 30 },
  { name: 'Mar', present: 65, absent: 35 },
  { name: 'Apr', present: 55, absent: 45 },
  { name: 'May', present: 50, absent: 50 },
  { name: 'Jun', present: 75, absent: 25 },
  { name: 'Jul', present: 68, absent: 32 },
  { name: 'Aug', present: 72, absent: 28 },
  { name: 'Sep', present: 58, absent: 42 },
  { name: 'Oct', present: 63, absent: 37 },
  { name: 'Nov', present: 66, absent: 34 },
  { name: 'Dec', present: 45, absent: 55 },
];

const AttendanceChart = () => {
  return (
    <div className='bg-white rounded-xl w-full h-full p-4'>
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Attendance</h1>
      </div>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          maxBarSize={20}
          margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
          <XAxis
            dataKey="name"
            interval={0}
            axisLine={false}
            tick={{ fill: '#d1d5db', fontSize: 11 }}
            tickLine={false}
            padding={{ left: 8, right: 8 }}
          />
          <YAxis axisLine={false} tick={{ fill: '#d1d5db' }} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '10px', borderColor: 'lightgray' }}
          />
          <Legend
            align="left"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: '20px', paddingBottom: '40px' }}
          />
          <Bar
            dataKey="present"
            fill="#C3EBFA"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          />
          <Bar
            dataKey="absent"
            fill="#FAE27C"
            legendType="circle"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AttendanceChart