import React from 'react';

const Top = () => {
  return (
    <div className="bg-white p-6 shadow-lg mb-6">
      {/* Welcome and Description */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-blue-600">Welcome back, wehibef499</h1>
        <p className="text-gray-500">Find and manage your utility services with ease</p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Pending Requests */}
        <div className="bg-orange-100 p-4 rounded-xl flex items-center justify-between shadow-md">
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Pending Requests</h3>
            <p className="text-2xl font-semibold text-orange-600">0</p>
          </div>
          <div className="bg-orange-200 p-3 rounded-xl">
            {/* Clock Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-orange-600">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-blue-100 p-4 rounded-xl flex items-center justify-between shadow-md">
          <div>
            <h3 className="text-lg font-semibold text-gray-700">In Progress</h3>
            <p className="text-2xl font-semibold text-blue-600">0</p>
          </div>
          <div className="bg-blue-200 p-3 rounded-xl">
            {/* Error Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-6 h-6 text-blue-600">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path>
              <path d="M12 9v4"></path>
              <path d="M12 17h.01"></path>
            </svg>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-green-100 p-4 rounded-xl flex items-center justify-between shadow-md">
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Completed</h3>
            <p className="text-2xl font-semibold text-green-600">0</p>
          </div>
          <div className="bg-green-200 p-3 rounded-xl">
            {/* Check Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-6 h-6 text-green-600">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="m9 12 2 2 4-4"></path>
            </svg>
          </div>
        </div>

        {/* Available Vendors */}
        <div className="bg-purple-100 p-4 rounded-xl flex items-center justify-between shadow-md">
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Available Vendors</h3>
            <p className="text-2xl font-semibold text-purple-600">52</p>
          </div>
          <div className="bg-purple-200 p-3 rounded-xl">
            {/* Growth Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up w-6 h-6 text-purple-600">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
              <polyline points="16 7 22 7 22 13"></polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Top;
