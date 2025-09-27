// src/components/Card.jsx
import React from "react";

/**
 * Card for one vendor
 * props: vendor (object)
 */
const serviceColors = {
  "ELECTRICAL REPAIR": "bg-amber-100 text-amber-800 border-amber-200",
  PLUMBING: "bg-cyan-100 text-cyan-800 border-cyan-200",
  HVAC: "bg-red-100 text-red-800 border-red-200",
  INTERNET: "bg-purple-100 text-purple-800 border-purple-200",
  GAS: "bg-orange-100 text-orange-800 border-orange-200",
  "WASTE MANAGEMENT": "bg-green-100 text-green-800 border-green-200",
  ELECTRICITY: "bg-yellow-100 text-yellow-800 border-yellow-200",
  WATER: "bg-blue-100 text-blue-800 border-blue-200",
  CABLE: "bg-indigo-100 text-indigo-800 border-indigo-200"
};

export default function Card({ vendor = {} }) {
  const badgeClass = serviceColors[vendor.service] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 flex flex-col gap-4">
      {/* header */}
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{vendor.name}</h3>

        {vendor.verified && (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors bg-green-50 text-green-700 border-green-200">
            {/* badge-check icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
            Verified
          </div>
        )}
      </div>

      {/* service tag */}
      <div>
      <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border mb-1 ${badgeClass}`}>
        {vendor.service}
      </div>
      </div>

      {/* rating */}
      <div className="flex items-center gap-2 text-sm text-gray-800">
        <svg className="w-4 h-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.174c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.967c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.176 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.967a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/>
        </svg>
        <div className="text-gray-700 font-medium">{vendor.rating} / 5</div>
      </div>

      {/* contact lines */}
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          {/* map-pin */}
          <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span>{vendor.location}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* phone */}
          <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span>{vendor.phone}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* mail */}
          <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
            <rect width="20" height="16" x="2" y="4" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          <span>{vendor.email}</span>
        </div>
      </div>

      {/* availability */}
      {vendor.available24x7 && (
        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-800 border-green-200 w-max">
          {/* clock */}
          <svg className="w-3 h-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          24/7
        </div>
      )}

      {/* description */}
      <p className="text-sm text-gray-500">{vendor.description}</p>

      {/* schedule button */}
      <button
        className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium text-white h-10 px-4 py-2 w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 transition-all duration-200"
        onClick={() => alert(`Schedule clicked for ${vendor.name}`)}
      >
        {/* calendar */}
        <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 2v4"/>
          <path d="M16 2v4"/>
          <rect width="18" height="18" x="3" y="4" rx="2"/>
          <path d="M3 10h18"/>
        </svg>
        Schedule Service
      </button>
    </div>
  );
}
