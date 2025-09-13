import React from 'react';


const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white p-6 flex flex-col justify-between shadow-lg">
      {/* Logo and title section */}
      <div className="flex flex-col items-center mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-4 rounded-xl flex items-center justify-center shadow-lg">
          {/* Replace with your actual logo */}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-6 h-6 text-white">
            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
          </svg>
        </div>
        <div className="mt-4 text-xl font-semibold text-gray-800">Smart Utility</div>
        <div className="text-sm text-gray-500">Ahmedabad</div>
      </div>

      {/* Navigation section */}
      <nav className="flex flex-col space-y-4 mb-6">
        <a href="/" className="text-lg text-blue-500 hover:text-blue-700 flex items-center">
          {/* Dashboard icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard w-5 h-5 mr-3">
            <rect width="7" height="9" x="3" y="3" rx="1"></rect>
            <rect width="7" height="5" x="14" y="3" rx="1"></rect>
            <rect width="7" height="9" x="14" y="12" rx="1"></rect>
            <rect width="7" height="5" x="3" y="16" rx="1"></rect>
          </svg>
          Dashboard
        </a>
        <a href="/" className="text-lg text-blue-500 hover:text-blue-700 flex items-center">
          {/* Voice Assistant icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mic w-5 h-5 mr-3">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" x2="12" y1="19" y2="22"></line>
          </svg>
          Voice Assistant
        </a>
      </nav>

      {/* User profile section */}
      <div className="mt-auto flex items-center justify-between cursor-pointer hover:bg-gray-100 p-3 rounded-lg">
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white w-10 h-10 flex items-center justify-center rounded-full">
            W
          </div>
          <div className="ml-3">
            <div className="text-sm font-semibold text-gray-800">wehibef499</div>
            <div className="text-xs text-gray-500">Customer</div>
          </div>
        </div>
        {/* Arrow icon */}
        <button className="inline-flex items-center justify-center gap-2 w-full h-10 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out w-4 h-4">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" x2="9" y1="12" y2="12"></line>
          </svg>
        </button>

      </div>
    </div>
  );
};

export default Sidebar;
