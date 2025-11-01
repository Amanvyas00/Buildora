"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";


const page = () => {
  const { slug } = useParams();
  const plans = [
    { id: 1, title: "Bedroom", slug: "bedroom", img: "/images/home/city1.jpg" },
    { id: 2, title: "Living Room", slug: "living-room", img: "/images/home/city1.jpg" },
    { id: 3, title: "Drawing Room", slug: "drawing-room", img: "/images/home/city1.jpg" },
    { id: 4, title: "Kitchen", slug: "kitchen", img: "/images/home/city1.jpg" },
    { id: 5, title: "Dining Room", slug: "dining-room", img: "/images/home/city1.jpg" },
    { id: 6, title: "Pooja Room", slug: "pooja-room", img: "/images/home/city1.jpg" },
    { id: 7, title: "Staircase", slug: "staircase", img: "/images/home/city1.jpg" },
    { id: 8, title: "Washroom", slug: "washroom", img: "/images/home/city1.jpg" },
    { id: 9, title: "Home Theatre", slug: "home-theatre", img: "/images/home/city1.jpg" },
    { id: 10, title: "Commercials", slug: "commercials", img: "/images/home/city1.jpg" },
  ];

  return (
    <div className="px-6 sm:px-10 lg:px-20 py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">
          Interior Designs
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 cursor-pointer">
          {plans.map((plan) => (
            
            <Link
              key={plan.id}
              href={`/interior-designs/${plan.slug}`}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-2 duration-300 block"
            >
              <img
                src={plan.img}
                alt={plan.title}
                className="w-full h-56 object-cover rounded-t-2xl"
              />
              <div className="p-5">
                <span className="bg-blue-700 text-white rounded-full px-5 py-2 text-sm font-semibold hover:bg-blue-800 transition duration-200 inline-block">
                  {plan.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
