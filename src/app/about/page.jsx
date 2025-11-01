"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaPencilRuler,
  FaCouch,
  FaTree,
  FaTasks,
  FaHardHat,
} from "react-icons/fa";
import { TfiTime } from "react-icons/tfi";
import { TbBrandAppleNews } from "react-icons/tb";
import { FaHandshake } from "react-icons/fa6";
import { MdOutlineWorkspacePremium } from "react-icons/md";


export default function page() {
  const services = [
      {
        icon: <TfiTime  size={40} className=" mx-auto mb-4" />,
        title: "On Time",
        desc: "Bungalow Makers shines in completing service requests ahead of schedule, boosting effectiveness, convenience, and—most importantly—client pleasure.",
      },
      {
        icon: <TbBrandAppleNews  size={40} className="text-[#012b63] mx-auto mb-4" />,
        title: "Unique",
        desc: "When it comes to impact and compliments, our work goes above and beyond expectations. Through the astonishing beauty and practicality of our designs, we want to convert everyday places into works of art.",
      },
      {
        icon: <FaTree size={40} className="text-[#012b63] mx-auto mb-4" />,
        title: "Bespoke",
        desc: "ustomer satisfaction is a top priority at Bungalow Makers, which puts an emphasis on providing individualized service and innovative solutions that are specifically crafted to meet the needs of each client.",
      },
      {
        icon: <FaHandshake  size={40} className="text-[#012b63] mx-auto mb-4" />,
        title: "Reliable",
        desc: "Bungalow Makers offers a seamless, professional approach that is supported by recommendations from our renowned clientele all throughout India. Their enthusiastic replies confirm our dedication to quality and client happiness.",
      },
      {
        icon: <MdOutlineWorkspacePremium  size={40} className="text-[#012b63] mx-auto mb-4" />,
        title: "Premium",
        desc: "Bungalow Makers is a first-rate option that offers unmatched quality, superb craftsmanship, and remarkable attention to detail in the creation of extraordinary house design plans",
      },
    ];
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 md:py-20 bg-white">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug">
            Welcome To The Complete House Design Company
          </h1>

          <p className="text-gray-700 leading-relaxed">
            Bungalow Makers: Embark on a journey of excellence in Commercial and
            Residential 3D Elevation and Interior Designs.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Crafting inspiring spaces for 8+ years, redefining luxury and
            sophistication. Your ultimate destination awaits.
          </p>

          <Link
            href="#consultation"
            className="inline-block bg-red-600 text-white px-6 py-2 rounded-full font-medium hover:bg-red-700 transition"
          >
            Free Consultation
          </Link>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <div className="relative w-[320px] h-[220px] sm:w-[450px] sm:h-[300px] md:w-[550px] md:h-[350px] lg:w-[700px] lg:h-[400px]">
            <Image
              src="/images/home/area4.jpg" // 🏠 replace with your image path
              alt="Modern house design"
              fill
              className="object-cover rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>
      </section>
      <section className="bg-[#f9f9f9] text-gray-800 py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            <span className="text-red-600">About</span> Bungalow Makers
          </h2>

          {/* Paragraphs */}
          <div className="space-y-6 text-justify leading-relaxed">
            <p>
              Welcome to the world of lavish design and refinement, where each
              location we work with tells a special story of luxury and
              practicality. Introducing Bungalow Makers, a leader in both
              commercial and residential house plan design and the epitome of
              understated elegance. Our company, which is based in the energetic
              center of Indore, is a model for creating amazing spaces that go
              beyond simple aesthetics. Every project we work on incorporates
              the practice of careful space utilization and spatial planning.
            </p>

            <p>
              Bungalow Makers is a pioneer of distinction that specializes in
              crafting flawless house design plans for a wide range of projects.
              Our experience covers a wide range, from opulent Hotels, elegant
              Restaurants, and large Supermarkets to engaging Showrooms, stylish
              Residential havens, and cutting-edge Commercial Offices. We can
              embrace the grandeur of farmhouses, the attraction of vacation
              homes, the mystique of academic campuses, and the practicality of
              industrial complexes with equal ease. We create harmonic
              sanctuaries within clubhouses, polish the acoustics of
              Auditoriums, and flawlessly restore the beauty of historical
              monuments.
            </p>

            <p>
              Our strategy emphasizes strategic planning, practical design, and
              the practice of spatial harmonization, going beyond simple
              ornamentation. Bungalow Makers distinguishes itself by deftly
              fusing architectural details with layouts. We combine several
              components to produce appealing living and working spaces, such as
              exact window and door placements, flawless acoustics, ethereal
              lighting dance, and more.
            </p>

            <p>
              The best architect agency in India, Bungalow Makers embodies the
              vibrant essence of the city's innovation. In addition to abiding
              by building norms and regulations, our designs also go beyond
              them, shaping interiors that exemplify luxury, safety, and ADA
              compliance. We have a natural ability to turn neglected open areas
              into thriving communities that ooze quality of life.
            </p>

            <p>
              At Bungalow Makers, we are ambiance artisans rather than just
              architects. Every project is a symphony of skill and finesse that
              elevates the spirit of every area. Our skilled team ensures that
              all aspects come together seamlessly to create beautiful works of
              art, whether it be through the delicate touch of carpentry, the
              strong strokes of civil work, the brilliant hues of painting, or
              the subdued symphony of acoustics. Aluminum sliding windows'
              attractiveness, partitions' elegance, electrical elements' quiet
              hum, and carpets' and vertical blinds' cozy embrace all come
              together in a symphony of refinement.
            </p>

            <p>
              Right now, various notable projects across Indore, and Pan India
              bear the mark of our innovative touch. Bungalow Makers anticipates
              future collaborations with humility and excitement as each
              masterpiece is exposed. Our commitment to luxury and perfection is
              unwavering, and our enthusiasm drives us forward. Our
              inventiveness knows no limitations.
            </p>

            <p>
              Set off on a journey where luxury is the norm, design is elevated
              to an art, and environments are transformed into canvases for
              creativity. Redefining luxury and elevating spaces: Bungalow
              Makers. Start your road to luxurious 3D elevation and interiors
              right away.
            </p>
          </div>
        </div>
      </section>
       <section className="py-16 px-4 md:px-16 bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
          Why <span className="text-red-600 font-bold">Choose Us</span>
        
        </h2>

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3 max-w-7xl mx-auto">
          {services.slice(0, 3).map((service, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              {service.icon}
              <h3 className="text-xl font-semibold text-center mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm text-center">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mt-8">
          {services.slice(3).map((service, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              {service.icon}
              <h3 className="text-xl font-semibold text-center mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm text-center">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
