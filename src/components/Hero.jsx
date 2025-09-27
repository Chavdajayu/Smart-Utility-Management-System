import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./Button";

export default function Hero() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden pt-24">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <span className="text-yellow-500 text-lg mr-2">★</span>
              <span className="text-sm font-medium text-gray-700">
                Simplifying Home & Society Management
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                Effortless Home
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Services, On Demand
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Connect instantly with verified local vendors for all your home
              and society utility needs. From plumbing to electricity, get
              trusted help at your doorstep.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-blue-600 text-lg">👥</span>
                <span className="text-sm font-medium text-gray-700">
                  1,000+ Verified Vendors
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-purple-600 text-lg">⚡</span>
                <span className="text-sm font-medium text-gray-700">
                  20+ Service Categories
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 relative">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Find a Service <span className="ml-2">→</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 hover:border-blue-400 px-8 py-6 text-lg rounded-2xl bg-white/50 backdrop-blur-sm flex items-center"
              >
                ▶ <span className="ml-2">Watch How It Works</span>
              </Button>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
              <img
                src="/vite.svg"
                alt="Smart Utility Management"
                className="rounded-2xl w-full h-64 object-cover"
              />
              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  All Your Utilities, One App
                </h3>
                <p className="text-gray-600">
                  Book, track, and manage all your home service needs from a
                  single, intuitive dashboard.
                </p>
              </div>
            </div>

            {/* Decorative Circles */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
}


// import React from 'react';
// import { Link } from 'react-router-dom';

// const Hero = () => {
//   return (
//     <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
//           <span className="block">Welcome to Our</span>
//           <span className="block text-indigo-600">Amazing Website</span>
//         </h1>
//         <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
//           This is a demo website showcasing React Router with multiple components.
//         </p>
//         <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
//           <div className="rounded-md shadow">
//             <Link
//               to="/about"
//               className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
//             >
//               Learn About Us
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;