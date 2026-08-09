"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 2800 },
  { name: 'Apr', income: 2780, expense: 3908 },
  { name: 'May', income: 1890, expense: 2181 },
  { name: 'Jun', income: 2390, expense: 3200 },
  { name: 'Jul', income: 3490, expense: 2100 },
  { name: 'Aug', income: 3200, expense: 2500 },
  { name: 'Sep', income: 3800, expense: 2900 },
  { name: 'Oct', income: 4100, expense: 3100 },
  { name: 'Nov', income: 3600, expense: 2700 },
  { name: 'Dec', income: 4500, expense: 3400 },
];

const FinanceChart = () => {
  return (
    <div className='bg-white rounded-xl w-full h-full p-4'>
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Finance</h1>
      </div>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="name"
            interval={0}
            axisLine={false}
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            tickLine={false}
            tickMargin={10}
            padding={{ left: 8, right: 8 }}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: '#9ca3af' }}
            tickLine={false}
            tickMargin={20}
          />
          <Tooltip
            cursor={{ stroke: '#e5e7eb' }}
            contentStyle={{
              backgroundColor: '#ffffff',
              borderColor: '#e5e7eb',
              borderRadius: '10px',
            }}
          />
          <Legend
            align="center"
            verticalAlign="top"
            wrapperStyle={{ paddingTop: '10px', paddingBottom: '30px' }}
          />
          <Line
            type="monotone"
            dataKey="income"
            stroke="#8884d8"
            strokeWidth={3}
            dot={{ fill: '#ffffff' }}
            activeDot={{ r: 8, stroke: '#ffffff' }}
          />
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#82ca9d"
            strokeWidth={3}
            dot={{ fill: '#ffffff' }}
            activeDot={{ r: 8, stroke: '#ffffff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FinanceChart