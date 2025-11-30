import React from 'react';

export default function NoticesList({ notices }) {
  return (
    <ul className="space-y-4">
      {notices.map((n, i) => (
        <li key={i} className={`p-4 rounded-xl shadow flex flex-col bg-${n.priority === 'Urgent' ? 'red' : n.priority === 'Important' ? 'yellow' : 'gray'}-50`}>
          <div className="flex justify-between items-center mb-1">
            <span className="font-bold text-green-700">{n.type}</span>
            <span className={`text-xs font-semibold ${n.priority === 'Urgent' ? 'text-red-600' : n.priority === 'Important' ? 'text-yellow-600' : 'text-gray-500'}`}>{n.priority}</span>
          </div>
          <div className="text-gray-700 mb-1">{n.content}</div>
          <div className="text-xs text-gray-500">{n.date} • {n.status}</div>
        </li>
      ))}
    </ul>
  );
} 