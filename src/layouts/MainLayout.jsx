import React from "react";
import { Outlet } from "react-router";
import Header from "../component/Header";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">School Health Management</h3>
              <p className="text-gray-300">
                Connecting parents, students, and healthcare professionals to protect health every day.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-300 hover:text-yellow-400 transition">Home</a></li>
                <li><a href="/library" className="text-gray-300 hover:text-yellow-400 transition">Health Library</a></li>
                <li><a href="/blog" className="text-gray-300 hover:text-yellow-400 transition">Blog</a></li>
                <li><a href="/contact" className="text-gray-300 hover:text-yellow-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">Health Records</a></li>
                <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">Medical Checkups</a></li>
                <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">Emergency Contacts</a></li>
                <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition">Health Education</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 info@schoolhealth.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 123 Health Street, Education District</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 School Health Management. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout; 