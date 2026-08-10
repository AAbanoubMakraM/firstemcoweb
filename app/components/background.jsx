"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Navbar - Fixed at top */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/MediumScaleLogo.svg"
                alt="Logo"
                width={160}
                height={50}
                className="h-12 w-auto"
                priority
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#home"
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium transition-colors`}
              >
                Home
              </Link>
              <Link
                href="#about"
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium transition-colors`}
              >
                About
              </Link>
              <Link
                href="#services"
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium transition-colors`}
              >
                Services
              </Link>
              <Link
                href="#contact"
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium transition-colors`}
              >
                Contact
              </Link>
              <button
                className={`${
                  isScrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
                } px-5 py-2 rounded-lg transition-colors`}
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className={`md:hidden ${
              isScrolled
                ? "bg-white/95 backdrop-blur-md border-gray-200"
                : "bg-black/80 backdrop-blur-md border-white/10"
            } border-t`}
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              <Link
                href="#home"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Home
              </Link>
              <Link
                href="#about"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                About
              </Link>
              <Link
                href="#services"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Services
              </Link>
              <Link
                href="#contact"
                onClick={handleLinkClick}
                className={`${
                  isScrolled ? "text-gray-700" : "text-white"
                } hover:text-blue-600 font-medium text-lg transition-colors`}
              >
                Contact
              </Link>
              <button
                className={`${
                  isScrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white/20 text-white hover:bg-white/30"
                } px-5 py-3 rounded-lg transition-colors w-full`}
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Background Image */}
      <section className="relative h-screen">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/ig1.jpeg')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-center">
            Welcome to Our Website
          </h1>
          <p className="text-xl md:text-2xl mt-4 text-center max-w-2xl">
            Scroll down to see the navbar change
          </p>
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
            Get Started
          </button>
        </div>
      </section>

      {/* More content to enable scrolling */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Content Section</h2>
          <p className="text-lg text-gray-600">
            Scroll down to see the navbar get a background!
          </p>
          {/* Add more content to make page scrollable */}
          {[...Array(10)].map((_, i) => (
            <div key={i} className="h-16 border-b border-gray-200 flex items-center">
              <p>Section {i + 1}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}