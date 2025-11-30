import React from 'react';

export default function MedicalHistoryCard({ history }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow p-4">
        <h4 className="font-bold text-green-700 mb-2">Past Illnesses</h4>
        <ul className="list-disc list-inside text-gray-700">
          {history.illnesses.map((ill, i) => <li key={i}>{ill}</li>)}
        </ul>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <h4 className="font-bold text-green-700 mb-2">Chronic Diseases</h4>
        <ul className="list-disc list-inside text-gray-700">
          {history.chronic.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <h4 className="font-bold text-green-700 mb-2">Allergies</h4>
        <ul className="list-disc list-inside text-gray-700">
          {history.allergies.map((a, i) => <li key={i}>{a}</li>)}
        </ul>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <h4 className="font-bold text-green-700 mb-2">Family History</h4>
        <ul className="list-disc list-inside text-gray-700">
          {history.family.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </div>
    </div>
  );
} 