"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GiFamilyHouse } from "react-icons/gi";
import { MdOutlineOtherHouses } from "react-icons/md";
import { IoBedOutline } from "react-icons/io5";
import { TbLogs } from "react-icons/tb";
import { HiUserGroup } from "react-icons/hi2";




const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-white shadow-md">
        {/* Top Blue Bar */}
        <div className="bg-[var(--primary-color)] text-white text-sm py-2 px-4 flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <Image src="/images/flag.jpg" alt="India" width={20} height={20} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1"
            >
              India 
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span>📞</span>
            <Link href="tel:+917880088716" className="hover:underline">
              +91 00000 00000
            </Link>
          </div>
        </div>

        {/* Main Navbar */}
        <nav className="flex flex-wrap items-center justify-between px-6 py-3 shadow-sm bg-white">
  {/* Logo */}
  <Link href="/" className="flex items-center gap-2">
    <Image
      src="/logo.png"
      alt="BungalowMakers Logo"
      width={50}
      height={50}
    />
    <div className="leading-tight">
      <p className="font-bold text-lg text-[#043F84]">BungalowMakers</p>
      <p className="text-xs text-gray-600 italic">
        Where Imagination Meets Architecture
      </p>
    </div>
  </Link>

  {/* Nav Links */}
  <ul className="flex items-center gap-6 text-sm font-semibold text-gray-800">
    <li className="flex flex-col items-center hover:text-[#043F84] transition cursor-pointer">
      <MdOutlineOtherHouses className="text-2xl mb-1" />
      <Link href="/floor-plans">Floor Plans</Link>
    </li>

    <li className="flex flex-col items-center hover:text-[#043F84] transition cursor-pointer">
      <GiFamilyHouse className="text-xl mb-1" />
      <Link href="/3d-exterior-designs">3D Exterior Design</Link>
    </li>

    <li className="flex flex-col items-center hover:text-[#043F84] transition cursor-pointer">
      <IoBedOutline className="text-xl mb-1" />
      <Link href="/interior-designs">Interior Design</Link>
    </li>

    <li className="flex flex-col items-center hover:text-[#043F84] transition cursor-pointer">
      <TbLogs className="text-xl mb-1" />
      <Link href="/blogs">Blogs</Link>
    </li>

    <li className="flex flex-col items-center hover:text-[#043F84] transition cursor-pointer">
      <HiUserGroup className="text-xl mb-1" />
      <Link href="/professional-enquiry">Professionals</Link>
    </li>
  </ul>
</nav>

      </header>
    </>
  );
};

export default Header;
