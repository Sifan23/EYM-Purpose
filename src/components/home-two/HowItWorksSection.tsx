import React from "react";

// Define types for props
interface InfoCardProps {
  image: string;
  title: string;
  description: string;
}

// InfoCard component
const InfoCard: React.FC<InfoCardProps> = ({ image, title, description }) => (
  <div
    id="work-section"
    style={{marginRight: '1rem', marginLeft: '1rem'}}
    className="max-w-sm bg-white shadow-md rounded-lg overflow-hidden my-4 mx-2 flex-1" // Changed max-w-lg to max-w-sm and added flex-1
  >
    <div className="flex justify-center items-center p-4">
      <img
        className="w-160 h-80 object-cover rounded-full" // Adjusted width and height for the image
        src={image}
        alt={title}
      />
    </div>
    <div className="p-4 text-center">
      <h4
        style={{
          fontFamily: "Cormorant Garamond Light",
          fontSize: "25px",
          color: "#59637E",
        }}
      >
        {title}
      </h4>
      <p
        style={{
          fontFamily: "Avenir Light",
          fontSize: "18px",
          color: "#59637E",
          marginTop: '2rem'
        }}
      >
        {description}
      </p>
    </div>
  </div>
);
// Main component
const HowItWorks: React.FC = () => (
  <div className="container mx-auto text-center py-12 px-4">
    <h1
      style={{
        fontFamily: "Cormorant Garamond Light",
        fontSize: "90px",
        color: "#59637E",
      }}
      className=" mb-10"
    >
      HOW IT WORKS
    </h1>
    <div className="flex flex-wrap justify-center">
      <InfoCard
        image="/assets/img/landing/Students.png"
        title="High School Students"
        description="Our platform helps high school students discover their strengths and potential through comprehensive assessments. Explore career options, develop essential skills, and get guidance tailored to your interests and academic goals."
      />
      <InfoCard
        image="/assets/img/landing/parents.png"
        title="Young Adults"
        description="Transitioning from high school to the workforce or higher education? Our platform provides young adults with tools to explore career paths, refine skills, and receive actionable advice to kick-start their professional journey."
      />
      <InfoCard
        image="/assets/img/landing/high-school.jpg"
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
