import Link from "next/link";
import React from "react";
import circleImgOne from "../../../public/assets/img/shape/hero/hero-1-circle.png";
import circleImgTwo from "../../../public/assets/img/shape/hero/hero-1-circle-2.png";
import heroDotImg from "../../../public/assets/img/shape/hero/hero-1-dot-2.png";
import YellowBg from "../../../public/assets/img/shape/yellow-bg.png";
import HeroImage from "../../../public/assets/img/hero/hero-2/hero.png";
import HeroImageTwo from "../../../public/assets/img/hero/hero-2/hero-sm.jpg";
import HeroShapeImage from "../../../public/assets/img/hero/hero-2/hero-shape-purple.png";
import Image from "next/image";
import HeroPromotionIcon from "@/svg/hero-promotion-icon";
import CountUpContent from "../common/counter/CountUpContent";
import HeroOne from "../../../public/assets/img/hero/young-professional.jpg";
import HeroTwo from "../../../public/assets/img/hero/desk.jpg";
import heroDotImgTwo from "../../../public/assets/img/shape/hero/hero-1-dot.png";
import circleImgThree from "../../../public/assets/img/shape/hero/hero-1-circle-3.png";
import circleImgFour from "../../../public/assets/img/shape/hero/hero-1-circle-4.png";

const HeroSectionTwo = () => {
  return (
    <section
      style={{
        backgroundImage: `url('/assets/img/landing/Heroimg.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="hero__area d-flex fix pt-12 h-screen"
    >
      <div className="hero__shape">
        {/* <Image
          className="hero-1-circle"
          src={circleImgOne}
          style={{ width: "auto", height: "auto" }}
          alt="image not found"
        /> */}
        {/* <Image
          className="hero-1-circle-2"
          src={circleImgTwo}
          style={{ width: "auto", height: "auto" }}
          alt="image not found"
        />
        <Image
          className="hero-1-dot-2"
          src={heroDotImg}
          style={{ width: "auto", height: "auto" }}
          alt="image not found"
        /> */}
      </div>
      <div className="container">
        <div className="hero__content-wrapper mt-90">
          <div className="row align-items-center">
            <div className="col-xxl-10 col-xl-10 col-lg-10 col-md-10">
              <div className="hero__content hero__content-2 p-relative z-index-1">
                <h3
                  className="hero__title hero__title-2"
                  style={{
                    color: "#CC5400",
                    fontSize: "100px",
                    fontFamily: "Cormorant Garamond Light",
                  }}
                >
                  Collaborative Career
                  <br />
                  and Education Guide
                </h3>
                <div
                  style={{
                    backgroundColor: "#E9E8E8",
                    borderRadius: "30px",
                    paddingTop: "5px",
                    paddingBottom: "5px",
                    opacity: "0.8",
                  }}
                >
                  <p
                    style={{
                      color: "#000",
                      fontSize: "24px",
                      fontWeight: "bold",
                      paddingLeft: "6px",
                      paddingRight: "0px",
                      fontFamily: "Cormorant Garamond Light",
                    }}
                  >
                    Guiding you to your ideal Career and Education Path through
                    3 Tier Assessments, 12 Hubs, Tutorials and Resources
                  </p>
                </div>
                {/* <p>2 passes (with access to all classes) for $240</p> */}

                {/* <div className="hero__search">
                  <form action="#">
                    <div className="hero__search-input mb-10">
                      <input
                        type="text"
                        placeholder="What do you want to learn?"
                      />
                      <button type="submit">
                        <i className="fas fa-search"></i>
                      </button>
                    </div>
                  </form>
                  <p>
                    You`re guaranteed to find something that`s right for you.
                  </p>
                </div> */}
              </div>
            </div>
            {/* <div className='col-xxl-6 col-xl-6 col-lg-6 col-md-6'>
              <div className='hero__thumb d-flex p-relative'>
                <div className='hero__thumb-shape'>
                  <Image
                    className='hero-1-dot'
                    src={heroDotImgTwo}
                    style={{ width: 'auto', height: 'auto' }}
                    alt='img not found'
                  />

                  <Image
                    className='hero-1-circle-3'
                    src={circleImgThree}
                    style={{ width: 'auto', height: 'auto' }}
                    alt='img not found'
                  />

                  <Image
                    className='hero-1-circle-4'
                    src={circleImgFour}
                    style={{ width: 'auto', height: 'auto' }}
                    alt='img not found'
                  />
                </div>
                <div className='hero__thumb-big mr-30'>
                  <Image
                    src={HeroOne}
                    style={{ width: '100%', height: 'auto' }}
                    alt='img not found'
                  />
                  <div className='hero__quote hero__quote-animation'>
                    <span>Tomorrow is our</span>
                    <h4>“When I Grow Up” Spirit Day!</h4>
                  </div>
                </div>
                <div className='hero__thumb-sm mt-50 d-none d-lg-block'>
                  <Image
                    src={HeroTwo}
                    style={{ width: 'auto', height: 'auto' }}
                    alt='img not found'
                  />
                </div>
              </div>
            </div> */}
            <div className="col-xxl-2 col-xl-2 col-lg-2 col-md-2">
              <Link href="/price-plan" legacyBehavior>
                <a
                  className="
        bg-[#CC5400] text-white font-bold py-4 px-8 rounded-full text-xl inline-block text-center
        w-48 h-48 flex items-center justify-center
        hover:bg-[#59637E] hover:text-[#000]"
                >
                  Get Started
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionTwo;
