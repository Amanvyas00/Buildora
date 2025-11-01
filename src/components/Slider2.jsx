"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const testimonials = [
  {
    name: "Vipin Dhangar",
    text: "Very good work done, all queries resolved on time. Thank you for all the hard work done.",
  },
  {
    name: "Astrologer Gaurav Upadhyay",
    text: "Bunglow Maker is one of the best architecture company in Indore. Excellent experience. Long term support from scratch to end. Must go for this service.",
  },
  {
    name: "Basharat Khan Nosu",
    text: "Bunglow Makers team is doing great job. Every project experience was superb. Shivani Ma'am and team gave kind attention to every detail. Awesome service!",
  },
  {
    name: "Vipin Dhangar",
    text: "Very good work done, all queries resolved on time. Thank you for all the hard work done.",
  },
  {
    name: "Astrologer Gaurav Upadhyay",
    text: "Bunglow Maker is one of the best architecture company in Indore. Excellent experience. Long term support from scratch to end. Must go for this service.",
  },
  {
    name: "Basharat Khan Nosu",
    text: "Bunglow Makers team is doing great job. Every project experience was superb. Shivani Ma'am and team gave kind attention to every detail. Awesome service!",
  },
];

export default function Slider2() {
  return (
    <section className="py-12 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-semibold mb-10">
        Client <span className="text-red-600 font-bold">Testimonials</span>
      </h2>

      <div className="max-w-6xl mx-auto px-4">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          pagination={{ clickable: true }}
          modules={[Pagination, Autoplay]}
            autoplay={{
    delay: 2500, // 2.5 seconds
    disableOnInteraction: false, // keeps autoplay running after user swipes
  }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#f0f7ff] p-6 rounded-lg shadow-sm h-full flex flex-col justify-between">
                <p className="text-gray-800 mb-6 leading-relaxed">{item.text}</p>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt={item.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <p className="font-medium">{item.name}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
