"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { exterior } from "@/data/exterior";

export default function Page() {
  const { slug } = useParams(); // Get slug from URL
  const category = exterior.find((item) => item.slug === slug); // Find matching category

  // Function to create a clean slug from title
  const createSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, "-") // Replace spaces with dashes
      .replace(/[()]/g, "") // Remove brackets
      .replace(/[^\w-]+/g, ""); // Remove special characters
  };

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <h1 className="text-2xl font-semibold">No Exterior designs found 😕</h1>
      </div>
    );
  }

  return (
    <div className="bg-white py-10 px-6">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        {category.title}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {category.designs.map((plan) => (
          <div
            key={plan.id}
            className="bg-white shadow-md hover:shadow-lg rounded-xl overflow-hidden border border-gray-100 transition-all duration-300"
          >
            <Link href={`/3d-exterior-designs/${slug}/${createSlug(plan.title)}`}>
              <div className="relative w-full h-56">
                <Image
                  src={plan.img}
                  alt={plan.title}
                  fill
                  className="object-cover rounded-t-xl"
                />
              </div>

              <div className="p-4 text-center">
                <h3 className="text-blue-800 font-semibold text-sm md:text-base truncate">
                  {plan.title}
                </h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
