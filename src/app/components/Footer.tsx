"use client";

import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaMediumM, FaTelegramPlane } from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#0B0F19] text-white pt-20">
      {/* Call to action */}
      <div className="bg-gradient-to-r from-[#1D93D2] to-[#E12987] py-10 rounded-xl mx-6 md:mx-20 text-center text-white relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to elevate your brand?</h2>
        <p className="text-lg mb-6">Start your campaign today with AdMyBrand.</p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-black font-semibold py-2 px-6 rounded-full hover:bg-gray-200 transition">
            Get Started
          </button>
          <button className="border border-white text-white font-semibold py-2 px-6 rounded-full hover:bg-white hover:text-black transition">
            Contact Sales
          </button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto mt-20 px-6 md:px-8 grid grid-cols-2 md:grid-cols-6 gap-8 text-sm text-gray-400">
        <div className="col-span-2">
          <Image src="/logo.svg" alt="AdMyBrand" width={150} height={40} />
          <p className="mt-4">© {new Date().getFullYear()} AdMyBrand. All rights reserved.</p>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Get Started</h3>
          <ul className="space-y-2">
            <li>Plan Campaigns</li>
            <li>Find Media</li>
            <li>Launch Ads</li>
            <li>Track Results</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Resources</h3>
          <ul className="space-y-2">
            <li>Help Center</li>
            <li>Support</li>
            <li>Guides</li>
            <li>API Access</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Careers</li>
            <li>Media Kit</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-white"><FaMediumM /></a>
            <a href="#" className="hover:text-white"><FaTelegramPlane /></a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 text-center text-gray-500 text-xs pb-6">
        Terms & Conditions · Privacy Policy · Compliance
      </div>
    </footer>
  );
};

export default Footer;
