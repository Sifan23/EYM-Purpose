import React from 'react';

// Define types for props
interface InfoCardProps {
  image: string;
  title: string;
  description: string;
}

// InfoCard component
const InfoCard: React.FC<InfoCardProps> = ({ image, title, description }) => (
  <div id="work-section" className="max-w-xs bg-white shadow-md rounded-lg overflow-hidden my-4 mx-2">
    <img className="w-full h-48 object-cover" src={image} alt={title} />
    <div className="p-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  </div>
);

// Main component
const HowItWorks: React.FC = () => (
  <div className="container mx-auto text-center py-12 px-4">
    <h1 className="text-4xl font-bold text-gray-800 mb-10">HOW IT WORKS</h1>
    <div className="flex flex-wrap justify-center">
      <InfoCard
        image="/assets/img/landing/students.png"
        title="Students"
        description="Explore your strengths and interests with personalized assessments. Access tailored tutorials and resources to help you achieve your academic and career goals."
      />
      <InfoCard
        image="/assets/img/landing/parents.png"
        title="Parents"
        description="Support your child’s journey with insightful assessments and career hub tools. Stay informed and involved with resources designed to guide their academic and professional development."
      />
      <InfoCard
        image="/assets/img/landing/student-teaching-survival-guide.png"
        title="Teachers"
        description="Utilize our comprehensive tools to guide students in discovering their career paths. Provide targeted support with access to detailed assessments and a wealth of educational resources."
      />
    </div>
  </div>
);

export default HowItWorks;
