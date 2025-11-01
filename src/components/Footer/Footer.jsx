import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div>
      <section className="bg-[var(--primary-color)] text-white flex flex-col items-center justify-center min-h-screen pt-10">
        {/* Contact Form + Map Section */}
      <div className="w-[90%] md:w-[1100px] bg-[var(--bg-color)] rounded-2xl shadow-lg p-6 flex flex-col items-center mb-8">
  {/* Header */}
  <div className="text-center text-black mb-4">
    <h1 className="text-3xl font-semibold mb-1">Contact Us</h1>
    <p className="text-gray-600 text-sm">Indore, Madhya Pradesh 452018</p>
  </div>

  {/* Form + Map Section */}
  <div className="flex flex-col md:flex-row gap-6 w-full">
    {/* Form Section */}
    <div className="w-[64%] bg-white rounded-2xl shadow-md p-4 text-black">
      <h2 className="text-lg font-semibold mb-3">Send us a message</h2>

      <form className="flex flex-col gap-3">
        {/* Name and Email */}
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        </div>

        {/* Contact and Address */}
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="tel"
            placeholder="Your Contact Number"
            className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
          <input
            type="text"
            placeholder="Your Address"
            className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        </div>

        {/* Message */}
        <textarea
          placeholder="Your Message"
          rows="3"
          className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-[var(--primary-color)] text-white font-medium py-2 px-4 rounded-lg hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
    </div>

    {/* Google Map Section */}
    <div className="flex-1 flex justify-center items-center">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.814982760435!2d75.8795204747743!3d22.7358892793797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631d4e5c4c8f8f%3A0x1234567890abcdef!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1698239484041!5m2!1sen!2sin"
        width="100%"
        height="350"
        allowFullScreen
        loading="lazy"
        className="rounded-2xl shadow-md border border-gray-200"
      ></iframe>
    </div>
  </div>
</div>


        {/* Footer Section */}
        <footer className="w-full bg-[var(--primary-color)]">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
              {/* About */}
              <div className="md:col-span-2">
                <h3 className="text-lg font-semibold mb-3">
                  About Bungalow Makers
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Bungalow Makers: Embark on a journey of excellence in
                  Commercial and Residential 3D Elevation and Interior Designs.
                  Read more...
                </p>
                <h4 className="text-sm font-semibold mt-4 mb-2">Let's talk</h4>
                <div className="flex gap-3">
                  <Link
                    href="#"
                    aria-label="Facebook"
                    className="hover:text-gray-200"
                  >
                    <Facebook className="w-5 h-5" />
                  </Link>
                  <Link
                    href="#"
                    aria-label="Instagram"
                    className="hover:text-gray-200"
                  >
                    <Instagram className="w-5 h-5" />
                  </Link>
                  <Link
                    href="#"
                    aria-label="YouTube"
                    className="hover:text-gray-200"
                  >
                    <Youtube className="w-5 h-5" />
                  </Link>
                  <Link
                    href="#"
                    aria-label="LinkedIn"
                    className="hover:text-gray-200"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Link>
                  <Link
                    href="#"
                    aria-label="Twitter"
                    className="hover:text-gray-200"
                  >
                    <Twitter className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Information */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Information</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>
                    <Link href="/about" className="hover:text-white">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/career" className="hover:text-white">
                      Career
                    </Link>
                  </li>
                  <li>
                    <Link href="/professional-enquiry" className="hover:text-white">
                      Showcase Your Work
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>
                    <Link href="/floor-plans" className="hover:text-white">
                      Floor Plans
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/3d-exterior-design"
                      className="hover:text-white"
                    >
                      3D Exterior Design
                    </Link>
                  </li>
                  <li>
                    <Link href="/interior-design" className="hover:text-white">
                      Interior Design
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Support</h3>
                <ul className="space-y-2 text-sm text-gray-300 mb-4">
                  <li>
                    <Link href="/contact" className="hover:text-white">
                      Contact Us
                    </Link>
                  </li>
                </ul>
                <h3 className="text-lg font-semibold mb-3">Payment</h3>
                <Link
                  href="/payment"
                  className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-4 py-2 rounded-md"
                >
                  PAY NOW
                </Link>
              </div>

              {/* Legal */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Legal</h3>
                <ul className="space-y-2 text-sm text-gray-300 mb-4">
                  <li>
                    <Link href="/terms-conditions" className="hover:text-white">
                      Terms & Condition
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy" className="hover:text-white">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/disclaimer" className="hover:text-white">
                      Disclaimer
                    </Link>
                  </li>
                  <li>
                    <Link href="/refund-policy" className="hover:text-white">
                      Refund Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs text-gray-300">
              Copyright © Bungalow Makers - {new Date().getFullYear()}. All
              rights reserved.
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default Footer;
