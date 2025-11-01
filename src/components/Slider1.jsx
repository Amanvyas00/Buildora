"use client";
import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Slider1() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    fade: true, // smooth fade transition
    pauseOnHover: false,
  };

  const slides = [
    { img: "/images/home/area4.jpg", alt: "Beautiful Interior" },
    { img: "/images/home/city1.jpg", alt: "Modern Building" },
    { img: "/images/home/woooden.jpg", alt: "Luxury Villa" },
    { img: "/images/home/area3.jpg", alt: "Dream Home" },
  ];

  return (
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] overflow-hidden rounded-2xl shadow-lg">
      <Slider {...settings} className="h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative w-full h-[300px] md:h-[450px] lg:h-[550px]"
          >
            <Image
              src={slide.img}
              alt={slide.alt}
              fill
              priority
              className="object-cover object-center w-full h-full rounded-2xl"
            />

            {/* Optional overlay for better contrast */}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
