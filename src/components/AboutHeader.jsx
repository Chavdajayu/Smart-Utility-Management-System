import React from 'react';

const AboutHeader = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block">About</span>
          <span className="block text-blue-600">Our Company</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Learn more about our team, our mission, and what drives us to create amazing products.
        </p>
      </div>
    </div>
  );
};

export default AboutHeader;