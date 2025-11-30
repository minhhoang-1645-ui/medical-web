import React, { useState } from 'react';

export default function MedicationForm({ record, onSave, onCancel, studentList = [], prescriberList = [] }) {
  record = record || {};
  const [form, setForm] = useState({
    student: record.student || '',
    name: record.name || '',
    dosage: record.dosage || '',
    frequency: record.frequency || '',
    start: record.start || '',
    end: record.end || '',
    prescriber: record.prescriber || '',
    notes: record.notes || '',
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
      <h2 className="text-xl font-bold mb-4">{record.name ? 'Edit Medication' : 'Add Medication'}</h2>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Student</label>
          <select name="student" value={form.student} onChange={handleChange} className="w-full border rounded px-3 py-2">
            <option value="">Select Student</option>
            {studentList.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Prescriber</label>
          <select name="prescriber" value={form.prescriber} onChange={handleChange} className="w-full border rounded px-3 py-2">
            <option value="">Select Prescriber</option>
            {prescriberList.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Medication Name</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Dosage</label>
          <input name="dosage" value={form.dosage} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Frequency</label>
          <input name="frequency" value={form.frequency} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Start</label>
          <input name="start" type="date" value={form.start} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">End</label>
          <input name="end" type="date" value={form.end} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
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