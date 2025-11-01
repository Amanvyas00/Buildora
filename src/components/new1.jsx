"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

export default function Slider1() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <div className="relative w-full h-screen">
      <Slider {...settings} className="h-screen">
        
        <div className="relative h-screen">
          <Image
            src="/images/home/city4.jpg"
            alt="Beautiful Interior"
            fill
            priority
            className="object-cover w-full h-full"
          />
        </div>

        
        <div className="relative h-screen">
          <Image
            src="/images/home/city3.jpg"
            alt="Modern Architecture"
            fill
            className="object-cover w-full h-full"
          />
        </div>

       
        <div className="relative h-screen">
          <Image
            src="/images/home/city3.jpg"
            alt="Dream Home"
            fill
            className="object-cover w-full h-full"
          />
        </div>

       
        <div className="relative h-screen">
          <Image
            src="/images/home/city1.jpg"
            alt="Luxury Living Room"
            fill
            className="object-cover w-full h-full"
          />
        </div>
      </Slider>
    </div>
  );
}
