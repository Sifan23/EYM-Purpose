'use client';
import React, { useState } from 'react';
import { CareerDetails, CareerPath, careersData } from './blog';




const BlogMain: React.FC = () => {
  const [selectedCareerPath, setSelectedCareerPath] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);

  const renderCareerDetails = (career: string, details: CareerDetails) => {
    return (
      <div className="p-4 bg-[#E7BFAA] rounded-lg shadow-lg">
        <h2 className="text-2xl text-[#441c00] font-bold mb-2" style={{fontFamily: "Cormorant Garamond Light",}}>{career}</h2>
        <p className="mb-4 text-[#441c00]" >{details.Introduction}</p>
        <h3 className="text-xl font-semibold mb-2 text-[#441c00]" style={{fontFamily: "Cormorant Garamond Light",}}>Career Paths</h3>
        <ul>
          {details["Career Paths"].map((path: CareerPath, index: number) => (
            <li key={index} className="mb-2">
              <button
                onClick={() => setSelectedCareer(path.Title)}
                className="text-blue-500 hover:underline"
              >
                {path.Title}
              </button>
              {selectedCareer === path.Title && (
                <p className="text-gray-600">{path.Description}</p>
              )}
            </li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Essential Skills for Success</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {details["Essential Skills for Success"].map((skill: string, index: number) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Education and Training</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {details["Education and Training"].map((education: string, index: number) => (
            <li key={index}>{education}</li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Financial Outlook and Locations</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {Object.entries(details["Financial Outlook and Locations"]).map(([key, value], index) => (
            <li key={index}>
              <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
            </li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Industry Trends and Opportunities</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {details["Industry Trends and Opportunities"].map((trend: string, index: number) => (
            <li key={index}>{trend}</li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Resources for Aspiring Professionals</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {details["Resources for Aspiring Professionals"].map((resource: string, index: number) => (
            <li key={index}>{resource}</li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mt-4 mb-2 text-[#441c00]">Multimedia Content</h3>
        <ul className="list-disc ml-5 mb-4 text-[#441c00]">
          {details["Multimedia Content"].map((content: string, index: number) => (
            <li key={index}>{content}</li>
          ))}
        </ul>
        <p className="mt-4 text-[#441c00]">{details.Conclusion}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#E7BFAA] p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Career Exploration</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(careersData).map(([careerPath, details], index) => (
          <div
            key={index}
            className="p-4 bg-[#E7BFAA] rounded-lg shadow-lg cursor-pointer border border-[#441c00]"
            onClick={() => {
              setSelectedCareerPath(careerPath);
              setSelectedCareer(null);
            }}
          >
            <h2 className="text-2xl text-[#441c00] font-bold mb-2" style={{fontFamily: "Cormorant Garamond Light",}}>{careerPath}</h2>
            <p className="text-[#441c00]" style={{fontFamily: "Cormorant Garamond Light",}}>{details.Introduction}</p>
          </div>
        ))}
      </div>
      {selectedCareerPath && (
        <div className="mt-8">
          <button
            onClick={() => setSelectedCareerPath(null)}
            className="text-blue-500 hover:underline mb-4"
          >
            &larr; Back to Career Paths
          </button>
          {renderCareerDetails(selectedCareerPath, careersData[selectedCareerPath])}
        </div>
      )}
    </div>
  );
};

export default BlogMain;
