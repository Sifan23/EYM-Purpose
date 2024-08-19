import React from "react";

const DiscoverSection: React.FC = () => {
  return (
    <section
      className="flex items-center justify-between text-black p-10 h-[70vh]"
      style={{ backgroundColor: "#59637E" }}
    >
      <img
        src="/assets/img/discover/help.png"
        alt="Signpost with Help, Support, Advice, Guidance"
        className="w-1/2 rounded-lg"
      />
      <div className="w-1/2 pl-8">
        <h3
          className=" mb-4"
          // text-5xl text-black font-bold
          style={{
            fontFamily: "Cormorant Garamond Light",
            fontSize: "42px",
            color: "#0C1A2E",
          }}
        >
          Discover your future's many possibilities with our expertly curated
          platform: personalized assessments, career exploration, and essential resources
          for real, remarkable progress.
        </h3>
        {/* <h3
          // className="text-xl text-black mb-4"
          style={{
            fontFamily: "Cormorant Garamond Light",
            fontSize: "42px",
            color: "#0C1A2E",
          }}
        >
          personalized assessments, career exploration, and essential resources
          for real, remarkable progress.
        </h3> */}
        <a href="/price-plan" 
        // className="text-black hover:underline"
        style={{
          fontFamily: "Cormorant Garamond Light",
          fontSize: "32px",
          color: "#0C1A2E",
        }}
        >
          Get Started Now ↘
        </a>
      </div>
    </section>
  );
};

export default DiscoverSection;
