import React from 'react';

const statusColors = {
  Completed: 'text-green-700',
  Upcoming: 'text-blue-600',
  Overdue: 'text-red-600',
  'Not Vaccinated': 'text-gray-500',
};

export default function VaccinationTable({ records, onEdit, onDelete }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Vaccine</th>
          <th className="px-4 py-2 text-left">Date</th>
          <th className="px-4 py-2 text-left">Dose</th>
          <th className="px-4 py-2 text-left">Status</th>
          <th className="px-4 py-2 text-left">Location</th>
          <th className="px-4 py-2 text-left">Doctor</th>
          <th className="px-4 py-2 text-left">Notes</th>
          <th className="px-4 py-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((rec, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="px-4 py-2 font-semibold">{rec.name}</td>
            <td className="px-4 py-2">{rec.date}</td>
            <td className="px-4 py-2">{rec.dose}</td>
            <td className={`px-4 py-2 font-semibold ${statusColors[rec.status] || ''}`}>{rec.status}</td>
            <td className="px-4 py-2">{rec.place}</td>
            <td className="px-4 py-2">{rec.doctor}</td>
            <td className="px-4 py-2">{rec.notes || '-'}</td>
            <td className="px-4 py-2 flex gap-2">
              <button onClick={() => onEdit(rec)} className="text-blue-600 hover:text-blue-800">Edit</button>
              <button onClick={() => onDelete(rec)} className="text-red-600 hover:text-red-800">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 