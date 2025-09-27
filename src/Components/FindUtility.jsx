// src/components/FindUtility.jsx
import { useState, useEffect } from "react";
import { useFilters } from "../context/FilterContext";

const FindUtility = () => {
  const { setFilters } = useFilters();
  const [ward, setWard] = useState("");
  const [service, setService] = useState("");
  const [wards, setWards] = useState([]);
  const [services, setServices] = useState([]); // ✅ NEW state for services

  useEffect(() => {
    fetch("/searchArea.json")
      .then((res) => res.json())
      .then((data) => setWards(data))
      .catch((err) => console.error("Failed to load searchArea.json:", err));

    fetch("/services.json") // ✅ Fetch services
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Failed to load services.json:", err));
  }, []);

  const handleSearch = () => {
    setFilters({ ward, service });
  };

  const handleReset = () => {
    setWard("");
    setService("");
    setFilters({ ward: "", service: "" });
  };

  return (
    <div className="bg-white shadow-md rounded p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-white"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-gray-800">
          Find Utility Vendors
        </h2>
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Ward */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-600 mb-1 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-map-pin w-4 h-4"
            >
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Ward in Ahmedabad
          </label>
          <select
            value={ward}
            onChange={(e) => setWard(e.target.value)}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="">Select ward</option>
            {wards.map((w) => (
              <option key={w.id} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* Service */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-600 mb-1 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-wrench w-4 h-4"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
            Service Type
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s.id} value={s.name.toLowerCase()}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-start items-center gap-3 mt-6">
        <button
          onClick={handleSearch}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 h-10 px-4 py-2 flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
        >
          Search Vendors
        </button>

        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FindUtility;
