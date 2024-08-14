import React from "react";

const MeetTeamSection = () => {
  return (
    <section className="w-full h-[120vh] bg-[#DD9D6F] flex flex-col items-center">
      {/* Title */}
      <h2
        style={{
          fontFamily: "Cormorant Garamond Light",
          fontSize: "100px",
          color: "#7C859E",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          marginBottom: "2rem", 
        }}
      >
        Meet the team
      </h2>

      {/* Grid Container */}
      <div className="w-full flex border-t-2 border-b-2 border-[#7C859E]">
        <div className="flex-1 border-r-2 border-[#7C859E] px-4 py-6 flex flex-col items-center justify-center">
          <img
            className="w-160 h-120 object-cover rounded-full"
            src="/assets/img/landing/angeles.png"
            alt="Interactive Learning"
          />
          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "42px",
              fontWeight: "normal",
              color: "#59637E",
              marginTop: "1rem",
            }}
          >
            Angeles Echols-Brown
          </h3>
          <h6
            style={{
              fontSize: "26px",
              fontWeight: "normal",
              color: "#000",
              marginTop: "1rem",
            }}
          >
            Co-Founder
          </h6>
        </div>
        <div className="flex-1 border-r-2 border-[#7C859E] px-4 py-6 flex flex-col items-center justify-center">
          <img
            style={{ width: "340px", height: "480px" }} 
            className="object-cover rounded-full"
            src="/assets/img/landing/todd.jpeg"
            alt="Interactive Learning"
          />

          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "42px",
              fontWeight: "normal",
              color: "#59637E",
              marginTop: "1rem",
            }}
          >
            Todd Chisom
          </h3>
          <h6
            style={{
              fontSize: "26px",
              fontWeight: "normal",
              color: "#000",
              marginTop: "1rem",
            }}
          >
            Co-Founder
          </h6>
        </div>
        <div className="flex-1 px-4 py-6 flex flex-col items-center justify-center">
          <img
            className="w-160 h-120 object-cover rounded-full"
            src="/assets/img/landing/samuel.png"
            alt="Interactive Learning"
          />
          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "42px",
              fontWeight: "normal",
              color: "#59637E",
              marginTop: "1rem",
            }}
          >
            Samuel Molla Kassa
          </h3>
          <h6
            style={{
              fontSize: "26px",
              fontWeight: "normal",
              color: "#000",
              marginTop: "1rem",
            }}
          >
            Co-Founder
          </h6>
        </div>
      </div>
    </section>
  );
};

export default MeetTeamSection;
