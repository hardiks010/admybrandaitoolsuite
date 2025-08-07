"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP animation on mount
  useEffect(() => {
    const tl = gsap.timeline();
    if (logoRef.current) {
      tl.fromTo(logoRef.current, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' });
    }
    if (linksRef.current) {
      tl.fromTo(linksRef.current.children, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.5');
    }
    if (ctaRef.current) {
      tl.fromTo(ctaRef.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5');
    }
  }, []);

  return (
    <nav 
      ref={navRef}
      className={`fixed w-full z-50 p-4 transition-colors duration-300 ease-in-out ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div ref={logoRef} className="relative group cursor-pointer">
          <Image
            src="/web_logo.svg"
            alt="ADmyBRAND AI Suite Logo"
            width={150}
            height={40}
            className="group-hover:scale-105 transition-transform"
          />
        </div>

        {/* Navigation links */}
        <div ref={linksRef} className="space-x-8 hidden md:flex">
          <a href="#features" className="relative group text-lg font-medium text-gray-800 hover:text-black transition-colors duration-200 cursor-pointer">
            Features
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#00C896] to-[#00B1A7] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
          <a href="#pricing" className="relative group text-lg font-medium text-gray-800 hover:text-black transition-colors duration-200 cursor-pointer">
            Pricing
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#00B1A7] to-[#5354FF] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
          <a href="#contact" className="relative group text-lg font-medium text-gray-800 hover:text-black transition-colors duration-200 cursor-pointer">
            Contact
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#5354FF] to-[#FF008A] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
        </div>

        {/* CTA Button */}
        <button 
          ref={ctaRef}
          className="px-6 py-2 bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A] text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hidden md:block cursor-pointer"
        >
          Learn More
        </button>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-gray-800 focus:outline-none cursor-pointer">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
