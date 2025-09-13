// import React from 'react';
// import Sidebar from './Components/Sidebar';
// import Top from './Components/Top';
// import FindUtility from './Components/FindUtility';
// import AvailableVendors from './Components/AvailableVendors';

// const App = () => {
//   return (
//     <div className="flex overflow-hidden">
//       {/* Sidebar */} 
//       <div className="w-64">
//         <Sidebar />
//       </div>

//       {/* Main content area (Top section) */}
//       <div className="flex-1 p-6 overflow-scroll">
//         <Top />
//         <FindUtility />
//         <AvailableVendors />
//       </div>
//     </div>
//   );
// };

// export default App;


import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './Components/Sidebar'
import Top from './Components/Top'
import FindUtility from './Components/FindUtility'
import AvailableVendors from './Components/AvailableVendors'

function App() {

  return (
    <>
      <div className="flex w-screen h-screenoverflow-hidden">
        {/* Sidebar */}
        <div className="w-64 h-screen">
          <Sidebar />
        </div>
        {/* Main content area (Top section) */}
        <div className="flex-1 p-6 overflow-scroll h-screen">
          <Top />
          <FindUtility />
          <AvailableVendors />
        </div>
      </div>
    </>
  )
}

export default App