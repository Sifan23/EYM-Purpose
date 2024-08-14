import React from "react";
import { Grid } from "@mui/material";

const WhatSetsApartSection = () => {
  return (
    <section className="w-full h-screen">
      <div className="flex w-full h-full bg-[#EEC09F] border-t-2 border-[#7C859E]">
        {/* Left Grid */}
        <div className="w-2/5 h-full flex items-center justify-center border-r-2 border-[#7C859E]">
          <div className="p-12">
            <h3
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "109px",
                color: "#7C859E",
                textTransform: "uppercase",
              }}
            >
              What Sets Us Apart?
            </h3>
          </div>
        </div>

        {/* Right Grid */}
        <div className="w-3/5 h-full flex flex-col">
          {/* Row 1 */}
          <div className="flex-1 border-b-2 border-[#7C859E] flex flex-col justify-center p-8">
            <Grid container spacing={2}>
              <Grid item md={2}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  01
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                    textTransform: "uppercase",
                  }}
                >
                  EXCEPTIONAL TEAM OF EXPERTS
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  Our platform is powered by a dedicated team of experienced
                  professionals passionate about education and career guidance.
                </p>
              </Grid>
            </Grid>
          </div>
          <div className="flex-1 border-b-2 border-[#7C859E] flex flex-col justify-center p-8">
            <Grid container spacing={2}>
              <Grid item md={2}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  02
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                    textTransform: "uppercase",
                  }}
                >
                  TECHNOLOGY DRIVEN
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  We leverage cutting-edge technology to provide an engaging,
                  personalized learning experience.
                </p>
              </Grid>
            </Grid>
          </div>
          <div className="flex-1 border-b-2 border-[#7C859E] flex flex-col justify-center p-8">
            <Grid container spacing={2}>
              <Grid item md={2}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  03
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                    textTransform: "uppercase",
                  }}
                >
                  PROVEN RESULTS
                </p>
              </Grid>
              <Grid item md={5}>
                <p
                  style={{
                    fontFamily: "Avenir Light",
                    fontSize: "20px",
                    color: "#7C859E",
                  }}
                >
                  With over 25 years of success in the education sector, our
                  expertise ensures effective and impactful solutions.
                </p>
              </Grid>
            </Grid>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatSetsApartSection;
