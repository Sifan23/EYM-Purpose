import Link from "next/link";
import React from "react";
import YellowBg from "../../../public/assets/img/shape/yellow-bg-2.png";
import Image from "next/image";
import ServicesIconOne from "@/svg/services-icon-one";
import ServicesIconTwo from "@/svg/services-icon-two";
import ServicesIconThree from "@/svg/services-icon-tree";

const ServiceSection = () => {
  return (
    <section id="service-section" className="services__area pt-115 pb-20">
      <div className="container">
        <div className="row">
          <div className="col-xxl-8 offset-xxl-3 col-xl-6 offset-xl-3">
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
                Education and Career Guide
              </h2>
              <p
                style={{
                  fontFamily: "Cormorant Garamond Light",
                  fontSize: "24px",
                  color: "#324158",
                }}
              >
                for high school students and young adults
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center">
          <div className="w-full sm:w-1/2 lg:w-1/4 p-4">
            <div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col h-full"
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "15px",
              }}
            >
              <div className="services__icon mb-4 flex justify-center items-center">
                <img
                  src="/assets/img/landing/personality-assessment.png"
                  alt={"offer"}
                />
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: "Syne", fontSize: "20px" }}
              >
                3 Tier
              </h3>
              <p
                className="text-gray-600"
                style={{ fontFamily: "Avenir Light", fontSize: "16px" }}
              >
                Start with a personalized assessment to understand your
                strengths, interests, and career aspirations.
              </p>
            </div>
          </div>

          <div className="w-full sm:w-1/2 lg:w-1/4 p-4">
            <div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col h-full"
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "15px",
              }}
            >
              <div className="services__icon mb-4 flex justify-center items-center">
                <img
                  src="/assets/img/landing/career-hub.png"
                  style={{ width: "70px", height: "70px" }}
                  alt={"offer"}
                />
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: "Syne", fontSize: "20px" }}
              >
                Career-Hub Exploration
              </h3>
              <p
                className="text-gray-600"
                style={{ fontFamily: "Avenir Light", fontSize: "16px" }}
              >
                Explore various career options and find the best fit for your
                skills and interests.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/4 p-4">
            <div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col h-full"
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "15px",
              }}
            >
              <div className="services__icon mb-4 flex justify-center items-center">
                <img
                  src="/assets/img/landing/calendar.png"
                  style={{ width: "70px", height: "70px" }}
                  alt={"offer"}
                />
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: "Syne", fontSize: "20px" }}
              >
                Tutorial
              </h3>
              <p
                className="text-gray-600"
                style={{ fontFamily: "Avenir Light", fontSize: "16px" }}
              >
                Enhance your skills with expert-led online tutorials.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/4 p-4">
            <div
              className="bg-white p-6 rounded-lg shadow-lg text-center flex flex-col h-full"
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "15px",
              }}
            >
              <div className="services__icon mb-4 flex justify-center items-center">
                <img
                  src="/assets/img/landing/globe.png"
                  style={{ width: "70px", height: "70px" }}
                  alt={"offer"}
                />
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: "Syne", fontSize: "20px" }}
              >
                Resources
              </h3>
              <p
                className="text-gray-600"
                style={{ fontFamily: "Avenir Light", fontSize: "16px" }}
              >
                Access valuable resources for high school, college, SAT prep,
                scholarships, and more.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xxl-8 offset-xxl-3 col-xl-6 offset-xl-3 pt-20">
        <div className="section__title-wrapper section-padding mb-6 text-center">
        <h2
              className="section__title"
              style={{
                fontFamily: "Cormorant Garamond Light",
                fontSize: "60px",
                color: "#000000",
                textTransform: "none",
                whiteSpace: "nowrap", 
                overflow: "hidden",
                textOverflow: "ellipsis", 
              }}
            >
              If you will share your truth
            </h2>
            <p
                style={{
                  fontFamily: "Cormorant Garamond Light",
                  fontSize: "24px",
                  color: "#324158",
                }}
              >
               we’ll impact your educational and professional trajectory
            </p>
            </div>
            </div>
            </div>
      </div>
    </section>
  );
};

export default ServiceSection;
