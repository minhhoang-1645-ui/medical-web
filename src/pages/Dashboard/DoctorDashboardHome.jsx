import React, { useEffect, useState, useCallback } from "react";
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

// --- Summary Box Component ---
const SummaryBox = ({ color, icon, label, value }) => (
  <div className={`flex-1 bg-white rounded-xl shadow p-6 flex flex-col items-start border-t-4 ${color}`}>
    <div className="flex items-center mb-2">
      <span className="text-3xl mr-3">{icon}</span>
      <span className="text-lg font-semibold">{label}</span>
    </div>
    <div className="text-2xl font-bold">{value}</div>
    <button className="mt-2 text-xs text-blue-600 hover:underline">See Details</button>
  </div>
);

// --- Helper to generate random data for animation demo ---
const randomArray = (length, max = 5) => Array.from({ length }, () => Math.floor(Math.random() * max));

// --- Available Doctors ---
const AvailableDoctors = () => (
  <div className="bg-white rounded-xl shadow p-4 mb-4">
    <h3 className="font-semibold mb-2">Available Doctors</h3>
    <div className="flex items-center p-2 rounded-lg bg-purple-100 mb-2">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-400 text-white font-bold mr-3">D1</div>
      <div>
        <div className="font-medium">Doctor 1</div>
        <div className="text-xs text-gray-500">Cardiologist</div>
        <div className="text-xs text-gray-400">Available Time: Not Available</div>
      </div>
    </div>
    {/* Add more doctors as needed */}
  </div>
);

// --- Patient Reviews ---
const PatientReviews = () => (
  <div className="bg-white rounded-xl shadow p-4 mb-4">
    <h3 className="font-semibold mb-2">Patient Reviews</h3>
    <div className="text-xs text-gray-400">No Reviews</div>
  </div>
);

// --- Recent Appointments Table ---
const RecentAppointmentsTable = () => (
  <div className="bg-white rounded-xl shadow p-4 mt-4">
    <div className="flex justify-between items-center mb-2">
      <h3 className="font-semibold">Recent Appointments</h3>
      <button className="text-xs text-blue-600 hover:underline">View all</button>
    </div>
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-gray-500 border-b">
          <th className="py-1">INFO</th>
          <th className="py-1">DATE</th>
          <th className="py-1">TIME</th>
          <th className="py-1">DOCTOR</th>
          <th className="py-1">STATUS</th>
          <th className="py-1">ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td colSpan="6" className="text-center text-gray-400 py-4">No Data Found</td>
        </tr>
      </tbody>
    </table>
  </div>
);

// --- Animated Bar Chart ---
const AnimatedBarChart = () => {
  const [data, setData] = useState({
    labels: [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ],
    datasets: [
      {
        label: 'Appointment',
        data: randomArray(12, 5),
        backgroundColor: '#6366f1',
      },
      {
        label: 'Completed',
        data: randomArray(12, 5),
        backgroundColor: '#3b82f6',
      },
    ],
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        datasets: prev.datasets.map(ds => ({
          ...ds,
          data: randomArray(12, 5)
        }))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Bar
      data={data}
      options={{
        responsive: true,
        animation: {
          duration: 1000,
          easing: 'easeInOutQuart',
        },
        plugins: { legend: { position: 'top' } },
        maintainAspectRatio: false,
      }}
    />
  );
};

// --- Interactive Doughnut Chart ---
const InteractiveSummaryChart = () => {
  const [data, setData] = useState({
    labels: ['Appointments', 'Completed'],
    datasets: [
      {
        data: [2, 3],
        backgroundColor: ['#6366f1', '#3b82f6'],
        borderWidth: 2,
        hoverOffset: 16,
      },
    ],
  });

  // Animate on click: randomize data
  const handleClick = useCallback((event, elements) => {
    if (elements && elements.length > 0) {
      const idx = elements[0].index;
      alert(`Clicked on: ${data.labels[idx]}`);
      // Animate by randomizing data
      setData((prev) => ({
        ...prev,
        datasets: prev.datasets.map(ds => ({
          ...ds,
          data: randomArray(2, 5)
        }))
      }));
    }
  }, [data.labels]);

  return (
    <Doughnut
      data={data}
      options={{
        cutout: '80%', // More circular, modern look
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1200,
          easing: 'easeInOutCubic',
        },
        plugins: {
          legend: { display: true, position: 'bottom' },
          tooltip: { enabled: true },
        },
        onClick: handleClick,
        maintainAspectRatio: false,
      }}
    />
  );
};

const DoctorDashboardHome = () => {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome, Codewave</h1>
      </div>
      {/* Top: Appointment Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <SummaryBox color="border-blue-200" icon="📅" label="Appointments" value={0} />
        <SummaryBox color="border-red-200" icon="🗑️" label="Cancelled" value={0} />
        <SummaryBox color="border-yellow-200" icon="🕒" label="Pending" value={0} />
        <SummaryBox color="border-green-200" icon="✅" label="Completed" value={0} />
      </div>
      {/* Middle: Chart and Side Info */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Appointment Chart */}
        <div className="flex-1 bg-white rounded-xl shadow p-4 h-72">
          <h2 className="font-semibold mb-2">Appointments</h2>
          <div className="h-64">
            <AnimatedBarChart />
          </div>
        </div>
        {/* Right Side: Summary, Doctors, Reviews */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center">
            <div className="flex justify-between w-full items-center mb-2">
              <h3 className="font-semibold">Summary</h3>
              <button className="text-xs text-blue-600 hover:underline">See details</button>
            </div>
            <div className="w-40 h-40">
              <InteractiveSummaryChart />
            </div>
            <div className="flex justify-between w-full mt-2 text-xs">
              <span className="flex items-center"><span className="w-2 h-2 bg-black rounded-full mr-1"></span>Appointments (NaN%)</span>
              <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>Completed (NaN%)</span>
            </div>
          </div>
          <AvailableDoctors />
          <PatientReviews />
        </div>
      </div>
      {/* Bottom: Recent Appointments */}
      <RecentAppointmentsTable />
    </div>
  );
};

export default DoctorDashboardHome; 