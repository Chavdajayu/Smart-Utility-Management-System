// src/components/AvailableVendors.jsx
import React, { useEffect, useState } from "react";
import Card from "./Card";
import { useFilters } from "../context/FilterContext";

export default function AvailableVendors() {
  const [vendors, setVendors] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all"); // ✅ new state for filter bar
  const { filters } = useFilters();

  // All services for filter bar
  const serviceList = [
    "Plumbing",
    "Electrical Repair",
    "Waste Management",
    "Carpentry",
    "Gas",
    "Water",
    "Electrical",
    "Cleaning",
    "HVAC",
    "Roofing",
    "Painting",
    "Landscaping",
    "Maintenance",
    "Gardening",
    "Pet sitting",
    "Housekeeping",
  ];

  useEffect(() => {
    fetch("/vendors.json")
      .then((res) => res.json())
      .then((data) => setVendors(data))
      .catch((err) => console.error("Failed to load vendors.json:", err));
  }, []);

  const filteredVendors = vendors.filter((v) => {
    // ✅ Extract ward name
    const vendorWard = v.location
      ? v.location.split(",")[0].trim().toLowerCase()
      : "";

    const matchWard = filters.ward
      ? vendorWard === filters.ward.trim().toLowerCase()
      : true;

    const matchService = filters.service
      ? v.service.toLowerCase() === filters.service.trim().toLowerCase()
      : true;

    // ✅ New filter bar (activeFilter)
    const matchCategory =
      activeFilter === "all"
        ? true
        : activeFilter === "top"
        ? v.rating >= 4.5 // "TOP" vendors = high rating
        : v.service.toLowerCase() === activeFilter.toLowerCase();

    return matchWard && matchService && matchCategory;
  });

  return (
    <section className="px-6 py-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Available Vendors ({filteredVendors.length})
      </h2>

      {/* ✅ Filter Bar */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          className={`px-4 py-2 rounded-full ${
            activeFilter === "top"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveFilter("top")}
        >
          TOP
        </button>
        <button
          className={`px-4 py-2 rounded-full ${
            activeFilter === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>

        {serviceList.map((service) => (
          <button
            key={service}
            className={`px-4 py-2 rounded-full ${
              activeFilter === service
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActiveFilter(service)}
          >
            {service}
          </button>
        ))}
      </div>

      {/* ✅ Vendor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((v) => (
          <Card key={v.id} vendor={v} />
        ))}
      </div>
    </section>
  );
}
