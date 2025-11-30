import React from 'react';

export default function CheckupTable({ checkups }) {
  return (
    <table className="min-w-full bg-white rounded-xl shadow overflow-hidden mb-6">
      <thead className="bg-green-50">
        <tr>
          <th className="px-4 py-2 text-left">Year</th>
          <th className="px-4 py-2 text-left">Height (cm)</th>
          <th className="px-4 py-2 text-left">Weight (kg)</th>
          <th className="px-4 py-2 text-left">Vision</th>
          <th className="px-4 py-2 text-left">Blood Pressure</th>
        </tr>
      </thead>
      <tbody>
        {checkups.map((c, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="px-4 py-2">{c.year}</td>
            <td className="px-4 py-2">{c.height}</td>
            <td className="px-4 py-2">{c.weight}</td>
            <td className="px-4 py-2">{c.vision}</td>
            <td className="px-4 py-2">{c.bp}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 