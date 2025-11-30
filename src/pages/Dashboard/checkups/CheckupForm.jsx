import React, { useState } from 'react';

export default function CheckupForm({ record, onSave, onCancel, examinerList = [] }) {
  record = record || {};
  const [form, setForm] = useState({
    date: record.date || '',
    height: record.height || '',
    weight: record.weight || '',
    vision: record.vision || '',
    bp: record.bp || '',
    examiner: record.examiner || '',
    comments: record.comments || '',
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
      <h2 className="text-xl font-bold mb-4">{record.date ? 'Edit Check-up' : 'Add Check-up'}</h2>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Date</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Examiner</label>
          <select name="examiner" value={form.examiner} onChange={handleChange} className="w-full border rounded px-3 py-2">
            <option value="">Select Examiner</option>
            {examinerList.map(ex => <option key={ex} value={ex}>{ex}</option>)}
          </select>
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Height (cm)</label>
          <input name="height" type="number" value={form.height} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Weight (kg)</label>
          <input name="weight" type="number" value={form.weight} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Vision</label>
          <input name="vision" value={form.vision} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="e.g. 10/10" />
        </div>
        <div className="flex-1">
          <label className="block font-semibold mb-1">Blood Pressure</label>
          <input name="bp" value={form.bp} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="e.g. 120/80" />
        </div>
      </div>
      <div className="mb-4">
        <label className="block font-semibold mb-1">Comments</label>
        <textarea name="comments" value={form.comments} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={2} />
      </div>
      <div className="flex gap-2 justify-end mt-6">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Save</button>
      </div>
    </form>
  );
} 