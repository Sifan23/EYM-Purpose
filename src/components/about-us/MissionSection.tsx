import React from "react";

const MissionSection = () => {
  return (
    <section className="w-full h-screen ">
      <div className="flex w-full h-full">
        {/* Text Grid */}
        <div className="w-1/2 bg-[#EEC09F] p-8 flex items-center justify-center">
          <div>
            <h2
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "109px",
                marginBottom: "3rem",
                color: "#7C859E",
                textTransform: "uppercase",
              }}
            >
              Mission
            </h2>
            <h3 style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "24px",
                marginBottom: "4px",
                color: "#7C859E",
               
              }}>
              At Feature Focus Network, our mission is to empower high school
              students to achieve their full potential through personalized
              education and collaborative career guidance. We are committed to
              providing comprehensive tools and resources, including personal
              assessments, detailed career hubs, and expert tutorials, to help
              you make informed decisions about your future. By fostering a
              supportive and collaborative learning environment, we aim to
              inspire and guide you on your journey to success in education and
              your chosen career path.
            </h3>
          </div>
        </div>

        {/* Image Grid */}
        <div className="w-1/2 bg-[#7C859E] flex items-center justify-center">
          <img
            className="h-120 w-[700px] object-cover rounded-l-full rounded-r-full"
            src="/assets/img/landing/mission.png"
            alt="Mission Image"
          />
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
