"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Pricing = () => {
  const pricingCardsRef = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null); // Added ref for the section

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
    
    // Animate the heading
    if (headingRef.current) {
      timeline.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }

    // Animate each pricing card individually
    pricingCardsRef.current.forEach((el, i) => {
        timeline.fromTo(el,
            { opacity: 0, y: 100, rotationX: 90, transformOrigin: 'center bottom' },
            {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 1.5,
                ease: 'power3.out'
            },
            `>-0.8` // Overlap the card animations
        );
    });
  }, []);

  const pricingTiers = [
    {
      name: "Basic",
      price: "$49",
      description: "For small teams and individuals.",
      features: [
        "AI Content Generation",
        "1 User Account",
        "Basic Analytics",
        "24/7 Email Support"
      ],
      isHighlighted: false,
    },
    {
      name: "Pro",
      price: "$99",
      description: "For growing businesses.",
      features: [
        "All Basic features",
        "5 User Accounts",
        "Advanced Analytics",
        "Real-time Optimization",
        "Dedicated Support"
      ],
      isHighlighted: true,
    },
    {
      name: "Enterprise",
      price: "$249",
      description: "For large organizations.",
      features: [
        "All Pro features",
        "Unlimited Users",
        "Dedicated Support",
        "Custom Integrations"
      ],
      isHighlighted: false,
    },
  ];

  return (
    <section id="pricing" ref={sectionRef} className="relative py-20 pt-32 bg-gradient-to-br from-[#fbf6f6] via-[#ffffff] to-[#efefef] text-gray-800 overflow-hidden min-h-screen flex items-center">
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <h2 ref={headingRef} className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#5354FF] to-[#FF008A]">Simple & Transparent Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              ref={el => { if (el) pricingCardsRef.current[index] = el; }}
              className={`relative p-10 rounded-xl shadow-lg border border-gray-200 transition-all duration-300 transform hover:-translate-y-2 group transform-style-preserve-3d backface-hidden
                ${tier.isHighlighted ? 'bg-gradient-to-br from-[#00C896] via-[#5354FF] to-[#FF008A] text-white' : 'bg-white/50 backdrop-filter backdrop-blur-lg'}
                ${tier.isHighlighted ? 'scale-105 z-10' : ''}
              `}
            >
              {/* Overlay for hover effect */}
              {!tier.isHighlighted && (
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[#00C896] via-[#5354FF] to-[#FF008A] z-0"></div>
              )}
              
              <div className="relative z-10">
                <h3 className={`text-2xl font-bold mb-4 ${tier.isHighlighted ? 'text-white' : 'text-gray-900 group-hover:text-white'}`}>{tier.name}</h3>
                <p className={`mb-6 ${tier.isHighlighted ? 'text-gray-100' : 'text-gray-600 group-hover:text-gray-100'}`}>{tier.description}</p>
                <div className={`text-5xl font-bold mb-4 ${tier.isHighlighted ? 'text-white' : 'text-gray-900 group-hover:text-white'}`}>
                  {tier.price}<span className={`text-lg ${tier.isHighlighted ? 'text-gray-300' : 'text-gray-500 group-hover:text-gray-300'}`}>/mo</span>
                </div>
                <ul className={`space-y-3 mb-8 ${tier.isHighlighted ? 'text-gray-100' : 'text-gray-600 group-hover:text-gray-100'}`}>
                  {tier.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <button className={`w-full py-3 font-bold rounded-lg shadow-lg transition-all duration-300
                  ${tier.isHighlighted ? 'bg-white text-purple-600 hover:bg-gray-100' : 'bg-purple-600 hover:bg-purple-700 text-white'}`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
};

export default Pricing;
