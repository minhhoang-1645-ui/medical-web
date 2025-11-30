import React, { useState } from 'react';

const statusOptions = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'finished', label: 'Finished' },
];

export default function EventForm({ event, onSave, onCancel }) {
  event = event || {};
  const [form, setForm] = useState({
    name: event.name || '',
    description: event.description || '',
    start: event.start || '',
    end: event.end || '',
    location: event.location || '',
    inCharge: event.inCharge || '',
    status: event.status || 'upcoming',
    participants: event.participants || [],
    attachments: event.attachments || [],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStatusChange = (e) => {
    setForm({ ...form, status: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{event.id ? 'Edit Event' : 'Add New Event'}</h2>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Event Name</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={3} />
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Start</label>
          <input name="start" type="datetime-local" value={form.start} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">End</label>
          <input name="end" type="datetime-local" value={form.end} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
        </div>
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Location</label>
        <input name="location" value={form.location} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Person In Charge</label>
        <input name="inCharge" value={form.inCharge} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Status</label>
        <select name="status" value={form.status} onChange={handleStatusChange} className="w-full border rounded px-3 py-2">
          {statusOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
      {/* Participants and Attachments would be handled in a real app with selectors and file uploaders */}
      <div className="flex gap-2 justify-end mt-6">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Save</button>
      </div>
    </form>
  );
} 