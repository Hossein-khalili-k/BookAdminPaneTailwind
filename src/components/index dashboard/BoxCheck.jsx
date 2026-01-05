import React from 'react'
import { LuSquareCheckBig } from "react-icons/lu";
import { FaBookOpen } from "react-icons/fa";
import { HiOutlineClipboardList } from "react-icons/hi";
import { BiUndo } from "react-icons/bi";




export default function BoxCheck() {
  return (
    <div className=' flex flex gap-6 ml-20 mt-10   '>
      <div className=' bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200  h-30 w-70 rounded-3xl shadow-xl'>
    
      <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>کتاب های جدید</span>

    </div>
   
      <div className='translate-x-48 -translate-y-13'>
    <span className='text-5xl text-white '><FaBookOpen />

</span></div>
    </div>
      </div>
      <div className='bg-gradient-to-r from-green-400 via-green-300 to-green-200 h-30 w-70 rounded-3xl  shadow-xl'>
         <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>237</h2>
<div className='pt-1'>
<span className='text-white  '>  سفارش های ثبت شده</span>
  </div>
   </div>
   <div className='translate-x-53 -translate-y-13'>
    <span className='text-5xl text-white '><LuSquareCheckBig />
</span></div>
    
      </div>
      <div className='bg-gradient-to-r from-orange-400 via-orange-300 to-orange-200 h-30 w-70 rounded-3xl shadow-xl'>
         <div className='pt-8 pl-5'>   
    <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>  سفارش های امروز</span>
   
     </div>

 <div className='translate-x-48 -translate-y-15'>
    <span className='text-6xl text-white '><HiOutlineClipboardList />

</span></div>

    </div>
      </div>
      <div className='bg-gradient-to-r from-red-400 via-red-300 to-red-200 h-30 w-70 rounded-3xl shadow-xl'>
         <div className='pt-8 pl-5'>   
     <h2 className='text-white font-bold text-2xl'>963</h2>
<div className='pt-1'>

<span className='text-white  '>کتاب های مرجوعی</span>
  </div>

  <div className='translate-x-48 -translate-y-14'>
    <span className='text-6xl text-white '><BiUndo />

</span></div>

    </div>
      </div>
    </div>
  )
}
