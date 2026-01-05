// import React from 'react';
// import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon } from '@heroicons/react/outline';

// const LatestTickets = () => {
//   // داده‌های نمونه
//   const tickets = [
//     { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' },
//     { id: 2, title: 'خرید ناموفق', customer: 'فاطمه کریمی', status: 'in-progress', time: '۱ روز پیش' },
//     { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش' },
//     { id: 4, title: 'مشکل فنی', customer: 'سارا نظری', status: 'open', time: '۱ ساعت پیش' },
//     { id: 5, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'closed', time: '۴ روز پیش' },
//   ];

//   // رنگ وضعیت
//   const getStatusColor = (status) => {
//     const colors = {
//       'open': 'text-red-600 bg-red-100',
//       'in-progress': 'text-yellow-600 bg-yellow-100',
//       'resolved': 'text-green-600 bg-green-100',
//       'closed': 'text-gray-600 bg-gray-100',
//     };
//     return colors[status] || 'text-blue-600 bg-blue-100';
//   };

//   // آیکون وضعیت
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'open': return <ExclamationCircleIcon className="h-4 w-4 ml-1" />;
//       case 'in-progress': return <ClockIcon className="h-4 w-4 ml-1" />;
//       case 'resolved':
//       case 'closed': return <CheckCircleIcon className="h-4 w-4 ml-1" />;
//       default: return null;
//     }
//   };

//   // متن وضعیت فارسی
//   const getStatusText = (status) => {
//     const texts = {
//       'open': 'باز',
//       'in-progress': 'در حال بررسی',
//       'resolved': 'حل شده',
//       'closed': 'بسته',
//     };
//     return texts[status] || status;
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-4" dir="rtl">
//       {/* هدر ساده */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-lg font-bold text-gray-800">آخرین تیکت‌ها</h2>
//         <span className="text-sm text-gray-500">۵ تیکت</span>
//       </div>

//       {/* لیست تیکت‌ها */}
//       <div className="space-y-3">
//         {tickets.map((ticket) => (
//           <div 
//             key={ticket.id} 
//             className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//           >
//             <div className="flex justify-between items-start">
//               <div className="flex-1">
//                 <div className="flex items-center mb-1">
//                   <span className="text-sm font-medium text-blue-600 ml-2">
//                     #{ticket.id.toString().padStart(3, '0')}
//                   </span>
//                   <h3 className="text-sm font-semibold text-gray-800">{ticket.title}</h3>
//                 </div>
//                 <p className="text-xs text-gray-500 mb-2">{ticket.customer}</p>
                
//                 <div className="flex items-center justify-between">
//                   <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(ticket.status)}`}>
//                     {getStatusIcon(ticket.status)}
//                     {getStatusText(ticket.status)}
//                   </div>
//                   <span className="text-xs text-gray-400">{ticket.time}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* خلاصه وضعیت‌ها */}
//       <div className="mt-4 pt-4 border-t border-gray-200">
//         <div className="flex justify-around text-xs">
//           <div className="text-center">
//             <div className="text-red-600 font-bold">۲</div>
//             <div className="text-gray-500">باز</div>
//           </div>
//           <div className="text-center">
//             <div className="text-yellow-600 font-bold">۱</div>
//             <div className="text-gray-500">درحال بررسی</div>
//           </div>
//           <div className="text-center">
//             <div className="text-green-600 font-bold">۲</div>
//             <div className="text-gray-500">حل شده</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LatestTickets;

import React from 'react';
import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon } from '@heroicons/react/outline';

const LatestTickets = () => {
  // داده‌های نمونه
  const tickets = [
    { id: 1, title: 'مشکل در ورود به حساب', customer: 'علی محمدی', status: 'open', time: '۲ ساعت پیش' },
    { id: 2, title: 'خرید ناموفق', customer: 'فاطمه کریمی', status: 'in-progress', time: '۱ روز پیش' },
    { id: 3, title: 'درخواست بازگشت وجه', customer: 'رضا احمدی', status: 'resolved', time: '۳ روز پیش' },
    { id: 4, title: 'مشکل فنی', customer: 'سارا نظری', status: 'open', time: '۱ ساعت پیش' },
    { id: 5, title: 'سوال درباره محصول', customer: 'محمد حسینی', status: 'closed', time: '۴ روز پیش' },
  ];

  // رنگ وضعیت
  const getStatusColor = (status) => {
    const colors = {
      'open': 'text-red-600 bg-red-100',
      'in-progress': 'text-yellow-600 bg-yellow-100',
      'resolved': 'text-green-600 bg-green-100',
      'closed': 'text-gray-600 bg-gray-100',
    };
    return colors[status] || 'text-blue-600 bg-blue-100';
  };

  // آیکون وضعیت
  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <ExclamationCircleIcon className="h-4 w-4 ml-1" />;
      case 'in-progress': return <ClockIcon className="h-4 w-4 ml-1" />;
      case 'resolved':
      case 'closed': return <CheckCircleIcon className="h-4 w-4 ml-1" />;
      default: return null;
    }
  };

  // متن وضعیت فارسی
  const getStatusText = (status) => {
    const texts = {
      'open': 'باز',
      'in-progress': 'در حال بررسی',
      'resolved': 'حل شده',
      'closed': 'بسته',
    };
    return texts[status] || status;
  };

  return (
    <div className="bg-white rounded-xl shadow-xl  shadow-blue-500/40 p-4 " dir="rtl">
      {/* هدر ساده */}
      <div className=" flex  justify-between bg-blue-400 p-2 rounded-xl  rounded-br-none rounded-bl-none mb-4">
        <h2 className="text-lg font-bold text-white">آخرین تیکت‌ها</h2>
        <span className="text-sm text-gray-700">۵ تیکت</span>
      </div>
      {/* <div className="flex justify-between items-center  mb-4">
        <h2 className="text-lg font-bold text-gray-800">آخرین تیکت‌ها</h2>
        <span className="text-sm text-gray-500">۵ تیکت</span>
      </div> */}

      {/* لیست تیکت‌ها */}
      <div className="space-y-3">
        {tickets.map((ticket) => (
          <div 
            key={ticket.id} 
            className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <span className="text-sm font-medium text-blue-600 ml-2">
                    #{ticket.id.toString().padStart(3, '0')}
                  </span>
                  <h3 className="text-sm font-semibold text-gray-800">{ticket.title}</h3>
                </div>
                <p className="text-xs text-gray-500 mb-2">{ticket.customer}</p>
                
                <div className="flex items-center justify-between">
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(ticket.status)}`}>
                    {getStatusIcon(ticket.status)}
                    {getStatusText(ticket.status)}
                  </div>
                  <span className="text-xs text-gray-400">{ticket.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* خلاصه وضعیت‌ها */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-around text-xs">
          <div className="text-center">
            <div className="text-red-600 font-bold">۲</div>
            <div className="text-gray-500">باز</div>
          </div>
          <div className="text-center">
            <div className="text-yellow-600 font-bold">۱</div>
            <div className="text-gray-500">درحال بررسی</div>
          </div>
          <div className="text-center">
            <div className="text-green-600 font-bold">۲</div>
            <div className="text-gray-500">حل شده</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestTickets;
