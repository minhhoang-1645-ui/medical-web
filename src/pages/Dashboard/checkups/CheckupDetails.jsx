import React from 'react';

const abnormalClass = (val, type) => {
  if (type === 'vision' && val && val !== '10/10') return 'text-red-600 font-bold';
  if (type === 'bp' && val && (val < '90/60' || val > '140/90')) return 'text-red-600 font-bold';
  return '';
};

export default function CheckupDetails({ record, onClose }) {
  if (!record) return null;
  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-lg mx-auto">
      <button onClick={onClose} className="mb-4 text-blue-600 hover:underline">&larr; Back to List</button>
      <h2 className="text-2xl font-bold mb-4">Check-up Details</h2>
      <div className="mb-2"><span className="font-semibold">Date:</span> {record.date}</div>
      <div className="mb-2"><span className="font-semibold">Examiner:</span> {record.examiner}</div>
      <div className="mb-2"><span className="font-semibold">Height:</span> {record.height} cm</div>
      <div className="mb-2"><span className="font-semibold">Weight:</span> {record.weight} kg</div>
      <div className="mb-2"><span className="font-semibold">Vision:</span> <span className={abnormalClass(record.vision, 'vision')}>{record.vision}</span></div>
      <div className="mb-2"><span className="font-semibold">Blood Pressure:</span> <span className={abnormalClass(record.bp, 'bp')}>{record.bp}</span></div>
      <div className="mb-2"><span className="font-semibold">Comments:</span> {record.comments || '-'}</div>
    </div>
  );
} 