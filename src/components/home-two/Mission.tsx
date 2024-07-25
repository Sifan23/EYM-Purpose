import React from 'react';

// Mission component
const Mission: React.FC = () => (
  <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-orange-200 to-blue-300 p-8">
    <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">MISSION</h1>
      <p className="text-lg text-gray-700 leading-relaxed">
        At Feature Focus Network, our mission is to empower high school students to achieve their full potential through personalized education and collaborative career guidance. We are committed to providing comprehensive tools and resources, including personal assessments, detailed career hubs, and expert tutorials, to help you make informed decisions about your future. By fostering a supportive and collaborative learning environment, we aim to inspire and guide you on your journey to success in education and your chosen career path.
      </p>
    </div>
    <div className="md:w-1/2 flex justify-center">
      <img
        src="/assets/img/landing/Image by Photobank Kiev.png"
        alt="Mission Illustration"
        className="w-full h-auto rounded-xl shadow-lg"
      />
    </div>
  </div>
);

export default Mission;
