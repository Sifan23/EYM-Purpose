import React from "react";
import "tailwindcss/tailwind.css";
import { Box } from "@mui/material";
import Link from "next/link";
import ImageSlider from "./ImageSlider";

const CareerHubs = () => {
  return (
    <div className="w-full h-screen bg-[#59637E] flex items-center justify-center">
      <div className="w-full max-w-full grid grid-cols-3 gap-6 p-8">
        {/* Image Column */}
        <div className="col-span-1 pr-20 border-r border-[#E7BFAA] flex items-center">
          <div className="w-full h-full">
            <ImageSlider />
          </div>
        </div>

        {/* Content Column */}
        <div className="col-span-1 px-4 border-r border-[#E7BFAA] flex flex-col justify-between">
          <div>
            <h3
              className="text-[#E7BFAA] mb-4"
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "44px",
              }}
            >
              12 Hubs with Curriculum
            </h3>
            <Link href="/price-plan" passHref>
              <button
                style={{
                  fontSize: "30px",
                  fontFamily: "Cormorant Garamond Light",
                }}
                className="text-[#E7BFAA] mb-6 flex items-center bg-transparent border-none p-2 rounded"
              >
                Get Started <span className="ml-2">↘</span>
              </button>
            </Link>
            <p
              style={{ fontFamily: "Avenir Light", fontSize: "20px" }}
              className="text-[#E7BFAA] mt-30"
            >
              Explore 12 specialized hubs, each containing over 250 listings, to
              discover your future path. These hubs provide insights into fields
              such as:
            </p>

            <ul
              style={{ fontFamily: "Avenir Light", fontSize: "20px" }}
              className="list-disc text-[#E7BFAA] grid grid-cols-2 gap-x-6 mt-4"
            >
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Arts and Entertainment
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Health and Wellness
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Science
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Technology
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                {" "}
                &#8226; Sports
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Education
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Entrepreneurship
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Farming and Agriculture
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Green Careers
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Music
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; International Trade <br />
                <span style={{ marginLeft: "-6px" }}>(Import/Export)</span>
              </li>
              <li style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &#8226; Government, Politics, and
                <br />
                <span style={{ marginLeft: "-6px" }}>Law</span>
              </li>
            </ul>
            <p
              style={{ fontFamily: "Avenir Light", fontSize: "20px" }}
              className="text-[#E7BFAA] mt-4"
            >
              Learn about job roles, skills, educational paths, and
              opportunities to make informed career decisions.
            </p>
          </div>
        </div>

        {/* Card List Column */}
        <div className="col-span-1 pl-4">
          <div className="space-y-1">
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",
                borderBottom: "1px solid #E7BFAA",
                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>01</span>
                SELECT A HUB
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",
                borderBottom: "1px solid #E7BFAA",
                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>02</span> COMPLETE
                QUESTIONNAIRE
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",
                borderBottom: "1px solid #E7BFAA",
                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{
                  fontFamily: "Avenir Light",
                  fontSize: "26px",
                  textTransform: "capitalize",
                }}
              >
                <span style={{ display: "inline-block", width: "40px" }}>
                  03
                </span>
                COMPLETE INTERNSHIP / <br />
                <span style={{ marginLeft: "2.2rem" }}>
                  VOLUNTEER SERVICE HOURS
                </span>
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",
                borderBottom: "1px solid #E7BFAA",
                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{
                  fontFamily: "Avenir Light",
                  fontSize: "26px",
                  textTransform: "capitalize",
                }}
              >
                04 CERTIFICATE FOR HIGH SCHOOL STUDENTS (ELECTIVES)
              </span>
            </Box>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerHubs;
