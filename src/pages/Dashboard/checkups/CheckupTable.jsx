import React from 'react';

const abnormalClass = (val, type) => {
  if (type === 'vision' && val && val !== '10/10') return 'text-red-600 font-bold';
  if (type === 'bp' && val && (val < '90/60' || val > '140/90')) return 'text-red-600 font-bold';
  return '';
};

export default function CheckupTable({ records, onView, onEdit, onDelete }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Date</th>
          <th className="px-4 py-2 text-left">Height (cm)</th>
          <th className="px-4 py-2 text-left">Weight (kg)</th>
          <th className="px-4 py-2 text-left">Vision</th>
          <th className="px-4 py-2 text-left">Blood Pressure</th>
          <th className="px-4 py-2 text-left">Examiner</th>
          <th className="px-4 py-2 text-left">Comments</th>
          <th className="px-4 py-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((rec, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="px-4 py-2 font-semibold">{rec.date}</td>
            <td className="px-4 py-2">{rec.height}</td>
            <td className="px-4 py-2">{rec.weight}</td>
            <td className={`px-4 py-2 ${abnormalClass(rec.vision, 'vision')}`}>{rec.vision}</td>
            <td className={`px-4 py-2 ${abnormalClass(rec.bp, 'bp')}`}>{rec.bp}</td>
            <td className="px-4 py-2">{rec.examiner}</td>
            <td className="px-4 py-2">{rec.comments || '-'}</td>
            <td className="px-4 py-2 flex gap-2">
              <button onClick={() => onView(rec)} className="text-blue-600 hover:text-blue-800">View</button>
              <button onClick={() => onEdit(rec)} className="text-green-600 hover:text-green-800">Edit</button>
              <button onClick={() => onDelete(rec)} className="text-red-600 hover:text-red-800">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 