import React from 'react';
import 'tailwindcss/tailwind.css';

const CareerHubs = () => {
  return (
    <div className="w-full h-screen bg-[#ffffff] flex flex-col items-center">
      <div className="w-full max-w-5xl flex flex-row">
        <div className="w-1/2">
          <img
            src="https://images.unsplash.com/photo-1571286342703-6f8d181d8663"
            alt="Career Hubs"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-1/2 flex flex-col justify-between p-8">
          <h2 className="text-4xl font-serif text-[#61677A] mb-4">CAREER HUBS</h2>
          <button className="text-lg font-serif text-[#61677A] mb-6 flex items-center">
            Get Started <span className="ml-2">↘</span>
          </button>
          <p className="text-lg text-[#61677A] mb-8">
            Explore our Career Hubs to find your future path. Each hub offers insights into fields like Arts, Health, Science, Tech, Trade, Sports, Education, Law, Agriculture, Green Careers, Music, and Entrepreneurship. Learn about job roles, skills, educational paths, and opportunities to make informed career decisions.
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-row items-center border border-[#61677A] p-4">
              <div className="text-lg text-[#61677A]">01 SELECT A HUB</div>
            </div>
            <div className="flex flex-row items-center border border-[#61677A] p-4">
              <div className="text-lg text-[#61677A]">02 COMPLETE QUESTIONER</div>
            </div>
            <div className="flex flex-row items-center border border-[#61677A] p-4">
              <div className="text-lg text-[#61677A]">03 COMPLETE INTERNSHIP</div>
            </div>
            <div className="flex flex-row items-center border border-[#61677A] p-4">
              <div className="text-lg text-[#61677A]">04 GET CERTIFICATE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerHubs;