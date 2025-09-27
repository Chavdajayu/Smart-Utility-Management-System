// src/pages/Usage.jsx
import React from "react";

const Usage = () => {
  return (
    <>
      {/* Hero Section with Video */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Simple, Fast, and Reliable
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Getting expert help for your home has never been easier. Watch our
              quick demo to see how it works.
            </p>
          </div>

          {/* Video Demo */}
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video bg-gray-900 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
              <video
                className="w-full h-full object-cover"
                poster="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&fit=crop"
                controls
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <button
                  className="inline-flex items-center justify-center gap-2 font-medium h-11 bg-white/30 backdrop-blur-sm text-white rounded-full px-8 py-8 text-lg hover:bg-white/50"
                  aria-label="Play video"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 fill-current"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="6 3 20 12 6 21 6 3"></polygon>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>

          <div className="space-y-20">
            {/* Step 1 */}
            <Step
              number="01"
              title="Select a Service"
              text="Browse our extensive list of home utility services and choose what you need."
              image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop"
              points={[
                "20+ service categories",
                "Easy-to-navigate interface",
                "Search and filter options",
              ]}
            />

            {/* Step 2 */}
            <Step
              number="02"
              title="Choose Your Vendor"
              text="View profiles, ratings, and availability of verified local professionals."
              image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop"
              points={[
                "Verified vendor profiles",
                "Community ratings & reviews",
                "Transparent pricing",
              ]}
              reverse
            />

            {/* Step 3 */}
            <Step
              number="03"
              title="Book a Time Slot"
              text="Pick a date and time that works for you and confirm your booking instantly."
              image="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=500&h=400&fit=crop"
              points={[
                "Real-time availability",
                "Instant confirmation",
                "Reschedule flexibility",
              ]}
            />

            {/* Step 4 */}
            <Step
              number="04"
              title="Relax & Rate"
              text="Our professional will arrive on time. After the job is done, pay securely and leave a review."
              image="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=400&fit=crop"
              points={[
                "In-app secure payment",
                "Real-time job tracking",
                "Rate your experience",
              ]}
              reverse
            />
          </div>
        </div>
      </section>
    </>
  );
};

const Step = ({ number, title, text, image, points, reverse }) => {
  return (
    <div
      className={`flex flex-col ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      } items-center gap-12`}
    >
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
            {number}
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
            {title}
          </h3>
        </div>
        <p className="text-lg text-gray-600 mb-6 leading-relaxed">{text}</p>
        <div className="space-y-3 mb-8">
          {points.map((point, i) => (
            <div key={i} className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="text-gray-700">{point}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <div className="relative">
          <img
            src={image}
            alt={title}
            className="rounded-3xl shadow-2xl w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Usage;
