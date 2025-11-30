import React, { useMemo, useState } from 'react';
import { FaEdit, FaTrash, FaPlus, FaFileExport, FaFilter } from 'react-icons/fa';
import { Pie } from 'react-chartjs-2';

const statusColors = {
  finished: 'bg-green-100 text-green-700',
  ongoing: 'bg-yellow-100 text-yellow-700',
  upcoming: 'bg-blue-100 text-blue-700',
};

const getMonth = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.getMonth() + 1;
};

export default function EventList({ events, onAdd, onEdit, onDelete, onExport, onView }) {
  const [filter, setFilter] = useState({ status: '', doctor: '', month: '' });

  // Quick stats
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const eventsThisMonth = events.filter(ev => getMonth(ev.start) === currentMonth);
  const completedThisMonth = eventsThisMonth.filter(ev => ev.status === 'finished');
  const statusCounts = useMemo(() => {
    return events.reduce((acc, ev) => {
      acc[ev.status] = (acc[ev.status] || 0) + 1;
      return acc;
    }, {});
  }, [events]);
  const doctorList = Array.from(new Set(events.map(ev => ev.inCharge)));

  // Chart data
  const chartData = {
    labels: ['Upcoming', 'Ongoing', 'Finished'],
    datasets: [
      {
        data: [statusCounts.upcoming || 0, statusCounts.ongoing || 0, statusCounts.finished || 0],
        backgroundColor: ['#3b82f6', '#fbbf24', '#22c55e'],
        borderWidth: 2,
      },
    ],
  };

  // Filtering
  const filteredEvents = events.filter(ev => {
    const matchStatus = filter.status ? ev.status === filter.status : true;
    const matchDoctor = filter.doctor ? ev.inCharge === filter.doctor : true;
    const matchMonth = filter.month ? getMonth(ev.start) === Number(filter.month) : true;
    return matchStatus && matchDoctor && matchMonth;
  });
  const isEmpty = filteredEvents.length === 0;

  return (
    <div className="bg-white rounded-xl shadow p-6">
      {/* Header Section */}
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Medical Events</h2>
          <p className="text-gray-600 max-w-xl">Organize, monitor, and update all school medical events. Add new events, track participation, and export reports easily.</p>
        </div>
        <div className="flex flex-col items-end gap-2 min-w-[220px]">
          <div className="flex gap-4 mb-2">
            <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
              <div className="text-xs text-gray-500">Events this month</div>
              <div className="text-lg font-bold text-blue-700">{eventsThisMonth.length}</div>
            </div>
            <div className="bg-green-50 rounded-lg px-3 py-2 text-center">
              <div className="text-xs text-gray-500">Completed</div>
              <div className="text-lg font-bold text-green-700">{completedThisMonth.length}</div>
            </div>
          </div>
          <div className="w-28 h-28">
            <Pie data={chartData} options={{ plugins: { legend: { display: false } }, maintainAspectRatio: false }} />
            <div className="flex justify-between text-xs mt-1">
              <span className="text-blue-600">Upcoming</span>
              <span className="text-yellow-600">Ongoing</span>
              <span className="text-green-600">Finished</span>
            </div>
          </div>
        </div>
      </div>
      {/* Advanced Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 bg-gray-50 rounded-lg p-4">
        <div className="flex gap-4 flex-wrap">
          <div>
            <label className="block text-xs font-semibold mb-1">Status</label>
            <select value={filter.status} onChange={e => setFilter(f => ({ ...f, status: e.target.value }))} className="border rounded px-2 py-1">
              <option value="">All</option>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="finished">Finished</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Doctor</label>
            <select value={filter.doctor} onChange={e => setFilter(f => ({ ...f, doctor: e.target.value }))} className="border rounded px-2 py-1">
              <option value="">All</option>
              {doctorList.map(doc => <option key={doc} value={doc}>{doc}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Month</label>
            <select value={filter.month} onChange={e => setFilter(f => ({ ...f, month: e.target.value }))} className="border rounded px-2 py-1">
              <option value="">All</option>
              {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
            </select>
          </div>
        </div>
        <button onClick={() => setFilter({ status: '', doctor: '', month: '' })} className="flex items-center gap-2 px-3 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm mt-2 md:mt-0"><FaFilter />Clear Filters</button>
      </div>
      <div className="flex justify-between items-center mb-6">
        <div></div>
        <div className="flex gap-2">
          <button onClick={onAdd} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"><FaPlus className="mr-2" />Add Event</button>
          <button onClick={onExport} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"><FaFileExport className="mr-2" />Export</button>
        </div>
      </div>
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
          <img src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png" alt="No events" className="w-32 h-32 mb-4 opacity-70" />
          <div className="text-lg font-semibold mb-2">No medical events yet</div>
          <div className="mb-4">Click <span className="font-bold text-green-700">Add Event</span> to create your first medical event.</div>
          <button onClick={onAdd} className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-lg"><FaPlus className="mr-2" />Add Event</button>
        </div>
      ) : (
        <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
          <thead className="bg-green-50">
            <tr>
              <th className="px-4 py-2 text-left">Event Name</th>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Location</th>
              <th className="px-4 py-2 text-left">In Charge</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Participants</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.map((ev, i) => (
              <tr key={i} className="border-b last:border-0 hover:bg-gray-50 cursor-pointer" onClick={() => onView(ev)}>
                <td className="px-4 py-2 font-semibold">{ev.name}</td>
                <td className="px-4 py-2">{ev.start} - {ev.end}</td>
                <td className="px-4 py-2">{ev.location}</td>
                <td className="px-4 py-2">{ev.inCharge}</td>
                <td className={`px-4 py-2 font-semibold`}><span className={`px-2 py-1 rounded ${statusColors[ev.status]}`}>{ev.status}</span></td>
                <td className="px-4 py-2">{ev.participants.length}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button onClick={e => { e.stopPropagation(); onEdit(ev); }} className="text-blue-600 hover:text-blue-800"><FaEdit /></button>
                  <button onClick={e => { e.stopPropagation(); onDelete(ev); }} className="text-red-600 hover:text-red-800"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
} 