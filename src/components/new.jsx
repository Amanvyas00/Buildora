import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div>
      <section className="bg-[var(--primary-color)] text-white mt-10">
        <div className="h-500px w-800px bg-[var(--primary-light)]"></div>


        
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* About */}
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold mb-3">
                About Bungalow Makers
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Bungalow Makers: Embark on a journey of excellence in Commercial
                and Residential 3D Elevation and Interior Designs. Read more...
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
                  <Link href="/showcase" className="hover:text-white">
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
                  <Link href="/3d-exterior-design" className="hover:text-white">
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

            {/* Support & Legal */}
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
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs text-gray-300">
            Copyright © Bungalow Makers - {new Date().getFullYear()}. All rights
            reserved.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
