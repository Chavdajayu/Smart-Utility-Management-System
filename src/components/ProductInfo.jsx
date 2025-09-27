import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Wrench,
  Droplets,
  Zap,
  Trash2,
  Construction,
  Wind,
  Plus,
  ArrowRight
} from "lucide-react";

const serviceCategories = [
  { name: "Plumbing", icon: Wrench, description: "Leaky faucets, clogged drains, pipe installations, and more.", color: "blue" },
  { name: "Electrical", icon: Zap, description: "Wiring issues, fixture installations, and electrical safety checks.", color: "yellow" },
  { name: "Water Management", icon: Droplets, description: "Water tank cleaning, leakage detection, and supply management.", color: "cyan" },
  { name: "Waste Management", icon: Trash2, description: "Regular garbage collection, recycling services, and bulk waste disposal.", color: "green" },
  { name: "Maintenance", icon: Construction, description: "General society and home repairs, painting, and upkeep.", color: "orange" },
  { name: "HVAC", icon: Wind, description: "AC repair, heating system maintenance, and ventilation services.", color: "purple" },
  { name: "Gas Pipeline", icon: Plus, description: "Gas leak detection, pipeline fitting, and safety inspections.", color: "red" },
  { name: "Other Services", icon: Plus, description: "Pest control, carpentry, and many more on-demand services.", color: "gray" },
];

export default function ProductInfo() {
  const [selectedCategory, setSelectedCategory] = useState(serviceCategories[0].name);

  const colors = {
    blue: "from-blue-500 to-blue-700",
    yellow: "from-yellow-400 to-yellow-600",
    cyan: "from-cyan-400 to-cyan-600",
    green: "from-green-500 to-green-700",
    orange: "from-orange-500 to-orange-700",
    purple: "from-purple-500 to-purple-700",
    red: "from-red-500 to-red-700",
    gray: "from-gray-500 to-gray-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Our Services
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive range of utility and maintenance services, all available at your fingertips.
            Find the right professional for any job, big or small.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCategories.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden text-center">
                <CardHeader>
                  <div className={`w-20 h-20 bg-gradient-to-br ${colors[service.color]} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {service.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col justify-between">
                  <p className="text-gray-600 mb-6 flex-1">
                    {service.description}
                  </p>
                  <Button
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-16 rounded-full"
                  >
                    Find a Vendor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}