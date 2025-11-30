import React from 'react';

export default function StudentListSidebar({ students, selectedId, onSelect }) {
  return (
    <aside className="w-64 bg-white rounded-xl shadow p-4 h-fit self-start">
      <h3 className="text-lg font-bold text-green-700 mb-4">Students</h3>
      <ul className="space-y-2">
        {students.map(student => (
          <li
            key={student.id}
            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition ${selectedId === student.id ? 'bg-green-50 border-l-4 border-green-500' : 'hover:bg-gray-50'}`}
            onClick={() => onSelect(student.id)}
          >
            <img src={student.photo} alt={student.fullName} className="w-10 h-10 rounded-full object-cover border-2 border-green-200" />
            <div className="flex-1">
              <div className="font-semibold text-gray-900 text-sm">{student.fullName}</div>
              <div className="text-xs text-gray-500">{student.class} • {student.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
} 