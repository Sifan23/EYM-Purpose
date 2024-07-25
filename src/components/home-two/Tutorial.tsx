import React from 'react';
import 'tailwindcss/tailwind.css';

const Tutorial = () => {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#CF8F65] to-[#D9B7B4] flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start">
        <div className="lg:w-2/5 p-8 text-center lg:text-left">
          <h2 className="text-4xl font-serif text-[#50434B] mb-4">Tutorial</h2>
          <button className="text-lg font-semibold text-[#fff] bg-[#50434B] hover:bg-[#3b3b3b] transition duration-300 py-2 px-4 rounded-lg mb-6 flex items-center mx-auto lg:mx-0">
            Get Started <span className="ml-2">↘</span>
          </button>
          <p className="text-lg text-[#50434B] mb-8">
            Immerse yourself in interactive learning experiences tailored for students. Explore specialized sessions designed to enhance your skills and knowledge across diverse subjects. From mastering new technologies to refining academic fundamentals, our tutorials empower you to excel in your educational journey and prepare for future success.
          </p>
        </div>
        <div className="lg:w-3/5 grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div className="bg-white shadow-lg rounded-lg border border-[#50434B] p-6 flex items-center">
            <div className="text-lg text-[#50434B]">01 INTERACTIVE SESSIONS</div>
          </div>
          <div className="bg-white shadow-lg rounded-lg border border-[#50434B] p-6 flex items-center">
            <div className="text-lg text-[#50434B]">02 STEM SUBJECTS AND MORE</div>
          </div>
          <div className="bg-white shadow-lg rounded-lg border border-[#50434B] p-6 flex items-center lg:col-span-2">
            <div className="text-lg text-[#50434B]">03 ACCESSIBLE ANYWHERE</div>
          </div>
        </div>
        <div className="lg:w-1/2 p-8">
          <img
            src="https://images.unsplash.com/photo-1590608897129-79da9a82253e"
            alt="Interactive Learning"
            className="w-full h-full object-cover rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
