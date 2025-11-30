import React from 'react';
import { Bar } from 'react-chartjs-2';

export default function HeightWeightChart({ checkups }) {
  const data = {
    labels: checkups.map(c => c.year),
    datasets: [
      {
        label: 'Height (cm)',
        data: checkups.map(c => c.height),
        backgroundColor: '#34d399',
      },
      {
        label: 'Weight (kg)',
        data: checkups.map(c => c.weight),
        backgroundColor: '#60a5fa',
      },
    ],
  };
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h4 className="font-bold text-green-700 mb-2">Height & Weight Over Years</h4>
      <div className="h-64">
        <Bar data={data} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
      </div>
    </div>
  );
} 