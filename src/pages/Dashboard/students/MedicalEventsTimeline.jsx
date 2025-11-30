import React from 'react';

export default function MedicalEventsTimeline({ events }) {
  return (
    <ol className="relative border-l-4 border-green-200 ml-4">
      {events.map((ev, i) => (
        <li key={i} className="mb-8 ml-6">
          <span className="absolute -left-4 flex items-center justify-center w-8 h-8 bg-green-100 rounded-full ring-4 ring-white">
            <span className="text-green-700 font-bold">{i + 1}</span>
          </span>
          <div className="bg-white rounded-xl shadow p-4">
            <div className="text-sm text-gray-500 mb-1">{ev.date} • {ev.type}</div>
            <div className="text-gray-900 font-medium mb-1">{ev.desc}</div>
            <div className="text-xs text-gray-500">Staff: {ev.staff}</div>
          </div>
        </li>
      ))}
    </ol>
  );
} 