import React, { useState } from "react";
import { Outlet } from "react-router";
import DoctorSidebar from "./DoctorSidebar";

const DoctorDashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <DoctorSidebar />
      {/* Main content */}
      <div className="flex-1 lg:pl-64">
        {/* Topbar */}
        <div className="sticky top-0 z-40 bg-white shadow-sm border-b">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
            >
              ☰
            </button>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                🔔
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-sm text-right">
                  <p className="text-gray-900 font-medium">Dr. John Doe</p>
                  <p className="text-gray-500">doctor@school.com</p>
                </div>
                <button className="p-1 rounded-full bg-gray-100 hover:bg-gray-200">
                  👨‍⚕️
                </button>
                {/* Dropdown for profile/logout/change password can be added here */}
              </div>
            </div>
          </div>
        </div>
        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DoctorDashboardLayout; 