"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { interior } from "@/data/interior";

export default function Page() {
  const { slug } = useParams(); // Get slug from URL
  
  const category = interior.find((item) => item.slug === slug); // Find matching category

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <h1 className="text-2xl font-semibold">No interior designs found 😕</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-10 px-6">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        {category.title}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {category.designs.map((plan) => (
          <div
            key={plan.id}
            className="bg-white shadow-md hover:shadow-lg rounded-xl overflow-hidden border border-gray-100 transition-all duration-300"
          >
            <Link href={`/interior-designs/${slug}/${plan.slug}`}>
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
