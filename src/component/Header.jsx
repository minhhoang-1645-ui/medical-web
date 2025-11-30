import React, { useState } from "react";
import { Link } from "react-router";

const Header = () => {
  const [MenuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!MenuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Health Library", path: "/library" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
    { label: "Service", path: "/services" }, // Added Service link
  ];

  return (
    <header
      className="bg-white  sticky top-0 z-50 font-sans shadow-sm"
      style={{ fontFamily: "Inter, Segoe UI, Arial, sans-serif" }}
    >
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center ">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-blue-500 leading-tight">
            
            School Health Management
          </h1>
        </div>
        <nav
          aria-label="primary navigation "
          className="flex-1 flex justify-center"
        >
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:ring-blue-600 focus:rounded text-base font-semibold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center space-x-2">
          <Link
            to="/login"
            onClick={closeMenu}
            aria-label="Login"
            className="bg-white border-2 border-blue-300 px-8 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-full focus:outline-none focus:ring-pink-600 focus:rounded text-base font-semibold"
          >
            Login
          </Link>
          <Link
            to="/dashboard-public"
            onClick={closeMenu}
            aria-label="Go to Public Dashboard"
            className="bg-white border-2 border-green-300 px-8 py-2 text-gray-700 hover:text-green-600 transition-colors duration-200 rounded-full focus:outline-none focus:ring-green-600 focus:rounded text-base font-semibold"
          >
            Public Dashboard (Test)
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Header;
