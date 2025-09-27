import React from 'react';

const Team = () => {
  const team = [
    {
      name: 'Jane Smith',
      role: 'CEO & Founder',
      bio: 'Lead strategist with 10+ years of experience in web development.',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Michael Johnson',
      role: 'CTO',
      bio: 'Full-stack developer specializing in React and modern JavaScript.',
      imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Sarah Williams',
      role: 'Design Lead',
      bio: 'UI/UX specialist with a passion for creating beautiful interfaces.',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-12">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Team</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Meet the people behind our success
          </p>
        </div>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {team.map((person) => (
            <div key={person.name} className="flex flex-col items-center">
              <img
                className="w-32 h-32 rounded-full object-cover mb-4"
                src={person.imageUrl}
                alt={person.name}
              />
              <h3 className="text-xl font-medium text-gray-900">{person.name}</h3>
              <p className="text-blue-600 mb-2">{person.role}</p>
              <p className="text-gray-500 text-center">{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;