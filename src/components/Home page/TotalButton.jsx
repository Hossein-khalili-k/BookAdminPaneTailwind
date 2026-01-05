import React from 'react'

export default function TotalButton() {
  return (
    <div className="flex flex-col gap-5 items-center justify-center mt-5">
   <div className='text-xl font-bold text-center mb-4 text-gray-800'>
        <h2>دسترسی سریع</h2>

   </div>
      <div>
        <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
      </div>
      <div>
        <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
      </div>
      <div>
        <button className='py-5 px-12 text-xl text-white font-bold rounded-full hover:bg-blue-500 hover:scale-110 transition-transform bg-blue-400'>مشاهده فوری سایت</button>
      </div>
     
    </div>
  )
}
