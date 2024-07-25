import React from 'react';

// Define types for props
interface TeamMemberProps {
  image: string;
  name: string;
  title: string;
}

// TeamMember component
const TeamMember: React.FC<TeamMemberProps> = ({ image, name, title }) => (
  <div className="flex flex-col items-center p-4 m-4 border-l-2 border-gray-300">
    <img
      className="w-40 h-40 object-cover rounded-full shadow-md"
      src={image}
      alt={name}
    />
    <h3 className="mt-4 text-xl font-semibold text-gray-800">{name}</h3>
    <p className="text-gray-600">{title}</p>
  </div>
);

// Main component
const MeetTheTeam: React.FC = () => (
  <div className="bg-white py-12 px-4">
    <h1 className="text-4xl font-bold text-gray-800 text-center mb-10">MEET THE TEAM</h1>
    <div className="flex flex-wrap justify-center">
      <TeamMember
        image="https://via.placeholder.com/150"
        name="Angeles Echols-Brown"
        title="Co-Founder"
      />
      <TeamMember
        image="https://via.placeholder.com/150"
        name="Todd Chisom"
        title="Co-Founder"
      />
      <TeamMember
        image="https://via.placeholder.com/150"
        name="Samuel Molla Kassa"
        title="Co-Founder"
      />
    </div>
  </div>
);

export default MeetTheTeam;
