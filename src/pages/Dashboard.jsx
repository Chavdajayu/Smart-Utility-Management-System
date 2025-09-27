// src/Pages/Dashboard.jsx
import React from 'react';
import Sidebar from "../Components/Sidebar";
import Top from "../Components/Top";
import FindUtility from "../Components/FindUtility";
import AvailableVendors from "../Components/AvailableVendors";

function Dashboard() {
  return (
    <div className="flex w-screen h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 h-screen">
        <Sidebar />
      </div>

      {/* Main content area */}
      <div className="flex-1 p-6 overflow-scroll h-screen">
        <Top />
        <FindUtility />
        <AvailableVendors />
      </div>
    </div>
  );
}

export default Dashboard;