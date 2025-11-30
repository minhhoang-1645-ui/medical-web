import React from 'react';

export default function DocumentsList({ docs }) {
  return (
    <ul className="space-y-4">
      {docs.map((d, i) => (
        <li key={i} className="p-4 rounded-xl shadow bg-white flex items-center justify-between">
          <div>
            <div className="font-bold text-green-700">{d.name}</div>
            <div className="text-xs text-gray-500">{d.type} • {d.date}</div>
          </div>
          <a href={d.url} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition text-sm" download>Download</a>
        </li>
      ))}
    </ul>
  );
} 