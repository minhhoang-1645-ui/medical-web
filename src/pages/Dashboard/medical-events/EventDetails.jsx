import React from 'react';
import { Pie } from 'react-chartjs-2';

export default function EventDetails({ event, onEdit, onDelete, onBack }) {
  if (!event) return null;
  const confirmed = event.participants.filter(p => p.status === 'confirmed').length;
  const absent = event.participants.filter(p => p.status === 'absent').length;
  const data = {
    labels: ['Confirmed', 'Absent'],
    datasets: [
      {
        data: [confirmed, absent],
        backgroundColor: ['#34d399', '#f87171'],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto">
      <button onClick={onBack} className="mb-4 text-blue-600 hover:underline">&larr; Back to List</button>
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-gray-900">{event.name}</h2>
        <div className="flex gap-2">
          <button onClick={() => onEdit(event)} className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Edit</button>
          <button onClick={() => onDelete(event)} className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700">Delete</button>
        </div>
      </div>
      <div className="mb-2 text-gray-700">{event.description}</div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div><span className="font-semibold">Time:</span> {event.start} - {event.end}</div>
          <div><span className="font-semibold">Location:</span> {event.location}</div>
          <div><span className="font-semibold">In Charge:</span> {event.inCharge}</div>
          <div><span className="font-semibold">Status:</span> {event.status}</div>
        </div>
        <div className="flex flex-col items-center">
          <Pie data={data} options={{ plugins: { legend: { position: 'bottom' } }, maintainAspectRatio: false }} height={120} />
          <div className="text-xs text-gray-500 mt-2">Participation</div>
        </div>
      </div>
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Participants</h3>
        <ul className="space-y-1">
          {event.participants.map(p => (
            <li key={p.id} className="flex justify-between items-center">
              <span>{p.name}</span>
              <span className={`text-xs px-2 py-1 rounded ${p.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{p.status}{p.reason ? ` (${p.reason})` : ''}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Attachments</h3>
        {event.attachments.length ? (
          <ul className="list-disc list-inside">
            {event.attachments.map((a, i) => <li key={i}><a href={`#${a}`} className="text-blue-600 hover:underline">{a}</a></li>)}
          </ul>
        ) : <div className="text-gray-500 text-sm">No attachments</div>}
      </div>
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Notes & Results</h3>
        <div className="bg-gray-50 rounded p-3 min-h-[40px]">{event.notes || <span className="text-gray-400">No notes</span>}</div>
      </div>
    </div>
  );
} 