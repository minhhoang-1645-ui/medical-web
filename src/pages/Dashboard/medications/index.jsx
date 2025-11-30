import React, { useState, useMemo } from 'react';
import MedicationTable from './MedicationTable';
import MedicationForm from './MedicationForm';
import mockMedications from './mockMedications';
import { FaPlus, FaFileExport } from 'react-icons/fa';

export default function MedicationsPage() {
  const [records, setRecords] = useState(mockMedications);
  const [showForm, setShowForm] = useState(false);
  const [editRecord, setEditRecord] = useState(null);

  const studentList = useMemo(() => Array.from(new Set(records.map(r => r.student).filter(Boolean))), [records]);
  const prescriberList = useMemo(() => Array.from(new Set(records.map(r => r.prescriber).filter(Boolean))), [records]);

  // Quick stats
  const total = records.length;
  const ongoing = records.filter(r => {
    const now = new Date();
    return now >= new Date(r.start) && now <= new Date(r.end);
  }).length;
  const upcoming = records.filter(r => new Date(r.start) > new Date()).length;

  const handleAdd = () => {
    setEditRecord(null);
    setShowForm(true);
  };
  const handleEdit = (rec) => {
    setEditRecord(rec);
    setShowForm(true);
  };
  const handleDelete = (rec) => {
    if (window.confirm('Delete this medication record?')) {
      setRecords(records.filter(r => r !== rec));
    }
  };
  const handleSave = (form) => {
    if (editRecord) {
      setRecords(records.map(r => r === editRecord ? { ...editRecord, ...form } : r));
    } else {
      setRecords([...records, form]);
    }
    setShowForm(false);
    setEditRecord(null);
  };
  const handleExport = () => {
    alert('Exporting medication records as PDF... (demo)');
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-2">
      {/* Header and stats */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Medications</h2>
          <p className="text-gray-600 max-w-xl">Track student medication use, prescriptions, and special treatments. Add new medications, monitor ongoing treatments, and export records.</p>
        </div>
        <div className="flex gap-4 min-w-[220px]">
          <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Total</div>
            <div className="text-lg font-bold text-blue-700">{total}</div>
          </div>
          <div className="bg-green-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Ongoing</div>
            <div className="text-lg font-bold text-green-700">{ongoing}</div>
          </div>
          <div className="bg-yellow-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Upcoming</div>
            <div className="text-lg font-bold text-yellow-600">{upcoming}</div>
          </div>
        </div>
      </div>
      {/* Actions */}
      <div className="flex justify-end gap-2 mb-4">
        <button onClick={handleAdd} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"><FaPlus className="mr-2" />Add Medication</button>
        <button onClick={handleExport} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"><FaFileExport className="mr-2" />Export PDF</button>
      </div>
      {/* Table */}
      <MedicationTable records={records} onEdit={handleEdit} onDelete={handleDelete} />
      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
            <MedicationForm
              record={editRecord}
              onSave={handleSave}
              onCancel={() => setShowForm(false)}
              studentList={studentList}
              prescriberList={prescriberList}
            />
          </div>
        </div>
      )}
    </div>
  );
} 