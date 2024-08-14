"use client";
import Footer from "@/layout/footer/Footer";
import HeaderTwo from "@/layout/header/HeaderTwo";
import React from "react";
import Wrapper from "@/layout/DefaultWrapper";
import AboutUsPageMain from "@/components/about-us/AboutUsPageMain";

const AboutUsPage = () => {
  return (
    <>
      <Wrapper>
        <main>
          <AboutUsPageMain />
        </main>
      </Wrapper>
    </>
  );
};

export default AboutUsPage;
