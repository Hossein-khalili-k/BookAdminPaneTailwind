import React from 'react'

export default function BarChart() {
  return (
   <>
   
   
   <div className='shadow-lg w-100 h-50  shadow-2xl  shadow-blue-500/40' >
    <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
        <div className='w-70 h-5 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 rounded-full'></div>
    </div>
    </div>
   <div className=' w-100 h-50 -translate-y-45 ' >
    <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
        <div className='w-50 h-5  bg-gradient-to-r from-orange-400 via-orange-500 to-green-600 rounded-full'></div>
    </div>
    </div>
   <div className=' w-100 h-50 -translate-y-90 ' >
    <div className='w-80 h-5 m-5 rounded-full bg-gray-200'>
        <div className='w-30 h-5     bg-gradient-to-r from-purple-400 via-purple-500 to-red-600
 rounded-full'></div>
    </div>
    </div>
  
  <div className='-translate-y-128 ml-4  '>
    <div className=' h-4 w-4 rounded-full  bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600  '></div>
  <div className='flex flex-col '>
  <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'> سالواتور</p>
  <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 245</h2>
  </div> </div> 
 
   <div className='-translate-y-146 ml-40  '>

    <div className=' h-4 w-4 rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-green-600  '></div>
  <div className='flex flex-col '>
  <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'> پسرک</p>
  <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 118</h2>
  </div></div>
 

   <div className='-translate-y-164 ml-70  '>

    <div className=' h-4 w-4 rounded-full   bg-gradient-to-r from-purple-400 via-purple-500 to-red-600'></div>
  <div className='flex flex-col '>
  <p className='font-bold text-gray-400  translate-x-7 -translate-y-5'>دخمه </p>
  <h2 className='font-bold text-2xl translate-x-7 -translate-y-3 '> 245</h2>
  </div>
 </div>

    </>
  )
}
