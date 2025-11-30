import React, { useState } from 'react';

const statusOptions = [
  'Completed',
  'Upcoming',
  'Overdue',
  'Not Vaccinated',
];

export default function VaccinationForm({ record, onSave, onCancel, doctorList = [] }) {
  record = record || {};
  const [form, setForm] = useState({
    name: record.name || '',
    date: record.date || '',
    dose: record.dose || '',
    status: record.status || 'Upcoming',
    notes: record.notes || '',
    place: record.place || '',
    doctor: record.doctor || '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">{record.name ? 'Edit Vaccination' : 'Add Vaccination'}</h2>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Vaccine Name</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Date</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Dose</label>
          <input name="dose" value={form.dose} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="w-full border rounded px-3 py-2">
            {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Doctor</label>
          <select name="doctor" value={form.doctor} onChange={handleChange} className="w-full border rounded px-3 py-2">
            <option value="">Select Doctor</option>
            {doctorList.map(doc => <option key={doc} value={doc}>{doc}</option>)}
          </select>
        </div>
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Location</label>
        <input name="place" value={form.place} onChange={handleChange} className="w-full border rounded px-3 py-2" />
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Notes</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={2} />
      </div>
      <div className="flex gap-2 justify-end mt-6">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Save</button>
      </div>
    </form>
  );
} 