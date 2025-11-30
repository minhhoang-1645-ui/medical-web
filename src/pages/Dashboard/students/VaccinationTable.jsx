import React from 'react';

export default function VaccinationTable({ records }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Vaccine</th>
          <th className="px-4 py-2 text-left">Date</th>
          <th className="px-4 py-2 text-left">Place</th>
          <th className="px-4 py-2 text-left">Dose</th>
          <th className="px-4 py-2 text-left">Status</th>
        </tr>
      </thead>
      <tbody>
        {records.map((rec, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="px-4 py-2">{rec.name}</td>
            <td className="px-4 py-2">{rec.date}</td>
            <td className="px-4 py-2">{rec.place}</td>
            <td className="px-4 py-2">{rec.dose}</td>
            <td className={`px-4 py-2 font-semibold ${rec.status === 'Upcoming' ? 'text-blue-600' : 'text-green-700'}`}>{rec.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 