//  "use client"
// import { RadialBarChart, RadialBar, Legend, Tooltip, ResponsiveContainer } from 'recharts';

// import Image from 'next/image';

// // #region Sample data
// const data = [
//   {
//     name: 'Girls',
//     count: 50,
//     fill: '#8884d8',
//   },
//   {
//     name: 'Boys',
//     Count: 50,
//     fill: '#83a6ed',
//   },
  
// ];

// // #endregion
// const style = {
//   top: '50%',
//   right: 0,
//   transform: 'translate(0, -50%)',
//   lineHeight: '24px',
// };


// const CountChart = () => {
//   return (
//     <div className='bg-white rounded-xl w-full h-full p-4'>
//         {/* title */}
//       <div className=' flex justify-between items-center'>
//         <h1>Students</h1>
//         <Image src="/moreDark.png" alt='' width={20} height={20}/>
//       </div>
//       {/* chart */}
//        <div className='w-full h-[250px]'>
//         <ResponsiveContainer width="100%" height="100%">
//           <RadialBarChart
//             cx="30%"
//             barSize={14}
//             data={data}
//           >
//             <RadialBar label={{ position: 'insideStart', fill: '#fff' }} background dataKey="count" />
//             <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={style} />
//             <Tooltip />
//           </RadialBarChart>
//         </ResponsiveContainer>
//        </div>
//        {/* bootom */}
//         <div className='flex justify-center gap-16'>
//             <div className='flex flex-col gap-1'>
//                 <div className='w-5 h-5 bg-lamaSky rounded-full'>
//                     <h1 className='font-bold'>1,232</h1>
//                     <h2 className='text-xs text-gray-300'>Boys (55%)</h2>
//                 </div>
//             </div>

//              <div className='flex flex-col gap-1'>
//                 <div className='w-5 h-5 bg-lamaYellow rounded-full'>
//                     <h1 className='font-bold'>1,232</h1>
//                     <h2 className='text-xs text-gray-300'>Girls (45%)</h2>
//                 </div>
//             </div>

//             {/* ,, */}
//         </div>
//     </div>
//   )
// }

// export default CountChart



"use client"
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer } from 'recharts';
import Image from 'next/image';

const boysCount = 1232;
const girlsCount = 1232;
const total = boysCount + girlsCount;

const data = [

{
    name: 'Total',
    count: 106,
    fill: 'white',
  },
  {
    name: 'Boys',
    count: boysCount,
    fill: '#FAE27C',
  },
  {
    name: 'Girls',
    count: girlsCount,
    fill: '#C3EBFA',
  },
];

const CountChart = () => {
  const boysPercent = total ? Math.round((boysCount / total) * 100) : 0;
  const girlsPercent = total ? Math.round((girlsCount / total) * 100) : 0;

  return (
    <div className='bg-white rounded-xl w-full h-full p-4'>
      {/* title */}
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Students</h1>
        <Image src="/moreDark.png" alt='' width={20} height={20} />
      </div>

      {/* chart */}
      <div className='relative w-full h-62.5'>
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="40%"
            outerRadius="100%"
            barSize={14}
            data={data}
          >
            <RadialBar background dataKey="count" />
          </RadialBarChart>
        </ResponsiveContainer>
        <Image
          src="/maleFemale.png"
          alt=''
          width={50}
          height={50}
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
        />
      </div>

      {/* bottom */}
      <div className='flex justify-center gap-16'>
        <div className='flex flex-col gap-1 items-center'>
          <div className='w-5 h-5 bg-lamaSky rounded-full' />
          <h1 className='font-bold'>{boysCount.toLocaleString()}</h1>
          <h2 className='text-xs text-gray-400'>Boys ({boysPercent}%)</h2>
        </div>

        <div className='flex flex-col gap-1 items-center'>
          <div className='w-5 h-5 bg-lamaYellow rounded-full' />
          <h1 className='font-bold'>{girlsCount.toLocaleString()}</h1>
          <h2 className='text-xs text-gray-400'>Girls ({girlsPercent}%)</h2>
        </div>
      </div>
    </div>
  )
}

export default CountChart