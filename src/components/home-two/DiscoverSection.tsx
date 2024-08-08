import React from 'react';

const DiscoverSection: React.FC = () => {
  return (
    <section className="flex items-center justify-between text-white p-10 h-[70vh]"
      style={{ backgroundColor: "#59637E" }}
    >
      <img 
        src="/assets/img/discover/help.png" 
        alt="Signpost with Help, Support, Advice, Guidance" 
        className="w-1/2 rounded-lg"
      />
      <div className="w-1/2 pl-8">
        <h2 className="text-5xl font-bold mb-4">
          Discover your future with our expertly curated platform:
        </h2>
        <p className="text-xl mb-4">
          personalized assessments, career exploration, and essential resources for real, remarkable progress.
        </p>
        <a href="/sign-up" className="text-blue-400 hover:underline">
          Get Started Now ↘
        </a>
      </div>
    </section>
  );
};

export default DiscoverSection;
