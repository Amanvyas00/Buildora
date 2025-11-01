"use client";

import React, { useState, useEffect } from "react";
import { RiArrowUpDoubleLine } from "react-icons/ri";

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  // Show button when user scrolls down 200px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed right-10 bottom-6 z-50 p-4 rounded-full bg-[var(--primary-dark)] text-white shadow-lg transition-transform duration-1800 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-500 opacity-0"
      }`}
      aria-label="Scroll to top"
    >
      <RiArrowUpDoubleLine size={24} />
    </button>
  );
};

export default ScrollToTopButton;
