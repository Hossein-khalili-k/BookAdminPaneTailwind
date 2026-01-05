// import React from 'react'

// const order=[
//     {id:1,ordercode:"78958",phonNumber:"0912753145",situation:"در انتظار پرداخت",name:"رضا محمدی"  },
//     {id:2,name:"علی  پارسایی" ,ordercode:"15934",phonNumber:"0912753145",situation:"در انتظار تایید" },
//     {id:3,name:"مانی فرجی" ,ordercode:"91735",phonNumber:"0912753145",situation:"در حال ارسال" },
//     {id:4,name:"الهام کرمی" ,ordercode:"32578",phonNumber:"0912753145",situation:"تحویل به پست" },

// ]

// export default function OrderManagement() {
//   return (
//     <div className=''>
//  <table className=' border-colapse border border-gray-600 w-full'>
//  <thead>
//     <tr className='bg-gray-100 '>
//         <th className='px-4 py-2 border border-gray-300 text-left font-bold'>نام</th>
//         <th className='px-4 py-2 border border-gray-300 text-left font-bold'>کد سفارش</th>
//         <th className='px-4 py-2 border border-gray-300 text-left font-bold'>شماره تلفن</th>
//         <th className='px-4 py-2 border border-gray-300 text-left font-bold'>وضعیت سفارش</th>
//     </tr>
//  </thead>
//  <tbody>
//       {order.map(item =>(
//         <tr key={item.id} >
//                   <td className='px-4 py-2 border border-gray-300 text-left font-bold'>{item.name}</td>  
 
//             <td className='px-4 py-2 border border-gray-300 text-left font-bold'>{item.ordercode}</td>
// <td className='px-4 py-2 border border-gray-300 text-left font-bold'>{item.phonNumber}
// </td>
// <td className='px-4 py-2 border border-gray-300 text-left font-bold'>{item.situation}


// </td>
//         </tr>
//       ))}
//       </tbody></table>
//     </div>
//   )
// }
// import React from 'react'

// const order=[
//     {id:1,ordercode:"78958",phonNumber:"0912753145",situation:"در انتظار پرداخت",name:"رضا محمدی"  },
//     {id:2,name:"علی  پارسایی" ,ordercode:"15934",phonNumber:"0912753145",situation:"در انتظار تایید" },
//     {id:3,name:"مانی فرجی" ,ordercode:"91735",phonNumber:"0912753145",situation:"در حال ارسال" },
//     {id:4,name:"الهام کرمی" ,ordercode:"32578",phonNumber:"0912753145",situation:"تحویل به پست" },

// ]

// export default function OrderManagement() {
//   return (
//     <div className=''>
//  <table className=' border-colapse border border-blue-400 w-full'>
//  <thead>
//     <tr className='bg-blue-500 text-white '>
//                                   <th className='px-4 py-2 border border-blue-300 text-center font-bold '>وضعیت سفارش</th>
//  <th className='px-4 py-2 border border-blue-400  text-center font-bold'>کد سفارش</th>

//               <th className='px-4 py-2 border border-blue-400  text-center font-bold'>شماره تلفن</th>


//         <th className='px-4 py-2 border border-blue-400  text-center font-bold'>نام</th>
//     </tr>
//  </thead>
//  <tbody>
//       {order.map(item =>(
//         <tr key={item.id} >

//  <td className='px-4 py-2 border border-blue-400 bg-blue-100   text-center font-bold '>{item.situation}</td>
//                              <td className='px-4 py-2 bg-blue-100 border border-blue-400  text-center font-bold'>{item.ordercode}</td>

//                  <td className='px-4 py-2 bg-blue-100 border border-blue-400  text-center font-bold'>{item.phonNumber}</td>

// <td className='px-4 py-2 bg-blue-100 border border-blue-400  text-center font-bold'>{item.name}</td> 
//         </tr>
//       ))}
//       </tbody></table>
//     </div>
//   )
// }
import React from 'react';

