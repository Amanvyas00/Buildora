import Slider1 from "@/components/Slider1";
import { MapPin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import React from "react";
import LoanCalculator from "@/components/LoanCalculator";
import {
  FaPencilRuler,
  FaCouch,
  FaTree,
  FaTasks,
  FaHardHat,
} from "react-icons/fa";
import {
  FaRulerCombined,
  FaClock,
  FaDraftingCompass,
  FaRupeeSign,
} from "react-icons/fa";
import Slider2 from "@/components/Slider2";

const Home = () => {
  const area = [
    {
      img: "/images/home/area1.jpg",
      area: "Area:- 600sqft – 1200sqft",
    },
    {
      img: "/images/home/area2.jpg",
      area: "Area:- 1200sqft – 1800sqft",
    },
    {
      img: "/images/home/area3.jpg",
      area: "Area:- 1800sqft – 2400sqft",
    },
    {
      img: "/images/home/area4.jpg",
      area: "Area:- 2400sqft – 3000sqft",
    },
  ];
  const design = [
    {
      img: "/images/home/ele1.jpg",
      area: "Modern elevation",
    },
    {
      img: "/images/home/ele2.jpg",
      area: "Ultra Modern elevation",
    },
    {
      img: "/images/home/ele3.jpg",
      area: "Traditional Modern elevation",
    },
    {
      img: "/images/home/ele4.jpg",
      area: "Kerala elevation",
    },
  ];
  const maps = [
    {
      img: "/images/home/map.jpg",
      area: "1BHK House plan",
    },
    {
      img: "/images/home/map.jpg",
      area: "2BHK House plan",
    },
    {
      img: "/images/home/map.jpg",
      area: "3BHK House plan",
    },
    {
      img: "/images/home/map.jpg",
      area: "4 House plan",
    },
  ];
  const vastu = [
    {
      img: "/images/home/vastu.jpg",
      area: "East Facing Plans",
    },
    {
      img: "/images/home/vastu.jpg",
      area: "West Facing Plans",
    },
    {
      img: "/images/home/vastu.jpg",
      area: "North Facing Plans",
    },
    {
      img: "/images/home/vastu.jpg",
      area: "South Facing Plans",
    },
  ];
  const commercial = [
    {
      img: "/images/home/commercial.jpg",
      area: "College Design",
    },
    {
      img: "/images/home/commercial.jpg",
      area: "Hospital Design",
    },
    {
      img: "/images/home/commercial.jpg",
      area: "Hotel Design",
    },
    {
      img: "/images/home/commercial.jpg",
      area: "Apartment Design",
    },
  ];
  const wooden = [
    {
      img: "/images/home/woooden.jpg",
      area: "Single Floor",
    },
    {
      img: "/images/home/woooden.jpg",
      area: "Double Floor",
    },
    {
      img: "/images/home/woooden.jpg",
      area: "Triple Floor",
    },
    {
      img: "/images/home/woooden.jpg",
      area: "Multi Floor",
    },
  ];
  const services = [
    {
      icon: <FaPencilRuler size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Architecture Design",
      desc: "Feasibility Studies, Site Analysis, Space Planning, Massing, Soil Testing, Structural Design, MEP Design, Natural Lighting and Ventilation Design, Solar Passive Design, Engineering, and Working Drawings.",
    },
    {
      icon: <FaCouch size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Interior Design",
      desc: "Site Measurement, Space Planning, Furniture Layout, Mood board Presentation, Conceptual Sketches, 3D Visualization, Panoramic Interior Views, Working Drawings, Bill of Quantity, Material Specifications, Services Design, Quality Checks, Snag List, and Shopping Visits.",
    },
    {
      icon: <FaTree size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Landscape Architecture",
      desc: "Site Analysis, Shadow study, Site Planning, Softscape Design, Hardscape Design, Drainage Design, Material Palette, Play Area Design, Water Body Design, Plant specifications, Irrigation Scheme, Outdoor Lighting Design, Aerial Views.",
    },
    {
      icon: <FaTasks size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Project Management",
      desc: "Master Schedule, Project Budget, Progress Meetings, Site Program Plan, Consultant Management, Contract Administration, Cash Flow Projections, Tender Management, Bid Reviews, Cost Optimization, Time Management, Value Engineering, Progress Reports, Quality Control, Handover Documentation, Vendor Payment Approvals.",
    },
    {
      icon: <FaHardHat size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Civil Construction",
      desc: "Site Mobilization, Storage and Utilities Management, Material Procurement, Schedule Optimization, Site Progress Report, Change Request Management, Strength Test Reports, Labor Management, Health and Safety Standards, Quality Assurance and Control, Sub-Contractor Management, and Occupancy Support.",
    },
  ];
  const reasons = [
    {
      icon: (
        <FaRulerCombined size={40} className="text-[#012b63] mx-auto mb-4" />
      ),
      title: "Customised Design",
      desc: "Additionally, we create outstanding bespoke house plans. With more than 8+ years of experience, the Architect's Team has created homes for clients all around the world.",
    },
    {
      icon: <FaClock size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Saving Time",
      desc: "Time-saving house plans are available at www.bungalowmakers.com. A proper design that brings comfort and satisfaction can be found with less time spent planning.",
    },
    {
      icon: <FaPencilRuler size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "High-Quality Drawings",
      desc: "High aesthetic quality in a piece of art, with team review of all drawings, ensures every detail is handled with precision and care.",
    },
    {
      icon: <FaRupeeSign size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Affordable Price",
      desc: "Building can be done for a reasonable price using tested, high-quality, value-engineered house plans with a grid system layout and well-graded materials.",
    },
    {
      icon: <FaPencilRuler size={40} className="text-[#012b63] mx-auto mb-4" />,
      title: "Budget Friendly Drawings",
      desc: "It would be less expensive yet maintain quality when compared with others. Using Special Architect, you get premium quality at a lower cost.",
    },
    {
      icon: (
        <FaRulerCombined size={40} className="text-[#012b63] mx-auto mb-4" />
      ),
      title: "No Need For an Engineer Visit",
      desc: "Accurate online drawings verified three times ensure no physical visit is required, though engineers are available in case of emergency.",
    },
  ];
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
  ];
  return (
    <div>
      <section className=" bg-gray-100 flex flex-col justify-center items-center">
        <Slider1 />
      </section>

      <section className="flex flex-col items-center justify-center px-6 py-16 bg-white gap-10">
        {/* Content Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 max-w-7xl w-full">
          {/* Left Image */}
          <div className="w-full md:w-1/3">
            <Image
              src="/images/home/ss.png"
              alt="Beautiful Interior"
              width={1000}
              height={500}
              priority
              className="object-cover w-full h-auto rounded-xl shadow-lg"
            />
          </div>

          {/* Right Text Content */}
          <div className="w-full md:w-2/3 text-gray-800">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Best House Design Company in India
            </h2>

            <p className="mb-4 leading-relaxed">
              Bungalow Makers is the Top Architectural and Interior Design
              Company for your dream house. With more than{" "}
              <strong>8+ years</strong> of expertise in offering all kinds of
              architectural and interior design services, we are the perfect
              one-stop solution for all your home design needs. Our expert
              architect and interior designer team provides customized house
              design services, including floor plans, 3D elevation designs,
              structure drawings, working drawings, interior design, landscaping
              services, and more.
            </p>

            <p className="mb-4 leading-relaxed">
              Our skilled interior designers and architectural engineers work
              together to make your dream home into reality. Our expert
              architect team provides you with trending house designs according
              to Vastu. Most importantly, we offer high-quality house designs at
              valuable prices to meet your dream house needs.
            </p>

            <p className="mb-4 leading-relaxed">
              With more than <strong>7000+ completed projects</strong>, our team
              is an expert in residential house designs as well as in commercial
              designs like hotel designs, hospital designs, school/college
              designs, shopping mall designs, marriage hall & garden designs,
              farmhouse designs, colony designs, and many more.
            </p>

            <h4 className="font-semibold text-lg text-gray-900">
              Get your Dream House design from the Best Home Design Company
            </h4>
          </div>
        </div>

        {/* Form Placeholder */}

        <div className="bg-[#edf6ff] w-full max-w-5xl rounded-lg shadow-sm p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Get a free consultation for your{" "}
            <span className="text-red-500">home</span>
          </h2>

          <form className="flex flex-col items-center gap-6">
            <div className="flex flex-col md:flex-row justify-center gap-6 w-full">
              <div className="flex flex-col w-full">
                <label className="font-medium mb-1">
                  Full Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="border border-gray-300 rounded-full px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex flex-col w-full">
                <label className="font-medium mb-1">
                  Email Id<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Email Id"
                  className="border border-gray-300 rounded-full px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="flex flex-col w-full">
                <label className="font-medium mb-1">
                  Contact Number<span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Contact Number"
                  className="border border-gray-300 rounded-full px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="font-medium mb-1 block">
                Requirement<span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Requirement"
                rows={4}
                className="border border-gray-300 rounded-lg w-full px-4 py-2 resize-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            <button
              type="button"
              className="bg-red-600 hover:bg-red-700 text-white font-medium rounded-full px-8 py-2 mt-4 transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      <section className="flex flex-col justify-center ">
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trending House By <span className="text-red-600">Area</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {area.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            House Elevations <span className="text-red-600">Designs</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {design.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
             House <span className="text-red-600">Plan</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {maps.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
             House Plan Per <span className="text-red-600">Vastu</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {vastu.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Magnificient Commercial <span className="text-red-600">Design</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {commercial.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="py-16 bg-white text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Magnificient House <span className="text-red-600">Design</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            The trending house designs are according to the square feet. All
            types of small and big house designs have been given below for your
            convenience, which reflects the space management or current trends
            along with the architectural designs.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center px-4 md:px-10">
            {wooden.map((house, index) => (
              <div
                key={index}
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
                    {house.area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <LoanCalculator />
      </section>

      <section className="py-16 px-4 md:px-16 bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
          We <span className="text-red-600 font-bold">offer</span> a full range
          of <span className="text-red-600 font-bold">services</span> under one
          roof
        </h2>

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3 max-w-7xl mx-auto">
          {services.slice(0, 3).map((service, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              {service.icon}
              <h3 className="text-xl font-semibold text-red-600 text-center mb-3">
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
              <h3 className="text-xl font-semibold text-red-600 text-center mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm text-center">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 md:px-16 bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
          Why{" "}
          <span className="text-red-600 font-bold">Choose Bungalow Makers</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-3 max-w-7xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl p-6 shadow-md hover:shadow-lg transition text-center"
            >
              {reason.icon}
              <h3 className="text-xl font-semibold text-red-600 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-700 text-sm">{reason.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#e60000] text-white py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center text-center">
            <div className="w-[300px] flex justify-center items-center text-center">
              <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-left">
                The numbers speak for themselves
              </h2>
            </div>
            {/* Item 1 */}
            <div className="flex-1">
              <p className="text-4xl font-bold">7000+</p>
              <p className="text-sm">Project Completed</p>
            </div>

            {/* Divider */}
            <div className="hidden md:block h-10 w-px bg-white mx-4"></div>

            {/* Item 2 */}
            <div className="flex-1">
              <p className="text-4xl font-bold">7000+</p>
              <p className="text-sm">Happy Clients</p>
            </div>

            <div className="hidden md:block h-10 w-px bg-white mx-4"></div>

            {/* Item 3 */}
            <div className="flex-1">
              <p className="text-4xl font-bold">1500+</p>
              <p className="text-sm">Commercial Projects</p>
            </div>

            <div className="hidden md:block h-10 w-px bg-white mx-4"></div>

            {/* Item 4 */}
            <div className="flex-1">
              <p className="text-4xl font-bold">35K+</p>
              <p className="text-sm">Followers</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Slider2 />
      </section>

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
      
      <section>
        <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Home Design <span className="text-red-600">FAQ</span>
          </h2>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
            {/* Location Card */}
            <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="bg-[#012b63] text-white rounded-full p-4 border-4 border-yellow-500 w-16 h-16 flex items-center justify-center">
                  <MapPin size={28} />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Location</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                163B, Goyal Nagar, Indore, Madhya Pradesh 452018
              </p>
            </div>

            {/* Mail Card */}
            <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="bg-[#012b63] text-white rounded-full p-4 border-4 border-yellow-500 w-16 h-16 flex items-center justify-center">
                  <Mail size={28} />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Mail</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                info@bungalowmakers.com
              </p>
            </div>

            {/* Phone Card */}
            <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="bg-[#012b63] text-white rounded-full p-4 border-4 border-yellow-500 w-16 h-16 flex items-center justify-center">
                  <Phone size={28} />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                +91 78800 88716
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
