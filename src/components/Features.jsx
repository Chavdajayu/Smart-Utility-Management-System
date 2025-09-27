import { Search, ShieldCheck, CalendarClock, MapPin, AppWindow, Receipt } from "lucide-react";

const features = [
  {
    title: "Instant Vendor Booking",
    description: "Find and book verified local professionals for any utility service in seconds.",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop",
    icon: Search,
  },
  {
    title: "Verified Professionals",
    description: "All vendors on our platform are background-checked and rated by the community.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    icon: ShieldCheck,
  },
  {
    title: "Schedule On Your Time",
    description: "Choose a time slot that fits your schedule. No more waiting around.",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=300&fit=crop",
    icon: CalendarClock,
  },
  {
    title: "Real-Time Tracking",
    description: "Track your service provider's arrival in real-time on the map.",
    image: "https://images.unsplash.com/photo-1596205934638-3330f28a3f81?w=400&h=300&fit=crop",
    icon: MapPin,
  },
  {
    title: "All Services in One App",
    description: "From plumbing to pest control, manage everything from a single, easy-to-use application.",
    image: "https://images.unsplash.com/photo-1581094371912-259a1e05e557?w=400&h=300&fit=crop",
    icon: AppWindow,
  },
  {
    title: "Transparent Pricing",
    description: "Get upfront quotes before you book. No hidden fees, no surprises.",
    image: "https://images.unsplash.com/photo-1579621970795-87f54f2c5f59?w=400&h=300&fit=crop",
    icon: Receipt,
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Why You'll Love ProductFlow
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built a platform to take the hassle out of home and society maintenance. Here's what makes us different.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full relative">
                {/* Feature Image */}
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title + Description */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// import React from "react";

// const features = [
//   {
//     icon: "🔍",
//     title: "Instant Vendor Booking",
//     description:
//       "Find and book verified local professionals for any utility service in seconds.",
//     image: "/vite.svg",
//   },
//   {
//     icon: "🛡️",
//     title: "Verified Professionals",
//     description:
//       "All vendors on our platform are background-checked and rated by the community.",
//     image: "/vite.svg",
//   },
//   {
//     icon: "📅",
//     title: "Schedule On Your Time",
//     description:
//       "Choose a time slot that fits your schedule. No more waiting around.",
//     image: "/vite.svg",
//   },
//   {
//     icon: "📍",
//     title: "Real-Time Tracking",
//     description:
//       "Track your service provider's arrival in real-time on the map.",
//     image: "/vite.svg",
//   },
// ];

// const Features = () => {
//   return (
//     <div className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center">
//           <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Features</h2>
//           <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
//             Everything You Need for Home Services
//           </p>
//           <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
//             Our platform makes finding and booking utility services simple, reliable, and stress-free.
//           </p>
//         </div>

//         <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//           {features.map((feature) => (
//             <div key={feature.title} className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
//               <div className="h-48 overflow-hidden">
//                 <img
//                   src={feature.image}
//                   alt={feature.title}
//                   className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
//                 />
//               </div>
//               <div className="p-6">
//                 <div className="inline-block p-3 rounded-full bg-blue-50 text-blue-600 mb-4">
//                   <span className="text-2xl">{feature.icon}</span>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
//                 <p className="text-gray-600">{feature.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Features;