import React from "react";

const GivenTitle = () => {
  return (
    <div>
      <div className="row" style={{ marginBottom: '4rem' }}>
        <div className="col-12">
          <div className="section__title-wrapper section-padding mb-6 text-center">
            <h2
              className="section__title"
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "45px",
                color: "#000000",
                textTransform: "none",
                whiteSpace: "nowrap", 
                overflow: "hidden",
                textOverflow: "ellipsis", 
              }}
            >
              If you will share your truth,
            </h2>
            <h2
              className="section__title"
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "45px",
                color: "#000000",
                textTransform: "none",
                whiteSpace: "nowrap", 
                overflow: "hidden",
                textOverflow: "ellipsis", 
              }}
            >
               we’ll impact your educational and professional trajectory
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GivenTitle;
