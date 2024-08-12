import React from "react";
import Image from "next/image";
import YellowBg from "../../../public/assets/img/shape/yellow-bg-2.png";

const GivenTitle = () => {
  return (
    <div>
      <div className="row" style={{marginBottom: '4rem'}}>
        <div className="col-xxl-6 offset-xxl-3 col-xl-6 offset-xl-3">
          <div className="section__title-wrapper section-padding mb-6 text-center">
            <h2
              className="section__title"
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "60px",
                color: "#000000",
                textTransform: "none",
              }}
            >
              If you will share your truth ,
            </h2>
            <p
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "24px",
                color: "#324158",
              }}
            >
              we’ll impact your educationaland img not foundprofessional
              trajectory
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GivenTitle;
