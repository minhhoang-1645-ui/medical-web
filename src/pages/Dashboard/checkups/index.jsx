import React, { useState, useMemo } from 'react';
import CheckupTable from './CheckupTable';
import CheckupForm from './CheckupForm';
import CheckupDetails from './CheckupDetails';
import mockCheckups from './mockCheckups';
import { FaPlus, FaFileExport } from 'react-icons/fa';

export default function CheckupsPage() {
  const [records, setRecords] = useState(mockCheckups);
  const [showForm, setShowForm] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);

  const examinerList = useMemo(() => Array.from(new Set(records.map(r => r.examiner).filter(Boolean))), [records]);

  // Quick stats
  const total = records.length;
  const abnormal = records.filter(r => r.vision !== '10/10' || (r.bp && (r.bp < '90/60' || r.bp > '140/90'))).length;

  const handleAdd = () => {
    setEditRecord(null);
    setShowForm(true);
  };
  const handleEdit = (rec) => {
    setEditRecord(rec);
    setShowForm(true);
  };
  const handleDelete = (rec) => {
    if (window.confirm('Delete this check-up record?')) {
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
    alert('Exporting check-up records as PDF... (demo)');
  };
  const handleView = (rec) => setViewRecord(rec);
  const handleCloseDetails = () => setViewRecord(null);

  return (
    <div className="max-w-5xl mx-auto py-8">
      {/* Header and stats */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Check-ups</h2>
          <p className="text-gray-600 max-w-xl">Record and manage periodic health check-ups. Add new check-ups, monitor abnormal results, and export records.</p>
        </div>
        <div className="flex gap-4 min-w-[180px]">
          <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Total</div>
            <div className="text-lg font-bold text-blue-700">{total}</div>
          </div>
          <div className="bg-red-50 rounded-lg px-3 py-2 text-center">
            <div className="text-xs text-gray-500">Abnormal</div>
            <div className="text-lg font-bold text-red-600">{abnormal}</div>
          </div>
        </div>
      </div>
      {/* Actions */}
      <div className="flex justify-end gap-2 mb-4">
        <button onClick={handleAdd} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"><FaPlus className="mr-2" />Add Check-up</button>
        <button onClick={handleExport} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"><FaFileExport className="mr-2" />Export PDF</button>
      </div>
      {/* Table */}
      <CheckupTable records={records} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
            <CheckupForm
              record={editRecord}
              onSave={handleSave}
              onCancel={() => setShowForm(false)}
              examinerList={examinerList}
            />
          </div>
        </div>
      )}
      {/* Details Modal */}
      {viewRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
            <CheckupDetails record={viewRecord} onClose={handleCloseDetails} />
          </div>
        </div>
      )}
    </div>
  );
} 