const orders = [
  { id: 1, ordercode: "78958", phonNumber: "0912753145", situation: "در انتظار پرداخت", name: "رضا محمدی" },
  { id: 2, name: "علی پارسایی", ordercode: "15934", phonNumber: "0912753145", situation: "در انتظار تایید" },
  { id: 3, name: "مانی فرجی", ordercode: "91735", phonNumber: "0912753145", situation: "در حال ارسال" },
  { id: 4, name: "الهام کرمی", ordercode: "32578", phonNumber: "0912753145", situation: "تحویل به پست" },
];

// تابع برای تعیین رنگ وضعیت
const getStatusColor = (status) => {
  switch (status) {
    case "در انتظار پرداخت":
      return { bg: "bg-yellow-50", text: "text-yellow-800", border: "border-yellow-200", dot: "bg-yellow-500" };
    case "در انتظار تایید":
      return { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-200", dot: "bg-blue-500" };
    case "در حال ارسال":
      return { bg: "bg-purple-50", text: "text-purple-800", border: "border-purple-200", dot: "bg-purple-500" };
    case "تحویل به پست":
      return { bg: "bg-green-50", text: "text-green-800", border: "border-green-200", dot: "bg-green-500" };
    default:
      return { bg: "bg-gray-50", text: "text-gray-800", border: "border-gray-200", dot: "bg-gray-500" };
  }
};

export default function OrderManagement() {
  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* هدر */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-right">مدیریت سفارشات</h1>
          <p className="text-gray-600 text-right">نمایش و مدیریت تمام سفارشات سیستم</p>
        </div>

        {/* کارت اصلی */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* هدر جدول */}
          <div className="px-6 py-4 bg-blue-500">
            <div className="flex justify-between items-center">
              <div className="text-white">
                <span className="font-semibold">تعداد سفارشات: </span>
                <span className="font-bold">{orders.length}</span>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse">
                <span className="text-white font-semibold">لیست سفارشات</span>
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* جدول */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">نام مشتری</th>
                  <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">شماره تماس</th>
                  <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">کد سفارش</th>
                  <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">وضعیت سفارش</th>
                  <th className="py-4 px-6 text-right font-semibold text-gray-700 whitespace-nowrap">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((item) => {
                  const statusColors = getStatusColor(item.situation);
                  return (
                    <tr 
                      key={item.id} 
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                    >
                      {/* نام مشتری */}
                      <td className="py-5 px-6">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                            <span className="font-bold text-blue-600">
                              {item.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-800">{item.name}</div>
                            <div className="text-sm text-gray-500">مشتری #{item.id}</div>
                          </div>
                        </div>
                      </td>

                      {/* شماره تماس */}
                      <td className="py-5 px-6">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          <span className="font-medium text-gray-700">{item.phonNumber}</span>
                        </div>
                      </td>

                      {/* کد سفارش */}
                      <td className="py-5 px-6">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                          <span className="font-bold text-blue-600">#{item.ordercode}</span>
                        </div>
                      </td>

                      {/* وضعیت سفارش */}
                      <td className="py-5 px-6">
                        <div className={`inline-flex items-center px-4 py-2 rounded-lg ${statusColors.bg} ${statusColors.border} border`}>
                          <div className={`w-2 h-2 rounded-full ${statusColors.dot} mr-2`}></div>
                          <span className={`font-semibold ${statusColors.text}`}>{item.situation}</span>
                        </div>
                      </td>

                      {/* عملیات */}
                      <td className="py-5 px-6">
                        <div className="flex space-x-2 space-x-reverse">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* فوتر جدول */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div className="text-gray-600 text-sm">
                نمایش <span className="font-semibold">1</span> تا <span className="font-semibold">{orders.length}</span> از <span className="font-semibold">{orders.length}</span> نتیجه
              </div>
              <div className="flex space-x-2 space-x-reverse">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  قبلی
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                  بعدی
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* خلاصه وضعیت‌ها */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { status: "در انتظار پرداخت", count: 1, color: "bg-yellow-500" },
            { status: "در انتظار تایید", count: 1, color: "bg-blue-500" },
            { status: "در حال ارسال", count: 1, color: "bg-purple-500" },
            { status: "تحویل به پست", count: 1, color: "bg-green-500" },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow border border-gray-100">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-2xl font-bold text-gray-800">{item.count}</div>
                  <div className="text-sm text-gray-600 mt-1">{item.status}</div>
                </div>
                <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
