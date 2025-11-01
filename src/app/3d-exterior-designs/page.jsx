"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => { 
  const design = [
     { id: 1, title: "Modern Elevation", slug: "modern-elevation", img: "/images/home/city1.jpg" },
     { id: 2, title: "Ultra Modern Elevation", slug: "ultra-modern-elevation", img: "/images/home/city1.jpg" },
     { id: 3, title: "Traditional Elevation", slug: "traditional-elevation", img: "/images/home/city1.jpg" },
     { id: 4, title: "Vintage Elevation", slug: "vintage-elevation", img: "/images/home/city1.jpg" }, 
     ];
  return (
    <div>
      <section className="py-16 bg-white text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          3D Exterior  <span className="text-red-600">Design</span>
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10 cursor-pointer">
          {design.map((house, index) => (
            <Link
              key={index}
              href={`/3d-exterior-designs/${house.slug}`}
              className="bg-[#ecf5ff] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-full max-w-sm"
            >
              <div className="relative w-full h-60">
                <Image
                  src={house.img}
                  alt="House Design"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {house.title}
                </h3>
              </div>
            </Link>
           
          ))}
        </div>
      </section>
    </div>
  );
};

export default page;
