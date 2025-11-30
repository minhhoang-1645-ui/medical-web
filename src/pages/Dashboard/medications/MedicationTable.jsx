import React from 'react';

const statusClass = (start, end) => {
  const now = new Date();
  const s = new Date(start);
  const e = new Date(end);
  if (now >= s && now <= e) return 'bg-blue-50';
  if (now < s) return 'bg-yellow-50';
  if (now > e) return 'bg-gray-50';
  return '';
};

export default function MedicationTable({ records, onEdit, onDelete }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Student</th>
          <th className="px-4 py-2 text-left">Medication</th>
          <th className="px-4 py-2 text-left">Dosage</th>
          <th className="px-4 py-2 text-left">Frequency</th>
          <th className="px-4 py-2 text-left">Start</th>
          <th className="px-4 py-2 text-left">End</th>
          <th className="px-4 py-2 text-left">Prescriber</th>
          <th className="px-4 py-2 text-left">Notes</th>
          <th className="px-4 py-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((rec, i) => (
          <tr key={i} className={`border-b last:border-0 ${statusClass(rec.start, rec.end)}`}>
            <td className="px-4 py-2 font-semibold">{rec.student}</td>
            <td className="px-4 py-2">{rec.name}</td>
            <td className="px-4 py-2">{rec.dosage}</td>
            <td className="px-4 py-2">{rec.frequency}</td>
            <td className="px-4 py-2">{rec.start}</td>
            <td className="px-4 py-2">{rec.end}</td>
            <td className="px-4 py-2">{rec.prescriber}</td>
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