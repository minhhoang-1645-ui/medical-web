import React from "react";

const DashboardHome = () => {
  const stats = [
    { label: "Total Students", value: "1,234", change: "+12%", icon: "👥" },
    { label: "Health Records", value: "1,180", change: "+8%", icon: "📋" },
    { label: "This Month Checkups", value: "156", change: "+23%", icon: "🏥" },
    { label: "Pending Reports", value: "23", change: "-5%", icon: "📊" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your school health management.</p>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <span className="text-2xl mr-3">➕</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Add New Student</p>
              <p className="text-sm text-gray-600">Register a new student</p>
            </div>
          </button>
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <span className="text-2xl mr-3">📋</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Health Records</p>
              <p className="text-sm text-gray-600">View all health records</p>
            </div>
          </button>
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <span className="text-2xl mr-3">📊</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Generate Report</p>
              <p className="text-sm text-gray-600">Create health reports</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome; 