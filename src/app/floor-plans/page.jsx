"use client";
import { useState } from "react";

export default function page() {
  const [filters, setFilters] = useState({
    width: "",
    length: "",
    area: "",
    facing: "",
    building: "",
    floors: "",
  });

  const [visible, setVisible] = useState(6);

  const plans = [
    { id: 1, title: "52x56 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 2, title: "19x50 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 3, title: "25x40 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 4, title: "27x63 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 5, title: "23x63 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 6, title: "42x60 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 7, title: "50x50 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 8, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 9, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 10, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 11, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 12, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 13, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 14, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 15, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 16, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 17, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 18, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 19, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
    { id: 20, title: "25x52 House Floor Plan", img: "/images/home/area4.jpg" },
  ];

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApply = () => {
    console.log("Filters applied:", filters);
  };

  const handleClear = () => {
    setFilters({
      width: "",
      length: "",
      area: "",
      facing: "",
      building: "",
      floors: "",
    });
  };

  return (
    <div className="bg-[#f9fbff] min-h-screen py-10">
      {/* Filters */}
      <div className="bg-[#e8f0fe] py-6 px-4 md:px-10 rounded-lg shadow-sm max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-semibold text-gray-700 text-lg">🔽 Filters</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <input
            type="text"
            placeholder="Width (Ft)"
            name="width"
            value={filters.width}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          />
          <input
            type="text"
            placeholder="Length (Ft)"
            name="length"
            value={filters.length}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          />
          <select
            name="area"
            value={filters.area}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option>Select Area</option>
            <option>1000 SqFt</option>
            <option>2000 SqFt</option>
          </select>
          <select
            name="facing"
            value={filters.facing}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option>Select Facing</option>
            <option>East</option>
            <option>West</option>
          </select>
          <select
            name="building"
            value={filters.building}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option>Select Building</option>
            <option>1 BHK</option>
            <option>2 BHK</option>
          </select>
          <select
            name="floors"
            value={filters.floors}
            onChange={handleChange}
            className="border rounded-md px-3 py-2 w-full"
          >
            <option>Select Floor</option>
            <option>1 Floor</option>
            <option>2 Floors</option>
          </select>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-3 mt-5">
          <button
            onClick={handleApply}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-medium"
          >
            Apply Filters
          </button>
          <button
            onClick={handleClear}
            className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-100"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Floor Plans */}
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Floor Plans</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4">
          {plans.slice(0, visible).map((plan) => (
            <div
              key={plan.id}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-all"
            >
              <img
                src={plan.img}
                alt={plan.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-4">
                <button className="bg-blue-700 text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-blue-800 transition">
                  {plan.title}
                </button>
              </div>
            </div>
          ))}
        </div>

        {visible < plans.length && (
          <button
            onClick={() => setVisible((prev) => prev + 4)}
            className="mt-10 bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800"
          >
            Load More
          </button>
        )}
      </div>
    </div>
  );
}
