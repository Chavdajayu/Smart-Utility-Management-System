import React from 'react';

const Mission = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Mission</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Building the future of web development
          </p>
        </div>
        <div className="mt-10">
          <div className="prose prose-blue prose-lg text-gray-500 mx-auto">
            <p>
              Our mission is to create intuitive, high-performance web applications that solve real-world problems. 
              We believe in the power of React and modern web technologies to deliver exceptional user experiences.
            </p>
            <p>
              We are committed to open source, education, and pushing the boundaries of what's possible on the web.
              Through continuous learning and innovation, we strive to make the web a better place for everyone.
            </p>
            <p>
              Our team combines technical expertise with creative thinking to build solutions that are not just 
              functional, but delightful to use. We're passionate about clean code, responsive design, and 
              accessibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;