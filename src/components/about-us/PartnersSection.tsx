import React from "react";

const PartnersSection = () => {
  return (
    <section className="w-full">
      <div className="flex w-full  h-[60vh] flex flex-col items-center">
        <h2
          style={{
            fontFamily: "Cormorant Garamond Light",
            fontSize: "80px",
            fontWeight: "normal",
            color: "#000",
            textTransform: "uppercase",
            marginTop: '2.5rem'
          }}
        >
          IN PARTNERSHIP WITH
        </h2>

        <div className="flex w-full justify-center space-x-10 mt-20">
          <img
         
         className="w-42 h-40 object-cover" 
            src="/assets/img/landing//eym-logo.png"
            alt="Partner 1"
          />
          <img
            className="w-40 h-40 object-cover" 
            src="/assets/img/landing/purposeify-logo.png"
            alt="Partner 2"
          />
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
