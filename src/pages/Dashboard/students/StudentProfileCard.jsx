import React from 'react';

export default function StudentProfileCard({ student, editMode, onEdit, onCancel, onSave, onChange }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row gap-6 items-center">
      <img
        src={student.photo}
        alt="Student"
        className="w-32 h-32 rounded-full border-4 border-green-300 object-cover shadow"
      />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-lg font-bold text-gray-900 mb-1">{editMode ? (
            <input className="border rounded px-2 py-1 w-full" name="fullName" value={student.fullName} onChange={onChange} />
          ) : student.fullName}</div>
          <div className="text-gray-600 mb-1">Student Code: <span className="font-medium text-gray-800">{student.studentCode}</span></div>
          <div className="text-gray-600 mb-1">Class: <span className="font-medium text-gray-800">{editMode ? (
            <input className="border rounded px-2 py-1 w-20" name="class" value={student.class} onChange={onChange} />
          ) : student.class}</span></div>
          <div className="text-gray-600 mb-1">Gender: <span className="font-medium text-gray-800">{editMode ? (
            <select className="border rounded px-2 py-1" name="gender" value={student.gender} onChange={onChange}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          ) : student.gender}</span></div>
          <div className="text-gray-600 mb-1">Date of Birth: <span className="font-medium text-gray-800">{editMode ? (
            <input type="date" className="border rounded px-2 py-1" name="dob" value={student.dob} onChange={onChange} />
          ) : student.dob}</span></div>
          <div className="text-gray-600 mb-1">Status: <span className={`font-medium ${student.status === 'Studying' ? 'text-green-700' : 'text-yellow-700'}`}>{editMode ? (
            <select className="border rounded px-2 py-1" name="status" value={student.status} onChange={onChange}>
              <option>Studying</option><option>Temporarily Absent</option><option>Transferred</option>
            </select>
          ) : student.status}</span></div>
        </div>
        <div>
          <div className="text-gray-600 mb-1">Parent Phone: <span className="font-medium text-gray-800">{editMode ? (
            <input className="border rounded px-2 py-1 w-full" name="parentPhone" value={student.parentPhone} onChange={onChange} />
          ) : student.parentPhone}</span></div>
          <div className="text-gray-600 mb-1">Parent Email: <span className="font-medium text-gray-800">{editMode ? (
            <input className="border rounded px-2 py-1 w-full" name="parentEmail" value={student.parentEmail} onChange={onChange} />
          ) : student.parentEmail}</span></div>
          <div className="text-gray-600 mb-1">School: <span className="font-medium text-gray-800">{student.school}</span></div>
          <div className="text-gray-600 mb-1">School Year: <span className="font-medium text-gray-800">{student.schoolYear}</span></div>
          <div className="text-gray-600 mb-1">Homeroom Teacher: <span className="font-medium text-gray-800">{editMode ? (
            <input className="border rounded px-2 py-1 w-full" name="homeroomTeacher" value={student.homeroomTeacher} onChange={onChange} />
          ) : student.homeroomTeacher}</span></div>
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        {editMode ? (
          <>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition" onClick={onSave}>Save</button>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition" onClick={onCancel}>Cancel</button>
          </>
        ) : (
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition" onClick={onEdit}>Edit</button>
        )}
      </div>
    </div>
  );
} 