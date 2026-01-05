
import React from 'react';
import { 
  EyeIcon, 
  XIcon, 
  ReplyIcon 
} from '@heroicons/react/outline';

const TicketsTable = ({ tickets, onViewTicket }) => {
  const getPriorityBadge = (priority) => {
    const classes = {
      urgent: 'bg-red-100 text-red-800',
      high: 'bg-orange-100 text-orange-800',
      normal: 'bg-blue-100 text-blue-800',
      low: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      urgent: 'ضروری',
      high: 'بالا',
      normal: 'عادی',
      low: 'کم',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${classes[priority] || classes.normal}`}>
        {labels[priority] || 'عادی'}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const classes = {
      open: 'bg-yellow-100 text-yellow-800',
      answered: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      open: 'باز',
      answered: 'پاسخ‌داده شده',
      closed: 'بسته',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${classes[status] || classes.open}`}>
        {labels[status] || 'باز'}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right">
        <thead>
          <tr className="bg-gray-50">
            <th className="py-3 px-4 font-semibold text-gray-700">ID</th>
            <th className="py-3 px-4 font-semibold text-gray-700">موضوع</th>
            <th className="py-3 px-4 font-semibold text-gray-700">کاربر</th>
            <th className="py-3 px-4 font-semibold text-gray-700">دپارتمان</th>
            <th className="py-3 px-4 font-semibold text-gray-700">اولویت</th>
            <th className="py-3 px-4 font-semibold text-gray-700">وضعیت</th>
            <th className="py-3 px-4 font-semibold text-gray-700">آخرین بروزرسانی</th>
            <th className="py-3 px-4 font-semibold text-gray-700">عملیات</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {tickets.map((ticket) => (
            <tr 
              key={ticket.id} 
              className={`hover:bg-gray-50 ${
                ticket.priority === 'urgent' ? 'bg-red-50' : ''
              }`}
            >
              <td className="py-4 px-4 font-medium text-gray-900">{ticket.id}</td>
              <td className="py-4 px-4">
                <div className="max-w-xs truncate" title={ticket.subject}>
                  {ticket.subject}
                </div>
              </td>
              <td className="py-4 px-4">{ticket.user}</td>
              <td className="py-4 px-4">{ticket.department}</td>
              <td className="py-4 px-4">{getPriorityBadge(ticket.priority)}</td>
              <td className="py-4 px-4">{getStatusBadge(ticket.status)}</td>
              <td className="py-4 px-4 text-gray-600">{ticket.lastUpdate}</td>
              <td className="py-4 px-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <button
                    onClick={() => onViewTicket(ticket)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="مشاهده"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                  <button
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all"
                    title="پاسخ"
                  >
                    <ReplyIcon className="h-5 w-5" />
                  </button>
                  <button
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="بستن"
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {tickets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">هیچ تیکتی یافت نشد</p>
        </div>
      )}
    </div>
  );
};

export default TicketsTable;