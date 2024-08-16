import React, { useState } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { RxDotFilled } from "react-icons/rx";

function ImageSlider() {
  const slides = [
    {
      url: "/assets/img/landing/artsandent.jpg",
      title: "Arts and Entertainment",
    },
    {
      url: "/assets/img/landing/healthandwelness.jpeg",
      title: "Health and Wellness",
    },
    {
      url: "/assets/img/landing/science.jpg",
      // title: "Science",
    },
    {
      url: "/assets/img/landing/technology.jpg",
      title: "Technology",
    },
    {
      url: "/assets/img/landing/internationaltrade.png",
      title: "International Trade",
    },
    {
      url: "/assets/img/landing/sports.jpeg",
      title: "Sports",
    },
    {
      url: "/assets/img/landing/education.jpg",
      title: "Education",
    },
    {
      url: "/assets/img/landing/govt-politics-and-law.jpg",
      title: "Government, Politics, and Law",
    },
    {
      url: "/assets/img/landing/farming.jpeg",
      title: "Farming",
    },
    {
      url: "/assets/img/landing/greenjobs.jpg",
      title: "Green Jobs",
    },
    {
      url: "/assets/img/landing/music.jpg",
      title: "Music",
    },
    {
      url: "/assets/img/landing/enter.png",
      title: "Entrepreneurship",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="w-full h-full m-auto py-16 px-4 relative">
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className="w-full h-full rounded-2xl bg-center bg-cover duration-500 relative"
      >
        {/* Title */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/30">
          <h2 className="text-white text-2xl font-bold">{slides[currentIndex]?.title}</h2>
        </div>
      </div>
      {/* Left Arrow */}
      <div className="absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <BsChevronCompactLeft onClick={prevSlide} size={30} />
      </div>
      {/* Right Arrow */}
      <div className="absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <BsChevronCompactRight onClick={nextSlide} size={30} />
      </div>
      <div className="flex top-4 justify-center py-2">
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className="text-2xl cursor-pointer"
          >
            <RxDotFilled />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;
