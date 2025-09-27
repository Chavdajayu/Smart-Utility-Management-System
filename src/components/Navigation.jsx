import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center">
    <nav className="max-w-6xl w-full items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/20 gap-55">
      <div className="items-center mx-auto px-6 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/Home" className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                {/* Hammer icon simplified to emoji */}
                <span className="text-white text-lg">🔨</span>
              </div>
              <span className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ProductFlow
              </span>
            </Link>
          </div>

          {/* Center Menu */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-2">
            <Link
              to="/Home"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-blue-600 hover:bg-blue-50 text-blue-700 bg-blue-100"
            >
              Home
            </Link>
            <Link
              to="/ProductInfo"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-blue-600 hover:bg-blue-50 text-gray-700"
              >
              Services
            </Link>
            <Link
              to="/Usage"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-blue-600 hover:bg-blue-50 text-gray-700"
              >
              How It Works
            </Link>
            <Link
              to="/Partner"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-blue-600 hover:bg-blue-50 text-gray-700"
              >
              For Vendors
            </Link>
            <Link
              to="/Contact"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-blue-600 hover:bg-blue-50 text-gray-700"
              >
              Contact
            </Link>
          </div>

          {/* Right Login Button */}
          <div className="hidden md:flex flex-shrink-0">
            <Link 
             to="/Login"
             className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Log In
            </Link>
 

          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex-shrink-0">
            <button className="text-gray-700 hover:text-blue-600">
              {/* Simple Hamburger Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <line x1="4" y1="6" x2="20" y2="6" strokeWidth="2" />
                <line x1="4" y1="12" x2="20" y2="12" strokeWidth="2" />
                <line x1="4" y1="18" x2="20" y2="18" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
    </div>
  );
};

export default Navigation;