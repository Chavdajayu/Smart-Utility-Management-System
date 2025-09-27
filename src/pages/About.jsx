import React from 'react';
import AboutHeader from '../components/AboutHeader';
import Team from '../components/Team';
import Mission from '../components/Mission';

const About = () => {
  return (
    <div className="min-h-screen bg-blue-50 py-10">
      <AboutHeader />
      <Mission />
      <Team />
    </div>
  );
};

export default About;