"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Create a timeline for the entire section
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: '+=200%', // Adjust this value to control how long the section is pinned
      },
    });

    // Animate the text and cards within the pinned section
    if (textRef.current) {
        timeline.fromTo(textRef.current.children,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' }
        );
    }
    
    // Animate each card individually
    cardsRef.current.forEach((el, i) => {
        timeline.fromTo(el,
            { opacity: 0, y: 100, rotation: i % 2 === 0 ? -3 : 3 },
            {
                opacity: 1,
                y: 0,
                rotation: 0,
                duration: 1.5,
                ease: 'back.out(1.7)'
            },
            `>-0.8` // Overlap the card animations
        );
    });

  }, []);

  const features = [
    { title: 'AI-Powered Creatives', description: 'Generate stunning ad creatives in seconds.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M12 21a9 9 0 0 0 9-9c0-5-4-9-9-9s-9 4-9 9a9 9 0 0 0 9 9z" />
        <path d="M8 12h4m-4 0v4m0-4l4-4m-4 4l-4 4" />
      </svg>
    )},
    { title: 'Data-Driven Insights', description: 'Make smarter decisions with real-time data.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    )},
    { title: 'Seamless Optimization', description: 'Automate campaigns for maximum ROI.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M12 18V6" />
        <path d="M18 12L12 6L6 12" />
        <path d="M12 6V18" />
        <path d="M18 12L12 18L6 12" />
      </svg>
    )},
    { title: 'Multi-Platform Management', description: 'Control all your ads from one dashboard.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    )},
    { title: 'Targeted Audiences', description: 'Reach your ideal customers with precision.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M12 11.25a9.75 9.75 0 00-7.85 4.88c0 3.33 2.12 6.12 5.08 7.04M12 11.25a9.75 9.75 0 017.85 4.88c0 3.33-2.12 6.12-5.08 7.04" />
        <path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
      </svg>
    )},
    { title: 'Customized Reporting', description: 'Track your progress with customizable reports.', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="url(#gradient6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2L14 8L20 8" />
        <path d="M8 12L16 12" />
        <path d="M8 16L16 16" />
        <path d="M8 20L12 20" />
      </svg>
    )},
  ];

  return (
    <section id="features" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#fbf6f6] via-[#ffffff] to-[#efefef] text-gray-800 min-h-screen flex items-center">
      <svg width="0" height="0" className="absolute -z-10">
        <defs>
          <linearGradient id="gradient1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C896" />
            <stop offset="100%" stopColor="#00B1A7" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5354FF" />
            <stop offset="100%" stopColor="#0072FF" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF008A" />
            <stop offset="100%" stopColor="#C756D0" />
          </linearGradient>
          <linearGradient id="gradient4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EC646C" />
            <stop offset="100%" stopColor="#B3444A" />
          </linearGradient>
          <linearGradient id="gradient5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5354FF" />
            <stop offset="100%" stopColor="#FF008A" />
          </linearGradient>
          <linearGradient id="gradient6" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C896" />
            <stop offset="100%" stopColor="#5354FF" />
          </linearGradient>
        </defs>
      </svg>
      <div className="container mx-auto max-w-7xl px-8 flex flex-col items-center text-center">
        <div ref={textRef} className="flex flex-col items-center">
          <h4 className="text-sm font-semibold text-gray-500 uppercase mb-4">Features</h4>
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 max-w-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A]">Unlock the Power of AdmyBRAND</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
            Explore the key features designed to supercharge your marketing efforts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={el => { if (el) cardsRef.current.push(el); }}
              className="bg-white rounded-xl shadow-lg p-8 transform transition-transform duration-300 hover:scale-105"
            >
              <div className="flex justify-center mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
