import Link from "next/link";
import React from "react";

function Founder() {
  return (
    <div className="bg-[#7c859e] pt-8 pl-8">
      {/* Title Section */}
      <h2
        style={{ fontFamily: "Cormorant Garamond Light", fontSize: "90px" }}
        className="text-[#0C1A2E] mb-8 text-left"
      >
        Angeles Echolos-Brown
      </h2>
      <h2
        style={{ fontFamily: "Cormorant Garamond Light", fontSize: "36px" }}
        className=" text-[#0C1A2E] mb-8 text-left"
      >
        Co-Founder
      </h2>

      {/* Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Text Grid */}
        <div className="text-[#0C1A2E]" style={{marginLeft: '2rem'}}>
          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "48px",
              fontWeight: "normal",
              marginTop: "4rem",
            }}
            className="text-[#0C1A2E]"
          >
            When experience meets the
          </h3>
          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "48px",
              fontWeight: "normal",
            }}
            className=" mb-2 text-[#0C1A2E]"
          >
            forefront of educational 
          </h3>
          <h3
            style={{
              fontFamily: "Cormorant Garamond Light",
              fontSize: "48px",
              fontWeight: "normal",
            }}
            className="mb-4 text-[#0C1A2E]"
          >
            innovation.
          </h3>
          <Link href="/about-us" passHref>
          <button
            style={{
              fontSize: "30px",
              fontFamily: "Cormorant Garamond Light",
              color: "#0C1A2E",
              textTransform: "none",
              marginBottom: "4rem",
            }}
            className=" mb-6 hover:underline"
          >
            The Team ↘
          </button>
          </Link>
          <img
            className="w-160 h-120 object-cover rounded-full"
            src="/assets/img/landing/angeles.png"
            alt="Interactive Learning"
          />
        </div>

        {/* Image Grid */}
        <div className="w-full h-full">
          <img
            src="/assets/img/landing/graduation.png"
            alt="Founder"
            className="w-full h-full object-cover "
          />
        </div>
      </div>
    </div>
  );
}

export default Founder;
