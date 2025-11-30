import React, { useState } from 'react';
import { mockStudents, mockMedicalHistory, mockMedicalEvents, mockVaccinations, mockCheckups, mockMedications, mockNotices, mockDocuments } from './students/mockData';
import StudentListSidebar from './students/StudentListSidebar';
import StudentProfileCard from './students/StudentProfileCard';
import MedicalHistoryCard from './students/MedicalHistoryCard';
import MedicalEventsTimeline from './students/MedicalEventsTimeline';
import VaccinationTable from './students/VaccinationTable';
import CheckupTable from './students/CheckupTable';
import HeightWeightChart from './students/HeightWeightChart';
import MedicationTable from './students/MedicationTable';
import NoticesList from './students/NoticesList';
import DocumentsList from './students/DocumentsList';

const tabs = [
  { label: 'Profile', render: (props) => <StudentProfileCard {...props} /> },
  { label: 'Medical History', render: () => <MedicalHistoryCard history={mockMedicalHistory} /> },
  { label: 'Medical Events', render: () => <MedicalEventsTimeline events={mockMedicalEvents} /> },
  { label: 'Vaccination Records', render: () => <VaccinationTable records={mockVaccinations} /> },
  { label: 'Annual Checkups', render: () => <>
    <CheckupTable checkups={mockCheckups} />
    <HeightWeightChart checkups={mockCheckups} />
  </> },
  { label: 'Medication Usage', render: () => <MedicationTable meds={mockMedications} /> },
  { label: 'Medical Notices', render: () => <NoticesList notices={mockNotices} /> },
  { label: 'Medical Documents', render: () => <DocumentsList docs={mockDocuments} /> },
];

export default function StudentsDashboardHome() {
  const [students, setStudents] = useState(mockStudents);
  const [selectedId, setSelectedId] = useState(students[0].id);
  const [editMode, setEditMode] = useState(false);
  const [editStudent, setEditStudent] = useState(students[0]);
  const [activeTab, setActiveTab] = useState(0);

  const selectedStudent = students.find(s => s.id === selectedId);

  const handleSelect = (id) => {
    setSelectedId(id);
    setEditMode(false);
    setEditStudent(students.find(s => s.id === id));
  };

  const handleEdit = () => {
    setEditMode(true);
    setEditStudent(selectedStudent);
  };

  const handleCancel = () => {
    setEditMode(false);
    setEditStudent(selectedStudent);
  };

  const handleSave = () => {
    setStudents(students.map(s => s.id === editStudent.id ? editStudent : s));
    setEditMode(false);
  };

  const handleChange = (e) => {
    setEditStudent({ ...editStudent, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex gap-6">
      {/* Student List Sidebar */}
      <StudentListSidebar students={students} selectedId={selectedId} onSelect={handleSelect} />
      {/* Main Content */}
      <div className="flex-1">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 rounded-xl shadow p-4 flex flex-col items-center">
            <div className="text-2xl font-bold text-green-700 mb-1">Last Check-up</div>
            <div className="text-gray-700">2024-05-30</div>
          </div>
          <div className="bg-blue-50 rounded-xl shadow p-4 flex flex-col items-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">Upcoming Vaccination</div>
            <div className="text-gray-700">2024-06-15</div>
          </div>
          <div className="bg-red-50 rounded-xl shadow p-4 flex flex-col items-center">
            <div className="text-2xl font-bold text-red-700 mb-1">Health Warnings</div>
            <div className="text-gray-700">None</div>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex space-x-4 border-b mb-4">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              className={`py-2 px-4 ${activeTab === idx ? 'border-b-2 border-green-600 text-green-700 font-bold' : 'text-gray-600'}`}
              onClick={() => setActiveTab(idx)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Active Tab Content */}
        <div className="bg-white rounded-xl shadow p-6 min-h-[200px]">
          {tabs[activeTab].render({
            student: editMode ? editStudent : selectedStudent,
            editMode,
            onEdit: handleEdit,
            onCancel: handleCancel,
            onSave: handleSave,
            onChange: handleChange,
          })}
        </div>
      </div>
    </div>
  );
} 