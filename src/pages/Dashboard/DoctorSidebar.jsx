import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import NotificationBell from "../../notifications/NotificationBell";
import NotificationSidebar from "../../notifications/NotificationSidebar";

const doctorSidebar = [
  {
    group: "MENU",
    items: [
      { name: "Dashboard", href: "/doctor-dashboard", icon: "🏠" },
      { name: "Profile", href: "/doctor-dashboard/profile", icon: "👤" },
    ],
  },
  {
    group: "MANAGE",
    items: [
      { name: "Students", href: "/doctor-dashboard/students", icon: "👶" },
      { name: "Medical Events", href: "/doctor-dashboard/medical-events", icon: "🚑" },
      { name: "Vaccinations", href: "/doctor-dashboard/vaccinations", icon: "💉" },
      { name: "Check-ups", href: "/doctor-dashboard/checkups", icon: "🩺" },
      { name: "Medications", href: "/doctor-dashboard/medications", icon: "💊" },
    ],
  },
  {
    group: "SYSTEM",
    items: [
      // Notifications will be handled by NotificationBell
      { name: "Reports", href: "/doctor-dashboard/reports", icon: "📑" },
      { name: "Settings", href: "/doctor-dashboard/settings", icon: "⚙️" },
    ],
  },
];

const DoctorSidebar = () => {
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg border-r border-gray-200 rounded-r-2xl flex flex-col">
      <div className="px-6 py-6 border-b flex items-center justify-between">
        <span className="text-lg font-bold text-gray-800 tracking-wide block mb-1">Hospital FPT</span>
        <NotificationBell onClick={() => setNotifOpen(true)} />
      </div>
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {doctorSidebar.map((group, idx) => (
          <div key={group.group} className={`mb-8 ${idx !== 0 ? 'pt-2' : ''}`}>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-3 tracking-widest">{group.group}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-3 py-2 text-sm font-normal rounded-md transition-colors ${
                      isActive
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-blue-700'
                    }`}
                  >
                    <span className="mr-3 text-lg">{item.icon}</span>
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <NotificationSidebar open={notifOpen} onClose={() => setNotifOpen(false)} />
    </aside>
  );
};

export default DoctorSidebar; 