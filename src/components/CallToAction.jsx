import React from 'react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
  return (
    <div className="bg-indigo-700">
      <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          <span className="block">Ready to dive in?</span>
          <span className="block">Learn more about our team.</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-indigo-200">
          Discover the people behind this amazing project and our mission.
        </p>
        <Link
          to="/about"
          className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto"
        >
          About Us
        </Link>
      </div>
    </div>
  );
};

export default CallToAction;