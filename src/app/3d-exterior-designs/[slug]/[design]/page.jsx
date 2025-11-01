"use client";
import Image from "next/image";
import React from "react";
import { useParams } from "next/navigation";


export default function page() {
 const value = useParams();

  
  const keywords = [
    "1 BHK House Plans",
    "2 BHK House Plans",
    "3 BHK House Plans",
    "4 BHK House Plans",
    "5 BHK House Plans",
    "6 BHK House Plans",
    "Small house designs",
    "Row house designs",
    "Bungalow designs",
    "Modern house designs",
    "Ultra-modern house designs",
    "Traditional house designs",
    "Kerala pattern house designs",
    "Contemporary house designs",
    "Roof house designs",
    "Farmhouse plans",
    "Villa house designs",
    "Cottage house designs",
  ];

  const planDetails = {
    title: "Exterior plan",
    subtitle:
      "50x60 floor plan | 3000 sqft house plan design | East Facing Plan with vastu",
    description:
      "Are you looking for a 50x60 house plan that suits your needs and lifestyle? If so, you have come to the right place. Make your dreams come true with...",
    image: "/images/home/city1.jpg",
    details: [
      { label: "Plot Area", value: "3000 sqft" },
      { label: "Total builtup area", value: "3000 sqft" },
      { label: "Width", value: "50ft" },
      { label: "Length", value: "60ft" },
      { label: "Vastu", value: "East Facing Plan" },
      { label: "Style", value: "4 BHK House Plans, Farmhouse plans" },
      { label: "Building Category", value: "Apartment Design" },
      {
        label: "Description",
        value:
          "Discover 50x60 house designs with a 3000 sqft stylish front and home elevation. A perfect blend of modern aesthetics and functional living.",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white py-10 px-6 md:px-12">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
        {planDetails.title}
      </h1>
      <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8">
        <span className="font-semibold">{planDetails.subtitle}</span> <br />
        {planDetails.description}
        <span className="text-red-600 cursor-pointer font-medium ml-1 hover:underline">
          Read more
        </span>
      </p>

      {/* Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Sidebar */}
        <div className="md:col-span-1 bg-gray-50 border border-gray-200 rounded-lg p-4 h-fit">
          <h3 className="text-lg font-semibold mb-4 border-b border-gray-300 pb-2">
            Design keywords
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {keywords.map((item, index) => (
              <li
                key={index}
                className="hover:text-blue-600 cursor-pointer transition-colors"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="w-full overflow-hidden rounded-lg shadow-lg border border-gray-100">
            <Image
              src={planDetails.image}
              alt="Exterior Design"
              width={1000}
              height={600}
              className="object-cover w-full h-auto"
            />
          </div>

          <div className="mt-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <h4 className="text-lg font-semibold border-b border-gray-300 p-4">
              Plan Description
            </h4>
            <div className="divide-y divide-gray-100">
              {planDetails.details.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row justify-between p-4 text-sm md:text-base"
                >
                  <span className="font-medium text-gray-700">{item.label}</span>
                  <span className="text-gray-600 md:w-2/3 text-left md:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
