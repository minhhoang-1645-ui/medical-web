import React from "react";

// Simple arc chart for ratings
function RatingArc({ value, max = 5 }) {
  const percent = (value / max) * 100;
  const angle = (percent / 100) * 180;
  const r = 40, cx = 50, cy = 60;
  const x = cx + r * Math.cos(Math.PI * (1 - percent / 100));
  const y = cy - r * Math.sin(Math.PI * (1 - percent / 100));
  return (
    <svg width="100" height="60" viewBox="0 0 100 60">
      <path d="M10,60 A40,40 0 0,1 90,60" fill="none" stroke="#bcdcff" strokeWidth="10" />
      <path d={`M10,60 A40,40 0 ${angle > 90 ? 1 : 0},1 ${x},${y}`} fill="none" stroke="#ffe082" strokeWidth="10" />
    </svg>
  );
}

const reviews = [
  {
    name: "Hoang Khang",
    date: "27/11/2024",
    rating: 4.0,
    comment: "good doctors"
  },
  {
    name: "Hoang Khang",
    date: "27/11/2024",
    rating: 5.0,
    comment: "very good doctors and services"
  }
];

const appointments = [
  {
    name: "Hoang Khang",
    gender: "Female",
    date: "27-11-2024",
    time: "12:30 pm",
    doctor: "Doctor 1",
    status: "Completed"
  },
  {
    name: "Hoang Khang",
    gender: "Male",
    date: "27-11-2024",
    time: "9:30 am",
    doctor: "Doctor 1",
    status: "Completed"
  }
];

const DoctorProfile = () => {
  // Demo doctor data
  const profile = {
    fullName: "DOCTOR 1",
    initials: "D1",
    address: "New Street, Doc 1",
    license: "DOC-000001",
    specialty: "Cardiologist",
    email: "doctor1@hms.com",
    phone: "1234567890",
    workingHours: "09:00 - 17:00",
    workingDays: 4,
    dateJoined: "27/11/2024",
    avatar: "",
  };
  const avgRating = 4.5;
  const ratingCount = 2;

  return (
    <div className="max-w-6xl mx-auto py-8 px-2">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Profile Card */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6 mb-8">
            {/* Avatar and Info */}
            <div className="flex flex-col items-center justify-center min-w-[120px]">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-400 flex items-center justify-center text-white text-3xl font-bold mb-2">
                {profile.initials}
              </div>
              <div className="text-xs text-gray-500 text-center">{profile.address}</div>
            </div>
            {/* Main Info */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-lg font-bold text-gray-900 mb-1">{profile.fullName}</div>
                <div className="text-xs text-gray-500 mb-1">License # <span className="font-semibold">{profile.license}</span></div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-purple-600">●</span>
                  <span className="text-sm font-medium text-gray-700">{profile.specialty}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="font-semibold">FULL</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <span className="material-icons text-base">mail</span>
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <span className="material-icons text-base">call</span>
                  <span>{profile.phone}</span>
                </div>
              </div>
              {/* Quick Stats */}
              <div className="flex flex-col gap-2 justify-center">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 rounded-lg px-3 py-2 text-center flex-1">
                    <div className="text-xs text-gray-500">Appointments</div>
                    <div className="text-lg font-bold text-blue-700">2</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg px-3 py-2 text-center flex-1">
                    <div className="text-xs text-gray-500">Working Days</div>
                    <div className="text-lg font-bold text-gray-700">{profile.workingDays}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-50 rounded-lg px-3 py-2 text-center flex-1">
                    <div className="text-xs text-gray-500">Working Hours</div>
                    <div className="text-lg font-bold text-yellow-600">{profile.workingHours}</div>
                  </div>
                  <div className="bg-green-50 rounded-lg px-3 py-2 text-center flex-1">
                    <div className="text-xs text-gray-500">Date Joined</div>
                    <div className="text-lg font-bold text-green-700">{profile.dateJoined}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Recent Appointments */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h3 className="text-lg font-bold mb-4">Recent Appointments</h3>
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-1">INFO</th>
                  <th className="py-1">DATE</th>
                  <th className="py-1">TIME</th>
                  <th className="py-1">DOCTOR</th>
                  <th className="py-1">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-1 font-semibold flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-pink-200 flex items-center justify-center text-xs font-bold text-pink-700">CP</span>
                      <span>{a.name}<br /><span className="text-xs font-normal text-gray-400">{a.gender}</span></span>
                    </td>
                    <td className="py-1">{a.date}</td>
                    <td className="py-1">{a.time}</td>
                    <td className="py-1 font-semibold text-green-700">{a.doctor}</td>
                    <td className="py-1">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Right Sidebar */}
        <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
          {/* Quick Links */}
          <div className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-bold mb-2 text-sm">Quick Links</h4>
            <div className="flex gap-2">
              <button className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-xs font-semibold">Doctor's Appointments</button>
              <button className="bg-purple-50 text-purple-800 px-3 py-1 rounded text-xs font-semibold">Apply for Leave</button>
            </div>
          </div>
          {/* Ratings */}
          <div className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-bold mb-2 text-sm">Ratings</h4>
            <div className="flex flex-col items-center">
              <RatingArc value={avgRating} />
              <div className="text-2xl font-bold mt-2">{avgRating}</div>
              <div className="text-xs text-gray-500 mb-2">of 5 max ratings</div>
              <div className="text-xs text-gray-500">Rated by {ratingCount} patients</div>
            </div>
          </div>
          {/* Patient Reviews */}
          <div className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-bold mb-2 text-sm">Patient Reviews</h4>
            <div className="flex flex-col gap-3">
              {reviews.map((r, i) => (
                <div key={i} className="border-b last:border-0 pb-2 mb-2 last:mb-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800 text-sm">{r.name}</span>
                    <span className="text-xs text-gray-400">{r.date}</span>
                    <span className="ml-auto text-yellow-500 font-bold text-xs">{'★'.repeat(Math.round(r.rating))}{'☆'.repeat(5 - Math.round(r.rating))}</span>
                  </div>
                  <div className="text-xs text-gray-600">{r.comment}</div>
                  <div className="text-xs text-gray-500 mt-1">{r.rating.toFixed(1)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile; 