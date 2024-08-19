import React from "react";
import "tailwindcss/tailwind.css";
import { Box } from "@mui/material";
import Link from "next/link";

const ResourceSection = () => {
  return (
    <div className="w-full h-screen bg-[#59637E] flex items-center justify-center">
      <div className="w-full max-w-full grid grid-cols-3 gap-6 p-8">
        {/* Image Column */}
        <div className="col-span-1 pr-5 border-r border-[#E7BFAA] flex items-center">
          <img
            src="/assets/img/landing/resource.jpg"
            alt="Career Hubs"
            className="w-[800px] h-[550px] object-cover rounded-lg"
          />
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
              RESOURCE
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
              style={{ fontFamily: "Avenir Light", fontSize: "20px", marginTop: '4rem' }}
              className="text-[#E7BFAA] mt-30"
            >
              The resources are designed to support high school students as they
              transition academically, emotionally, and professionally from one
              level to the next. Whether pursuing a four-year college degree, a
              certificate, or vocational training, the potential for success is
              recognized and encouraged. While resources are abundant, thorough
              research and dedicated effort are essential to achieve maximum
              impact both personally and professionally.
            </p>
          </div>
        </div>

        {/* Card List Column */}
        <div className="col-span-1 pl-4">
          <div className="space-y-4">
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px", // Adjust height as needed
                borderBottom: "1px solid #E7BFAA", // Add horizontal divider
                justifyContent: "flex-start", // Align text to the left
                textAlign: "left", // Ensure text aligns left
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>01</span> COLLEGE RESOURCES
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px", // Adjust height as needed
                borderBottom: "1px solid #E7BFAA", // Add horizontal divider
                justifyContent: "flex-start", // Align text to the left
                textAlign: "left", // Ensure text aligns left
              }}
            >
              <span
                className="text-[#E7BFAA]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>02</span> FINANCIAL AID
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px", // Adjust height as needed
                borderBottom: "1px solid #E7BFAA", // Add horizontal divider
                justifyContent: "flex-start", // Align text to the left
                textAlign: "left", // Ensure text aligns left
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
                <span style={{ marginRight: "20px" }}>03</span> SCHOLARSHIPS
              </span>
            </Box>
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px", // Adjust height as needed
                borderBottom: "1px solid #E7BFAA", // Add horizontal divider
                justifyContent: "flex-start", // Align text to the left
                textAlign: "left", // Ensure text aligns left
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
               <span style={{ marginRight: "20px" }}>04</span>  SUPPORT
              </span>
            </Box>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceSection;
