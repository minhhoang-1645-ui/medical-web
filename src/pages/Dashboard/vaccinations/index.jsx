import React, { useState, useMemo } from 'react';
import VaccinationTable from './VaccinationTable';
import VaccinationForm from './VaccinationForm';
import mockVaccinations from './mockVaccinations';
import { FaPlus, FaFileExport } from 'react-icons/fa';

export default function VaccinationsPage() {
  const [records, setRecords] = useState(mockVaccinations);
  const [showForm, setShowForm] = useState(false);
  const [editRecord, setEditRecord] = useState(null);

  const doctorList = useMemo(() => Array.from(new Set(records.map(r => r.doctor).filter(Boolean))), [records]);

  // Quick stats
  const total = records.length;
  const completed = records.filter(r => r.status === 'Completed').length;
  const overdue = records.filter(r => r.status === 'Overdue').length;
  const upcoming = records.filter(r => r.status === 'Upcoming').length;

  const handleAdd = () => {
    setEditRecord(null);
    setShowForm(true);
  };
  const handleEdit = (rec) => {
    setEditRecord(rec);
    setShowForm(true);
  };
  const handleDelete = (rec) => {
    if (window.confirm('Delete this vaccination record?')) {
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
    alert('Exporting vaccination history as PDF... (demo)');
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      {/* Header and stats */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Vaccinations</h2>
          <p className="text-gray-600 max-w-xl">Track student vaccination history and schedule. Add new vaccinations, monitor status, and export records for parents.</p>
        </div>
        <div className="flex gap-4 min-w-[220px]">
          <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Total</div>
            <div className="text-lg font-bold text-blue-700">{total}</div>
          </div>
          <div className="bg-green-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Completed</div>
            <div className="text-lg font-bold text-green-700">{completed}</div>
          </div>
          <div className="bg-yellow-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Upcoming</div>
            <div className="text-lg font-bold text-yellow-600">{upcoming}</div>
          </div>
          <div className="bg-red-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Overdue</div>
            <div className="text-lg font-bold text-red-600">{overdue}</div>
          </div>
        </div>
      </div>
      {/* Actions */}
      <div className="flex justify-end gap-2 mb-4">
        <button onClick={handleAdd} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"><FaPlus className="mr-2" />Add Vaccination</button>
        <button onClick={handleExport} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"><FaFileExport className="mr-2" />Export PDF</button>
      </div>
      {/* Table */}
      <VaccinationTable records={records} onEdit={handleEdit} onDelete={handleDelete} />
      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
            <VaccinationForm
              record={editRecord}
              onSave={handleSave}
              onCancel={() => setShowForm(false)}
              doctorList={doctorList}
            />
          </div>
        </div>
      )}
    </div>
  );
} 