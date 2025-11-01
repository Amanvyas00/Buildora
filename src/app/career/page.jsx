"use client";
import Image from "next/image";

export default function page() {
  return (
    <div className="bg-white text-gray-800">
      {/* Section 1 - Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row items-center gap-10">
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Create Your Career With Us
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            No worldwide movement begins from a single person. Something
            significant requires a whole team working together. Together, we put
            in a lot of effort, enjoy ourselves greatly, brainstorm often,
            utilize hundreds of Post-It notes per week, and offer the best
            high-fives in the team.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition duration-200">
            Start Your Dream Career With Us
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <Image
            src="/images/home/ele4.jpg" // replace with your actual image path
            alt="Career Design"
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover"
          />
        </div>
      </section>

      {/* Section 2 - Text Content */}
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-12 space-y-10">
        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Together We Create Good Designs For Good Moments
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Bungalow Makers is looking for talented enthusiastic individuals who
            can work with us to reinvent the future using their special skills
            and range of viewpoints. If you believe in the power of design,
            whether you are a recent graduate or an experienced designer, we
            urge you to look for opportunities with our expanding business and
            consider how you may have an influence on our global network of team
            members, clients, and communities.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            We Believe That Investing in Our Employees Will Help us Flourish as
            a Company
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Working at Bungalow Makers gives you the chance to broaden your
            perspective. New designers collaborate with the best designers in
            the world, architects collaborate with engineers, and we all learn
            from one another. The possibilities are endless for daring,
            creative individuals looking to pursue a career in design.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Why Should You Join Bungalow Makers
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We at Bungalow Makers allow our workforce to grow to their highest
            potential. Our main priority is providing the best facilities to
            ensure that everyone has a fantastic future.
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Positive Environment</li>
            <li>Fun Connect</li>
            <li>Cultural Programs</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
