import Image from 'next/image';
import React from 'react'

const page = () => {
    const blogs = [
    {
      id: 1,
      image: "/images/home/map.jpg", // replace with your image path
      title: "Ideal Placements for a 25x45 East-Facing House Based on Vastu",
      description:
        "Planning to build your dream home on a 25x45 east-facing plot? Perfect...",
    },
    {
      id: 2,
      image: "/images/home/vastu.jpg",
      title: "Vastu for 30x40 House Plans: How to Attract Wealth and Happiness",
      description:
        "Vastu Shastra, the ancient Indian science of architecture, plays a crucial role...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
    {
      id: 1,
      image: "/images/home/map.jpg", // replace with your image path
      title: "Ideal Placements for a 25x45 East-Facing House Based on Vastu",
      description:
        "Planning to build your dream home on a 25x45 east-facing plot? Perfect...",
    },
    {
      id: 2,
      image: "/images/home/vastu.jpg",
      title: "Vastu for 30x40 House Plans: How to Attract Wealth and Happiness",
      description:
        "Vastu Shastra, the ancient Indian science of architecture, plays a crucial role...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
    {
      id: 1,
      image: "/images/home/map.jpg", // replace with your image path
      title: "Ideal Placements for a 25x45 East-Facing House Based on Vastu",
      description:
        "Planning to build your dream home on a 25x45 east-facing plot? Perfect...",
    },
    {
      id: 2,
      image: "/images/home/vastu.jpg",
      title: "Vastu for 30x40 House Plans: How to Attract Wealth and Happiness",
      description:
        "Vastu Shastra, the ancient Indian science of architecture, plays a crucial role...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
    {
      id: 3,
      image: "/images/home/area2.jpg",
      title: "Low-Cost Normal House Front Elevation Designs | Bungalow Makers",
      description:
        "When designing a home, the front elevation plays a crucial role in...",
    },
  ];
  return (
    <div>
       <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
                Our <span className="text-red-600 font-bold">Blog</span>
              </h2>
      
              {/* Blog Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-[#f5faff] p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="relative w-full h-64 mb-4">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover rounded-md"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-center mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 text-sm text-center">
                      {blog.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
    </div>
  )
}

export default page
