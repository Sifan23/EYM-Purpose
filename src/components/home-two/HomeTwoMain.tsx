"use client";

import React from "react";
import HeroSectionTwo from "./HeroSectionTwo";
import ServiceSection from "./ServiceSection";
import DiscoverSection from "./DiscoverSection";
import CareerHubs from "./CareerHubSection";
import HowItWorks from "./HowItWorksSection";
import WhatWeOffer from "./WhatWeOffer";
import Tutorial from "./Tutorial";
import Founder from "./Founder";
import Resource from './ResourceSection'
import GivenTitle from "./GivenTitle";

const HomeTwoMain = () => {
  return (
    <>
      <HeroSectionTwo />
      <ServiceSection />
      {/* <GivenTitle/> */}
      <DiscoverSection />
      
      <div className="sticky-sections">
        <div id="what-we-offer" className="what__card">
          <WhatWeOffer />
        </div>
        <div id="career-hubs" className="card">
          <CareerHubs />
        </div>
        <div id="tutorial" className="card">
          <Tutorial />
        </div>
        <div id="resource" className="card">
          <Resource />
        </div>
      </div>

      <HowItWorks />
      <Founder />

      <style jsx>{`
        .sticky-sections {
          position: relative;
          z-index: 10;
          height: 500vh; /* This height allows for three sections to stack */
        }

        .what__card {
          width: 100vw;
          height: 100vh;
          position: sticky;
          top: 0vh;;
        }

        .card {
          width: 100vw;
          height: 100vh;
          position: sticky;
          top: 10vh;;
        }

        .card > * {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </>
  );
};

export default HomeTwoMain;
