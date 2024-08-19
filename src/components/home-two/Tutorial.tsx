import React from "react";
import "tailwindcss/tailwind.css";
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  Divider,
} from "@mui/material";
import Link from "next/link";

const Tutorial = () => {
  return (
    <div className="w-full h-screen bg-[#DD9D6F] flex flex-col items-center justify-center">
      <div className="w-full max-w-full flex flex-col lg:flex-row items-center lg:items-start">
        {/* Text Section */}
        <div
          className=" px-8 lg:px-16 text-center lg:text-left border-r-2 border-[#59637E]"
          style={{ width: "48%", height: "100%" }}
        >
          {" "}
          <h3
            style={{
              fontSize: "44px",
              fontFamily: "Cormorant Garamond Light",
              marginTop: "4rem",
            }}
            className=" text-[#59637E] mb-4"
          >
            EYM Tutorial
          </h3>
          <Link href="/price-plan" passHref>
            <button
              style={{
                fontSize: "30px",
                fontFamily: "Cormorant Garamond Light",
                color: "#59637E",
                textTransform: "none",
              }}
              className="text-lg font-semibold text-[#59637] bg-transparent border-none hover:bg-[#3b3b3b] transition duration-300 py-2 px-4 rounded-lg mb-6 flex items-center mx-auto lg:mx-0"
            >
              Get Started <span className="ml-2">↘</span>
            </button>
          </Link>
          <p
            className="text-[#59637E] mb-8 text-left"
            style={{
              fontFamily: "Avenir Light",
              fontSize: "20px",
              marginTop: "6rem",
            }}
          >
            Immerse yourself in interactive learning experiences tailored for
            students. Explore specialized sessions designed to enhance your
            skills and knowledge across diverse subjects. From mastering new
            technologies to refining academic fundamentals, our tutorials
            empower you to excel in your educational journey and prepare for
            future success.
          </p>
        </div>

        {/* Grid Section */}
        <div
          className="  flex flex-col border-r border-[#59637E]"
          style={{ width: "50%" }}
        >
          <div className="flex items-center border-b border-[#59637E] p-4">
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",

                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-xl text-[#59637E]"
                style={{
                  fontFamily: "Avenir Light",
                  fontSize: "26px",
                  textTransform: "uppercase",
                }}
              >
                <span style={{ marginRight: "20px" }}>01</span>
                Interactive 1 on 1 sessions <br/>
                <span style={{marginLeft: '2.2rem'}}>(Mon-Thu and Saturdays)</span>
              </span>
            </Box>
          </div>
          <div className="flex items-center border-b border-[#59637E] p-4">
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",

                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-xl text-[#59637E]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>02</span> STEM SUBJECTS
                AND MORE
              </span>
            </Box>
          </div>
          <div className="flex items-center border-b border-[#59637E] p-4">
            <Box
              className="flex flex-row items-center p-4"
              sx={{
                height: "150px",
                justifyContent: "flex-start",
                textAlign: "left",
              }}
            >
              <span
                className="text-xl text-[#59637E]"
                style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
              >
                <span style={{ marginRight: "20px" }}>03</span> ACCESSIBLE
                ANYWHERE
              </span>
            </Box>
          </div>
        </div>

        {/* Image Section */}
        <div className="lg:w-1/2 px-8 lg:px-16">
          <div className="flex justify-center items-center p-4">
            <img
              className="w-160 h-120 object-cover rounded-full"
              src="/assets/img/landing/Tutoring-session.png"
              alt="Interactive Learning"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
