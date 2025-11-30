import React from 'react';

export default function MedicationTable({ meds }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Medication</th>
          <th className="px-4 py-2 text-left">Dosage</th>
          <th className="px-4 py-2 text-left">Frequency</th>
          <th className="px-4 py-2 text-left">Start</th>
          <th className="px-4 py-2 text-left">End</th>
          <th className="px-4 py-2 text-left">Prescriber</th>
          <th className="px-4 py-2 text-left">Side Effects</th>
        </tr>
      </thead>
      <tbody>
        {meds.map((m, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="px-4 py-2">{m.name}</td>
            <td className="px-4 py-2">{m.dosage}</td>
            <td className="px-4 py-2">{m.freq}</td>
            <td className="px-4 py-2">{m.start}</td>
            <td className="px-4 py-2">{m.end}</td>
            <td className="px-4 py-2">{m.prescriber}</td>
            <td className="px-4 py-2">{m.side}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 